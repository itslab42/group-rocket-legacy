import Vue from "vue";
import VueRouter from "vue-router";
import dashboard from './components/dashboard';

Vue.use(VueRouter)

let router = new VueRouter({
    routes: [
        { path: '/', component: dashboard},
    ],
    linkExactActiveClass: 'is-active'
})

export default router
