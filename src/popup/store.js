import Vue from 'vue'
import Vuex from 'vuex'
import config from "@config";
import firebase from '@services/firebase';
import {isEmailValid, isPasswordValid} from "@utils/validators";
import { getFirebaseErrorMessage } from "@utils/error";

Vue.use(Vuex)

export default new Vuex.Store({
    state: {
        status: '',
    },
    mutations: {
        resetState (state) {
            state.status = ''
        },
        authRequest(state) {
            state.status = 'loading'
        },
        authError(state, error) {
            state.status = 'error'
        },
        authSuccess(state) {
            state.status = 'success'
        }
    },
    actions: {
        resetPassword({ commit }, email) {
            return new Promise((resolve, reject) => {
                commit('authRequest')
                if(isEmailValid(email)) {
                    firebase.auth().sendPasswordResetEmail(email)
                        .then(() => {
                            commit('authSuccess')
                            resolve({success: true, message: config.messages.PASSWORD_RESET_MAIL_SENT})
                        })
                        .catch(error => {
                            commit('authError')
                            reject({code: "FIREBASE_AUTH_ERROR", message: getFirebaseErrorMessage(error)})
                        })
                } else {
                    commit('authError')
                    reject({code: "INVALID_EMAIL", message: config.errors.INVALID_EMAIL})
                }
            })
        },
        loginUser({ commit }, userCredentials) {
            return new Promise(((resolve, reject) => {
                commit('authRequest')
                if(isEmailValid(userCredentials.email) && userCredentials.password !== null) {
                    firebase.signIn(userCredentials)
                        .then(() => {
                            commit('authSuccess')
                            resolve({success: true})
                        })
                        .catch(error => {
                            commit('authError')
                            reject({code: "FIREBASE_AUTH_ERROR", message: getFirebaseErrorMessage(error)})
                        })
                } else {
                    commit('authError')
                    reject({code: "INVALID_EMAIL", message: config.errors.INVALID_EMAIL})
                }
            }))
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
        }
    },
    getters: {}
})
