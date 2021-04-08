import axios from 'axios';
import firebase from '@services/firebase';
import config from '@config';

const CR = chrome.runtime,
    CS = chrome.storage

let userData = null,
    resendEmailTime = 0

let isApiKeyValid = false,
    isXHRInProgress = false,
    apiKey = "",
    settings = {},
    groups = [],
    CFGNID = "foo"

window.onload = function() {
    // Listen for auth state changes.
    firebase.auth().onAuthStateChanged((user) => {
        if(!!user) {
            userData = user
            if(!user.emailVerified) {
                const interval = setInterval(() => {
                    if(!userData.emailVerified) checkEmailValidity()
                    else clearInterval(interval)
                }, 6e4)
            }
        } else userData = user
        user = !!user ? user.toJSON() : null
        userData = user
    });
    setInterval(checkApiKeyValidity, 8e3)
    setInterval(checkPendingContacts, 2000);
};
CR.onMessage.addListener((request, sender, sendResponse) => {
    switch(request.action) {
        case 'getEmailTimer':
            sendResponse({resendEmailTime: resendEmailTime})
            break;

        case 'getUser':
            sendResponse({success: true, data: userData})
            break;

        case "logOut":
            if(firebase.auth().currentUser) {
                firebase.auth().signOut().then(sendResponse({status: "OK"}))
            }
            break;

        case "redirect":
            if(!["dashboard"].includes(request.params.target)) return;
            chrome.tabs.create({ url: getPageFromSlag(request.params.target) }, sendResponse({status: "OK"}));
            break;

        case 'startEmailTimer':
            resendEmailTime = config.emailVerificationTimeInterval
            const timer = setInterval(() => {
                if(resendEmailTime > 0) {
                    console.log(resendEmailTime)
                    resendEmailTime--
                } else clearInterval(timer)
            }, 1e3)
            break;

        case "validateApiKey":
            sendResponse({isApiKeyValid: isApiKeyValid})
            break;

        case "validateUser":
            let user = firebase.auth().currentUser
            if(!!user) {
                sendResponse({user: {isApiKeyValid: isApiKeyValid, email: user.email, groups: groups}})
            } else sendResponse({user: null});
            break;
    }
})
function getPageFromSlag(slag) {
    let page = ""
    if(slag === "dashboard") page = "options.html"
    return page;
}
function checkApiKeyValidity() {
    let user = firebase.auth().currentUser
    let databaseRef = !!user ? firebase.database().ref('users').child(user.uid) : null
    if(!!databaseRef) {
        databaseRef.get().then(snapshot => {
            if (snapshot.exists()) {
                let data = snapshot.val()
                isApiKeyValid = !!(data.apiKey)
                apiKey = data.apiKey
                settings = data.groups
                CFGNID = data.CFGNID
                groups = Object.values(data.groups).map(group => {
                    return {
                        Id: group.id,
                        name: group.name,
                        URL: group.URL
                    }
                })
            } else isApiKeyValid = false
        })
    }
}
function checkPendingContacts() {
    if(isXHRInProgress) return;

    if(!!apiKey) {
        CS.local.get(["HelloWarePendingContacts"], data => {
            if(!!data.HelloWarePendingContacts) {
                isXHRInProgress = true
                let promises = [];
                data.HelloWarePendingContacts.forEach(each => {
                    let formData = {
                        name: each.applicantName,
                        firstName: each.firstName,
                        lastName: each.lastName,
                        customField: {}
                    }
                    let groupSettings = settings[each.FBGroupID].settings
                    formData.customField[CFGNID] = each.FBGroupName;
                    groupSettings.questions.forEach((question, index) => {
                        if(!question._id) formData[question.name] = !!each.applicantAnswers[index] ? each.applicantAnswers[index].answer: null
                        else formData.customField[question._id] = !!each.applicantAnswers[index] ? each.applicantAnswers[index].answer : null
                    })
                    formData = JSON.stringify(formData)
                    promises.push(
                        axios({
                            method: 'post',
                            url: 'https://rest.gohighlevel.com/v1/contacts/',
                            headers: {
                                'Content-Type': 'application/json',
                                'Authorization': `Bearer ${apiKey}`
                            },
                            data: formData
                        })
                    )
                })
                Promise.all(promises).then(response => {
                    CS.local.set({HelloWarePendingContacts: null})
                    // CS.local.get(["HelloWarePendingContacts"], finalContacts => {
                    //     if(!!finalContacts.HelloWarePendingContacts) {
                    //         let responseEmail = response.map(each => each.data.contact.email)
                    //         let residualContacts = finalContacts.HelloWarePendingContacts.filter(each => !responseEmail.includes(each.validationEmail))
                    //         CS.local.set({HelloWarePendingContacts: residualContacts})
                    //     }
                    // })
                }).then(() => isXHRInProgress = false);
            }
        })
    }
}
function checkEmailValidity() {
    let currentUser = firebase.auth().currentUser;
    currentUser.reload()
        .then(() => userData = firebase.auth().currentUser)
}
// Handling Install, Update and Uninstall Events
CR.onInstalled.addListener((details) => {
    if(!config.isDebugMode) {
        if(details.reason === "install"){
            window.open(config.baseURI + config.routes.install, "_blank")
        }else if(details.reason === "update"){
            window.open(config.baseURI + config.routes.update, "_blank")
        }
    }
});
CR.setUninstallURL(config.baseURI + config.routes.uninstall)

//TODO check if fb group name custom field exists or not if not then make one if more than one then delete that.
