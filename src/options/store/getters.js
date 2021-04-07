const getters = {
    isLoading(state) {
        return state.currentState === 'loading'
    },
    isUserAuth(state) {
        return !!state.user;
    },
    user(state) {
        return state.user
    }
};

export default getters
