import Vue from "vue";
import VueRouter from "vue-router";
import dash from "components/auth/_login";
import login from "@/components/auth/_login";
import signup from "@/components/auth/_signup";
import resetPassword from "@/components/auth/_resetPassword";

Vue.use(VueRouter)

export default new VueRouter({
    routes: [
        { path: '/', component: popup },
        { path: '/', component: login },
        { path: '/signup', component: signup },
        { path: '/resetPassword', component: resetPassword}
    ]
})
