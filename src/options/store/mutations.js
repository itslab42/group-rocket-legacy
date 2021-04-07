const mutations = {
    setDatabase(state, payload) {
        state.database = payload
    },
    setDatabaseRef(state, ref) {
        state.databaseRef = ref
    },
    setMessage(state, message = '') {
        state.message = message
    },
    setNotification(state, payload) {
        state.notification = payload
    },
    setState(state, payload = '') {
        state.currentState = payload
    },
    setUser(state, userData) {
        state.user = userData
    }
};

export default mutations
