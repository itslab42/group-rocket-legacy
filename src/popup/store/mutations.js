import { isErrorExists } from "@utils";

const mutations = {
    authRequest(state) {
        state.status = 'loading'
    },
    resetErrors(state) {
        state.errors = []
    },
    resetState (state) {
        state.status = ''
        state.message = ''
        state.errors = []
    },
    setError(state, error) {
        state.status = 'error'
        if(!isErrorExists(state.errors, error)) state.errors.push(error)
    },
    setResendEmailTime(state, time = 0) {
        state.resendEmailTime = time
    },
    setSuccessMessage(state, message = '') {
        state.status = 'success'
        if(message !== '') state.message = message
    },
    setStatus(state, status) {
        state.status = status
    },
    setUser(state, userData) {
        state.user = userData
        // if(!!user) state.user = user.toJSON()
        // else state.user = user
    }
};

export default mutations;
