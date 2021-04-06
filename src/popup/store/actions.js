import config from "@config";
import firebase from "@services/firebase";
import { getFirebaseErrorMessage, isEmailValid, isPasswordValid } from "@utils";

window.firebase = firebase
const actions = {
    authAction({commit}) {
        firebase.auth().onAuthStateChanged((user) => {
            const userData = !!user ? user.toJSON() : null
            commit('setUser', userData)
        });
    },
    getUserFromBackground({commit}) {
        chrome.runtime.sendMessage({action: 'getUser'}, function(response) {
            commit('setUser', response.data)
        });
    },
    logout({commit}) {
        firebase.signOut().then(() => commit('resetState'))
    },
    resetPassword({ commit }, email) {
        firebase.auth().sendPasswordResetEmail(email)
            .then(() => commit('setSuccessMessage', config.messages.PASSWORD_RESET_MAIL_SENT))
            .catch(error => commit('setError', {code: 'FIREBASE_AUTH_ERROR', message: getFirebaseErrorMessage(error)}))
    },
    signInAction({ commit }, userCredentials) {
        firebase.signIn(userCredentials)
            .catch(error => commit('setError', {code: 'FIREBASE_AUTH_ERROR', message: getFirebaseErrorMessage(error)}))
    },
    signUpAction({commit, dispatch}, userCredentials) {
        firebase.createUser(userCredentials)
            .then(user => {
                user.sendEmailVerification().then(() => commit('setStatus', 'success'))
            })
            .catch(error => commit('setError', {code: "FIREBASE_AUTH_ERROR", message: getFirebaseErrorMessage(error)}))
    },
    sendVerificationEmail() {
        firebase.auth().currentUser.sendEmailVerification()
            .then(() => chrome.runtime.sendMessage({action: 'startEmailTimer'}))
            .catch(error => alert(config.errors.UNKNOWN_ERROR))
    },
    getVerificationEmailTime() {
        return new Promise((resolve, reject) => {
            chrome.runtime.sendMessage({action: 'getEmailTimer'}, function(response) {
                if(response) resolve(response)
                else reject(config.errors.UNKNOWN_ERROR)
            })
        })
    }
};

export default actions
