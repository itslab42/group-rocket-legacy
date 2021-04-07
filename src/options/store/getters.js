const getters = {
    isDataLoaded(state) {
        return state.currentState === 'loaded'
    },
    isLoading(state) {
        return state.currentState === 'loading'
    },
    isUserAuth(state) {
        return !!state.user;
    },
    notification(state) {
        if(!!state.notification) {
            return {
                type: state.notification.type,
                options: {
                    ...state.notification.options,
                    title: state.notification.options.title ? state.notification.options.title : state.notification.type
                }
            }
        } else return state.notification
    },
    user(state) {
        return state.user
    }
};

export default getters
