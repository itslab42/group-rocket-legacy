import axios from "axios";
import noty from 'izitoast';
import config from "@config";
import firebase from '@services/firebase'

const actions = {
    deleteCustomField({state, commit}, payload) {
        this.fetchHighLevelAPI({
            type: 'delete',
            url: `https://rest.gohighlevel.com/v1/custom-fields/${this.modalOptions.targetID}`,
            headers: {'Authorization': `Bearer ${state.database.apiKey}`},
        }).then(async () => {
            await this.getDataFromHighLevel()
        }).catch(error => {
            commit('setNotification', {
                type: 'error',
                options: {message: `${error.message} (${error.response})`}
            })
        })
    },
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
                        switch (error.response.data.msg) {
                            case config.errors.highLevel.INVALID_API_KEY:
                                message = config.errors.INVALID_API_KEY
                                break;

                            case config.errors.highLevel.UNAUTHORIZED:
                                message = config.errors.highLevel.UNAUTHORIZED
                                break;

                            default:
                                message = config.errors.DATA_FETCH_ERROR
                                break;
                        }
                    }
                    reject({response: 403, message: message})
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
    async getDataFromHighLevel({state, dispatch, commit}) {
        commit('setMessage', 'Fetching Data from HelloWare...')
        await dispatch('fetchHighLevelAPI', {
            type: 'get',
            url: 'https://rest.gohighlevel.com/v1/custom-fields/',
            headers: {
                Authorization: `Bearer ${state.database.apiKey}`
            }
        }).then(response => {
            commit('setDataLoading', true)
            commit('setUserFields', response.customFields)
        }).catch(error => {
            commit('setNotification', {
                type: 'error',
                message: error
            })
        }).finally(() => commit('setMessage'))
    },
    notify({commit}, payload) {
        if(!["info", "success", "warning", "error", "show"].includes(payload.type)) return;
        Object.keys(config.defaultNotyOptions).forEach(each => {
            if(!payload.options[each]) payload.options[each] = config.defaultNotyOptions[each]
        })
        noty[payload.type](payload.options);
    }
};

export default actions;
