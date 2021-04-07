import config from "@config";
import firebase from '@services/firebase'

const actions = {
    keepStoreSynced({commit, state}) {
        firebase.auth().onAuthStateChanged((user) => {
            const userData = !!user ? user.toJSON() : null
            commit('setUser', userData)
            if(!!user) {
                const usersRef = firebase.database().ref('users').child(user.uid)
                commit('setDatabaseRef', usersRef)
                state.databaseRef.on('value', function (snapshot) {
                    commit('setDatabase', snapshot.val())
                })
            } else {
                commit('setMessage', config.messages.LOGIN_REQUIRED)
                state.databaseRef.off()
                commit('setDatabaseRef', null)
            }
        });
    },
    getDataFromHighLevel() {

    },
};

export default actions;
