import axios from "axios";
import noty from 'izitoast';
import config from "@config";
import firebase from '@services/firebase'

const actions = {
    fetchHighLevelAPI({}, payload){
        return axios({
            method: payload.type,
            url: payload.url,
            headers: payload.headers,
            data: payload.data
        }).then(res => {
            return (!!res) ? res.data : null
        }).catch(error => {
            if(config.isDebugMode) console.log(error)
            // if(error.response) {
            //     let msg = "";
            //     if(error.response.data.msg) {
            //         console.log(error.response.data.msg)
            //         if(error.response.data.msg === config.config.errors.highLevel.INVALID_API_KEY) {
            //             msg = config.errors.INVALID_API_KEY
            //         } else msg = config.errors.DATA_FETCH_ERROR
            //     }
            //     this.user.currentAction = msg
            // } else this.user.currentAction = config.errors.DATA_FETCH_ERROR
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
                    if(!!state.database && state.database.config.apiKey) dispatch('getDataFromHighLevel')
                    else commit('setState', 'loaded')
                })
            } else {
                commit('setState')
                commit('setMessage', config.messages.LOGIN_REQUIRED)
                state.databaseRef.off()
                commit('setDatabaseRef', null)
            }
        });
    },
    getDataFromHighLevel({state, dispatch, commit}) {
        commit('setMessage', 'Fetching Data from HelloWare...')
        commit('setNotification', {
            type: 'error',
            options: {
                title: 'Hyo',
                message: 'Blah...',
                onClosing: function () {commit('setNotification', null)}
            }
        })
        // axios
        console.log("Getting data")
        commit('setState', 'loaded')
        commit('setMessage')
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
