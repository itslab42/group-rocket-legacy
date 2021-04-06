import config from "@config";
import firebase from "@services/firebase";
import { getFirebaseErrorMessage, isEmailValid, isPasswordValid } from "@utils";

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
                user.sendEmailVerification().then(() => dispatch('startEmailVerificationTimer', config.emailVerificationTimeInterval))
            })
            .catch(error => commit('setError', {code: "FIREBASE_AUTH_ERROR", message: getFirebaseErrorMessage(error)}))
    },
    sendVerificationEmailToUser({commit, state}) {

    },
    startEmailVerificationTimer({commit, state}, time = 0) {
        if(time > 0) commit('setResendEmailTime', time)
        const timer = setInterval(() => {
            if(state.resendEmailTime > 0) {
                state.resendEmailTime--
                localStorage.setItem('resendEmailTime', time);
            } else clearInterval(timer)
        }, 1e3)
    }
};

export default actions
