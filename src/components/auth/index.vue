<template>
    <div>
        <login @updateRoute="updateRoute" v-if="displayLogin === 'LogIn'"/>
        <reset-password @updateRoute="updateRoute" v-if="displayLogin === 'ResetPassword'"/>
        <signUp @updateRoute="updateRoute" v-if="displayLogin === 'SignUp'"/>
    </div>
</template>

<script>
import signUp from './_signup'
import login from './_login'
import resetPassword from './_resetPassword'

export default {
    data: function(){
        return  {
            displayLogin: "LogIn",
        }
    },
    components: {login, signUp, resetPassword},
    methods: {
        updateRoute: function (route) {
            if(!route || !["LogIn", "SignUp", "ResetPassword"].includes(route)) return;
            this.displayLogin = route
        }
    }
}
</script>
