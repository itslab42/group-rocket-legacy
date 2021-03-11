import firebase from 'firebase/app';
import 'firebase/auth';
import 'firebase/database';
import config from '@config';

firebase.initializeApp(config.firebaseConfig)
firebase.auth();

const signIn = function() {
    return new Promise((resolve, reject) => {
        chrome.identity.getAuthToken({interactive: true}, token => {
            if(chrome.runtime.lastError) {
                if (chrome.runtime.lastError.message === config.errors.chrome.CONNECTION_FAILED) {
                    reject(config.errors.CONNECTION_FAILED)
                } else reject(config.errors.UNKNOWN_ERROR);
                if(config.isDebugMode) console.error(chrome.runtime.lastError);
            } else if(token){
                // Authorize Firebase with the OAuth Access Token.
                let credential = firebase.auth.GoogleAuthProvider.credential(null, token);

                firebase.auth()
                    .signInWithCredential(credential)
                    .then(() => {
                        resolve("Logged In")
                    })
                    .catch((error) => {
                        // The OAuth token might have been invalidated. Lets' remove it from cache.
                        if (error.code === 'auth/invalid-credential') {
                            chrome.identity.removeCachedAuthToken({token: token}, function() {
                                reject(config.errors.INVALID_OAUTH_TOKEN)
                            });
                        } else reject(config.errors.UNKNOWN_ERROR);
                        if (config.isDebugMode) console.error(error)
                    });
            } else reject(config.errors.INVALID_OAUTH_TOKEN);
        })
    });
}
const signOut = function() {
    if(firebase.auth().currentUser) {
        firebase.auth().signOut();
    }
}

export default {
    auth: firebase.auth,
    database: firebase.database,
    signIn: signIn,
    signOut: signOut,
}
