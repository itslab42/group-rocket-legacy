import config from "@config";
import firebase from "@services/firebase";
import { getFirebaseErrorMessage, isEmailValid, isPasswordValid } from "@utils";

const actions = {
    authAction({commit}) {
        firebase.auth().onAuthStateChanged((user) => {
            commit('setUser', user)
        });
    },
    createUser({commit}, userCredentials) {
        return new Promise((resolve, reject) => {
            commit('authRequest')
            if(isEmailValid(userCredentials.email) && isPasswordValid(userCredentials.password)) {
                firebase.createUser(userCredentials)
                    .then(user => {
                        if(!user.emailVerified) this.$root.$emit('startTimer')
                        user.sendEmailVerification()
                            .then(() => commit('authSuccess'))
                    })
                    .catch(error => {
                        commit('authError')
                        reject({code: "FIREBASE_AUTH_ERROR", message: getFirebaseErrorMessage(error)})
                    })
            } else {
                if(!this.isEmailValid(userCredentials.email)) reject({code: "INVALID_EMAIL", message: config.errors.INVALID_EMAIL})
                if(!this.isPasswordValid(userCredentials.password)) reject({code: "INVALID_PASSWORD", message: config.errors.INVALID_PASSWORD})
            }
        })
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
    logout() {
        firebase.signOut()
    },
    sendVerificationEmailToUser() {

    }
};

export default actions
