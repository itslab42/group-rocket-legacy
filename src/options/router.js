import Vue from "vue";
import VueRouter from "vue-router";
// import dashboard from './components/dashboard';
import account from './components/account'

Vue.use(VueRouter)

let router = new VueRouter({
    routes: [
        { path: '/', component: account},
    ],
    linkExactActiveClass: 'is-active'
})

export default router
