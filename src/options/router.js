import Vue from "vue";
import VueRouter from "vue-router";
import account from './components/account'
import general from './components/general'
import group from './components/group'
import p404 from './components/404'

Vue.use(VueRouter)

let router = new VueRouter({
    routes: [
        { path: '/', component: account},
        { path: '/general', component: general},
        { path: '/group/:id', component: group},
        { path: '*', component: p404}
    ],
    linkExactActiveClass: 'is-active'
})

export default router
