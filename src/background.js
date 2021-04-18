import axios from 'axios';
import firebase from '@services/firebase';
import config from '@config';

const CR = chrome.runtime,
    CS = chrome.storage

let userData = null,
    database = null,
    resendEmailTime = 0,
    isXHRInProgress = false

window.onload = function() {
    firebase.auth().onAuthStateChanged((user) => {
        if(!!user) {
            userData = user
            keepDatabaseUpdated()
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
                    resendEmailTime--
                } else clearInterval(timer)
            }, 1e3)
            break;
        case "validateApiKey":
            sendResponse({isApiKeyValid: !!database.apiKey})
            break;
        case "validateUser":
            if(!!userData) {
                sendResponse({user: {isApiKeyValid: !!database.apiKey, email: userData.email, groups: database.groups}})
            } else sendResponse({user: null});
            break;
    }
})
function checkPendingContacts() {
    if(isXHRInProgress) return;

    if(!!database && !!database.apiKey) {
        CS.local.get(["HelloWarePendingContacts"], data => {
            if(!!data.HelloWarePendingContacts) {
                isXHRInProgress = true
                let promises = [];
                data.HelloWarePendingContacts.forEach(each => {
                    let formData = {
                        name: each.name,
                        firstName: each.firstName,
                        lastName: each.lastName,
                        city: each.city ? each.city : null,
                        state: each.state ? each.state : null,
                        source: 'HelloWare Group Rocket',
                        customField: {}
                    }
                    let group = database.groups[each.group._id]
                    formData.customField[group.FBGroupCFID] = each.group.name;
                    group.settings.questions.forEach((question, index) => {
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
                                'Authorization': `Bearer ${database.apiKey}`
                            },
                            data: formData
                        })
                    )
                })
                Promise.all(promises).then(response => {
                    // CS.local.set({HelloWarePendingContacts: null})
                    // CS.local.get(["HelloWarePendingContacts"], finalContacts => {
                    //     if(!!finalContacts.HelloWarePendingContacts) {
                    //         let responseEmail = response.map(each => each.data.contact.email)
                    //         let residualContacts = finalContacts.HelloWarePendingContacts.filter(each => !responseEmail.includes(each.email))
                    //         CS.local.set({HelloWarePendingContacts: residualContacts})
                    //     }
                    // })
                }).finally(() => {
                    CS.local.set({HelloWarePendingContacts: null})
                    isXHRInProgress = false
                });
            }
        })
    }
}
function checkEmailValidity() {
    let currentUser = firebase.auth().currentUser;
    currentUser.reload()
        .then(() => userData = firebase.auth().currentUser)
}
function keepDatabaseUpdated() {
    let user = firebase.auth().currentUser
    let databaseRef = !!user ? firebase.database().ref('users').child(user.uid) : null
    if(!!databaseRef) {
        databaseRef.on('value', function (snapshot) {
            database = snapshot.val()
            console.log(database)
        })
    }
}
function getPageFromSlag(slag) {
    let page = ""
    if(slag === "dashboard") page = "options.html"
    return page;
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
