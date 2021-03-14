import firebase from '@services/firebase';
import config from '@config';
import Firebase from "@services/firebase";

const CR = chrome.runtime,
    CS = chrome.storage,
    CT = chrome.tabs;

let database;
let isXHRInProgress = false;

window.onload = function() {
    // Listen for auth state changes.
    firebase.auth().onAuthStateChanged((user) => {
        let userData = {};
        if(!!user) {
            Object.keys(config.userDefaults).forEach(each => userData[each] = user[each])
            userData.isLoggedIn = !!user
            database = firebase.database().ref('users').child(user.uid)
        } else userData = config.userDefaults;

        // updating the storage
        CS.sync.set({HelloWareProfile: userData}, function (){
            if(config.isDebugMode) console.log("Storage Updated!");
        })
    });
    // setInterval(checkPendingContacts, 1000);
};

function checkPendingContacts() {
    if(isXHRInProgress) return;
    CS.sync.get(["HellowareProfileData"], data => {
        if(!!data.HellowareProfileData) {
            console.log(data.HellowareProfileData);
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
