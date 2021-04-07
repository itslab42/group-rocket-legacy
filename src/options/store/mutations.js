const mutations = {
    setDatabase(state, payload) {
        state.database = payload
    },
    setDatabaseRef(state, ref) {
        state.databaseRef = ref
    },
    setDataLoading(state, payload) {
        state.currentState = ''
        state.isDataLoaded = payload
    },
    setMessage(state, message = '') {
        state.message = message
    },
    setNotification(state, payload) {
        state.notification = payload
    },
    setState(state, payload) {
        state.currentState = payload
    },
    setUser(state, userData) {
        state.user = userData
    },
    updateApiKey(state, newApiKey) {
        state.database.apiKey = newApiKey
    }
};

export default mutations
