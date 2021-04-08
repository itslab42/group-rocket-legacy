import { capitalize } from '@utils'

const getters = {
    apiKey(state) {
        return !!state.database ? state.database.apiKey : null
    },
    isLoading(state) {
        return state.currentState === 'loading'
    },
    isUserAuth(state) {
        return !!state.user;
    },
    notification(state) {
        if(!!state.notification && !state.notification.options.title) {
            return {
                type: state.notification.type,
                options: {
                    ...state.notification.options,
                    title: capitalize(state.notification.options.type)
                }
            }
        } else return state.notification
    },
    user(state) {
        return state.user
    },
    userGroups(state) {
        return state.database.groups ? Object.values(state.database.groups) : null
    }
};

export default getters
