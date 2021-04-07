import Vue from 'vue';
import Vuex from 'vuex';
import actions from './actions';
import getters from './getters'
import mutations from './mutations';
import modal from './modules/modal'

Vue.use(Vuex)

const initialState = () => {
    return {
        currentState: '',
        database: null,
        databaseRef: null,
        isDataLoaded: false,
        message: '',
        notification: null,
        user: null,
        userFields: null
    }
}

export default new Vuex.Store({
    state: initialState(),
    mutations: mutations,
    actions: actions,
    getters: getters,
    modules: {
        modal: modal
    }
})
