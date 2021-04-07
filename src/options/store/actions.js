import axios from "axios";
import noty from 'izitoast';
import config from "@config";
import firebase from '@services/firebase'

const actions = {
    fetchHighLevelAPI({}, payload){
        return new Promise((resolve, reject) => {
            axios({
                method: payload.type,
                url: payload.url,
                headers: payload.headers,
                data: payload.data
            }).then(res => {
                resolve(!!res ? res.data : null)
            }).catch(error => {
                if(config.isDebugMode) console.log(error)
                if(error.response) {
                    let message = "";
                    if(error.response.data.msg) {
                        if(error.response.data.msg === config.errors.highLevel.INVALID_API_KEY) {
                            message = config.errors.INVALID_API_KEY
                        } else message = config.errors.DATA_FETCH_ERROR
                    }
                    reject({response: 401, message: message})
                } else reject({response: 401, message: config.errors.DATA_FETCH_ERROR})
            })
        })
    },
    keepStoreSynced({commit, dispatch, state}) {
        commit('setState', 'loading')
        commit('setMessage', 'Logging you in...')
        firebase.auth().onAuthStateChanged((user) => {
            const userData = !!user ? user.toJSON() : null
            commit('setUser', userData)
            if(!!user) {
                const usersRef = firebase.database().ref('users').child(user.uid)
                commit('setDatabaseRef', usersRef)
                state.databaseRef.on('value', function (snapshot) {
                    commit('setDatabase', snapshot.val())
                    if(!!state.database && state.database.apiKey) dispatch('getDataFromHighLevel')
                    else commit('setDataLoading', true)
                })
            } else {
                commit('setState', '')
                commit('setMessage', config.messages.LOGIN_REQUIRED)
                state.databaseRef.off()
                commit('setDatabaseRef', null)
            }
        });
    },
    getDataFromHighLevel({state, dispatch, commit}) {
        commit('setMessage', 'Fetching Data from HelloWare...')
        dispatch('fetchHighLevelAPI', {
            type: 'get',
            url: 'https://rest.gohighlevel.com/v1/custom-fields/',
            headers: {
                Authorization: `Bearer ${state.database.apiKey}`
            }
        }).then(response => {
            commit('setDataLoading', true)
            commit('setMessage')
            console.log(response)
        }).catch(error => {

        })
        // commit('setNotification', {
        //     type: 'error',
        //     options: {
        //         title: 'byo',
        //         message: 'Blah...',
        //         onClosing: function () {commit('setNotification', null)}
        //     }
        // })
    },
    notify({commit}, payload) {
        if(!["info", "success", "warning", "error", "show"].includes(payload.type)) return;
        Object.keys(config.defaultNotyOptions).forEach(each => {
            if(!payload.options[each]) payload.options[each] = config.defaultNotyOptions[each]
        })
        noty[payload.type](payload.options);
    }
};
window.noty = noty

export default actions;
