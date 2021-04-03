import Vue from "vue";
import VueRouter from "vue-router";
import store from './store';

import login from "./components/login";
import signup from "./components/signup";
import resetPassword from "./components/resetPassword";

Vue.use(VueRouter)

let router = new VueRouter({
    routes: [
        { path: '/', component: login },
        { path: '/signup', component: signup },
        { path: '/resetPassword', component: resetPassword}
    ]
})

router.beforeEach((to, from, next) => {
    store.commit('resetState')
    next()
})

export default router
