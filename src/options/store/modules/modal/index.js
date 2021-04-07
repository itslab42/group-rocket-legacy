const modal = {
    namespaced: true,
    state: {
        isActive: false,
        options: null
    },
    mutations: {
        setModalState(state, payload) {
            state.isActive = payload
        },
        updateOptions(state, options) {
            state.options = options
        }
    },
    actions: {
        openModal({commit}) {
            commit('setModalState', true)
        },
        closeModal({commit}) {
            commit('setModalState', false)
        }
    },
    getters: {
    }
}

export default modal
