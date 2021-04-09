import { capitalize } from '@utils'

const getters = {
    apiKey(state) {
        return !!state.database ? state.database.apiKey : null
    },
    groupById: (state) => (groupID) => {
        return state.database.groups[groupID] ? state.database.groups[groupID] : null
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
                    title: capitalize(state.notification.type)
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
