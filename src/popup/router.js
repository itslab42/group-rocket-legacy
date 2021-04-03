import Vue from "vue";
import VueRouter from "vue-router";

import login from "./components/login";
import signup from "./components/signup";
import resetPassword from "./components/resetPassword";

Vue.use(VueRouter)

export default new VueRouter({
    routes: [
        { path: '/', component: login },
        { path: '/signup', component: signup },
        { path: '/resetPassword', component: resetPassword}
    ]
})
