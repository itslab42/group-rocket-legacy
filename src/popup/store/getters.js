const getters = {
    isUserAuth(state) {
        return !!state.user
    },
    user(state) {
        return state.user
    }
}

export default getters;
