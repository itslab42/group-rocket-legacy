<template>
    <div class="container">
        <div class="hg-subtitle subtitle has-text-centered">Create an Account</div>
        <form @submit.prevent="validateForm" novalidate>
            <div class="field">
                <div class="label">
                    <div class="help is-danger">{{ getErrorByCode("FIREBASE_AUTH_ERROR") }}</div>
                </div>
            </div>
<!--            <div class="field">-->
<!--                <label class="label">-->
<!--                    <span class="hg-label">Display Name</span>-->
<!--                    <div class="control">-->
<!--                        <input class="input hg-input" type="text" placeholder="John Doe" v-model="userCredentials.displayName">-->
<!--                    </div>-->
<!--                    <div class="help is-danger">{{ getErrorByCode('INVALID_NAME') }}</div>-->
<!--                </label>-->
<!--            </div>-->
            <div class="field">
                <label class="label">
                    <span class="hg-label">Email Address</span>
                    <div class="control">
                        <input class="input hg-input" type="email" placeholder="admin@helloware.io" v-model="userCredentials.email">
                    </div>
                    <div class="help is-danger">{{ getErrorByCode('INVALID_EMAIL') }}</div>
                </label>
            </div>
            <div class="field">
                <label class="label">
                    <span class="hg-label">Password</span>
                    <div class="control">
                        <input class="input hg-input" type="password" placeholder="**********" v-model="userCredentials.password">
                    </div>
                    <div class="help is-danger">{{ getErrorByCode('INVALID_PASSWORD') }}</div>
                </label>
            </div>
            <div class="field">
                <div class="control subtitle">
                    <p>By filling this form, I agree to the <a :href="hellowareTermsURL" target="_blank">Terms</a> and <a :href="hellowarePrivacyPolicyURL" target="_blank">Privacy Policy</a> of Helloware Group</p>
                </div>
            </div>
            <div class="field">
                <div class="control">
                    <button type="submit" :class="['button', 'is-link', 'is-small', {'is-loading': isLoading}]">SignUp Now</button>
                    <router-link to="/" class="button is-link is-small is-outlined ml-2">Login</router-link>
                </div>
            </div>
        </form>
    </div>
</template>

<script>
import config from "@config";
import { mapState } from 'vuex';
import { getErrorByCode, isEmailValid, isPasswordValid } from "@utils";

export default {
    data: function() {
        return {
            userCredentials: {
                // displayName: null,
                email: null,
                password: null,
            },
            hellowareTermsURL: config.baseURI+config.routes.terms,
            hellowarePrivacyPolicyURL: config.baseURI+config.routes.privacyPolicy,
        }
    },
    computed: {
        ...mapState(['errors', 'status']),
        isLoading() {
            return this.status === 'loading'
        }
    },
    methods: {
        getErrorByCode: getErrorByCode,
        validateForm: function () {
            // Clear the errors before validate again
            this.$store.commit('resetErrors');

            // Form Validation
            // if(!this.userCredentials.displayName || !(this.userCredentials.displayName.length > 2)) this.setError({code: 'INVALID_NAME', message: config.errors.INVALID_NAME})
            if(!isEmailValid(this.userCredentials.email)) this.setError({code: 'INVALID_EMAIL', message: config.errors.INVALID_EMAIL})
            if(!isPasswordValid(this.userCredentials.password)) this.setError({ code: 'INVALID_PASSWORD', message: config.errors.INVALID_PASSWORD})
            if(this.errors.length === 0) {
                this.$store.commit('authRequest')
                this.$store.dispatch('signUpAction', this.userCredentials)
            }
        },
        setError: function (error) {
            this.$store.commit('setError', error)
        }
    }
}
</script>
