import Vue from "vue";
import VueRouter from "vue-router";
import account from './components/account'
import general from './components/general'

Vue.use(VueRouter)

let router = new VueRouter({
    routes: [
        { path: '/', component: account},
        { path: '/general', component: general}
    ],
    linkExactActiveClass: 'is-active'
})

export default router
