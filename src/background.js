import firebase from '@services/firebase';
import config from '@config';

const CR = chrome.runtime,
    CS = chrome.storage

let isApiKeyValid = false,
    isXHRInProgress = false;

window.onload = function() {
    // Listen for auth state changes.
    firebase.auth().onAuthStateChanged((user) => {
        let userData = {};
        if(!!user) {
            Object.keys(config.userDefaults).forEach(each => userData[each] = user[each])
            userData.isLoggedIn = !!user
        } else userData = config.userDefaults;

        // updating the storage
        CS.sync.set({HelloWare: {user: userData}}, function (){
            if(config.isDebugMode) console.log("Storage Updated!");
        })
    });
    checkApiKeyValidity();
    setInterval(checkApiKeyValidity, 8e3)
    // setInterval(checkPendingContacts, 2000);
};

CR.onMessage.addListener((request, sender, sendResponse) => {
    switch(request.action) {
        case "validateUser":
            let user = firebase.auth().currentUser
            if(!!user) {
                sendResponse({user: {isApiKeyValid: isApiKeyValid, email: user.email}})
            } else sendResponse({user: null});
            break;
    }
})

function checkApiKeyValidity() {
    let user = firebase.auth().currentUser
    let databaseRef = !!user ? firebase.database().ref('users').child(user.uid) : null
    if(!!databaseRef) {
        databaseRef.get().then(snapshot => {
            if (snapshot.exists()) {
                isApiKeyValid = !!(snapshot.val().apiKey)
            } else isApiKeyValid = false
        })
    }
}
function checkPendingContacts() {
    if(isXHRInProgress) return;
    CS.sync.get(["Helloware"], data => {
        if(!!data.Helloware) {
            console.log(data.Helloware)
            console.log(data.Helloware.pendingContacts);
        }
    })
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
