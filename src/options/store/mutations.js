const mutations = {
    setDatabase(state, payload) {
        state.database = payload
    },
    setDatabaseRef(state, ref) {
        state.databaseRef = ref
    },
    setMessage(state, message = "") {
        if(message !== "") state.message = message
    },
    setUser(state, userData) {
        state.user = userData
    }
};

export default mutations
