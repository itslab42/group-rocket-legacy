<template>
    <div class="container">
        <div class="hg-subtitle subtitle has-text-centered">Welcome Back!</div>
        <form @submit.prevent="validateForm" novalidate>
            <div class="field">
                <div class="label">
                    <div class="help is-danger">{{ getErrorByCode("FIREBASE_AUTH_ERROR") }}</div>
                </div>
            </div>
            <div class="field">
                <label class="label">
                    <span class="hg-label">Email Address</span>
                    <div class="control">
                        <input class="input hg-input" type="email" placeholder="admin@helloware.io" v-model="userCredentials.email" autocomplete="email">
                    </div>
                    <div class="help is-danger">{{ getErrorByCode("INVALID_EMAIL") }}</div>
                </label>
            </div>
            <div class="field">
                <label class="label">
                    <span class="hg-label">Password</span>
                    <div class="control">
                        <input class="input hg-input" type="password" placeholder="**********" v-model="userCredentials.password" autocomplete="password">
                    </div>
                    <div class="help is-danger">{{ getErrorByCode("INVALID_PASSWORD") }}</div>
                </label>
            </div>
            <div class="field">
                <div class="control has-text-right">
                    <router-link class="label hg-label" to="/resetPassword">Forgot password</router-link>
                </div>
            </div>
            <div class="field">
                <div class="control">
                    <button type="submit" :class="['button', 'is-link', 'is-small', {'is-loading': isLoading}]">Login Now</button>
                    <router-link to="/signup" class="button is-link is-small is-outlined ml-2">Create Account</router-link>
                </div>
            </div>
        </form>
    </div>
</template>

<script>
import config from "@config";
import { mapState } from 'vuex';
import { isEmailValid, getErrorByCode } from '@utils';

export default {
    data: function() {
        return {
            userCredentials: {
                email: null,
                password: null
            }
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
        setError: function (error) {
            this.$store.commit('setError', error)
        },
        validateForm: function() {
            // Clear the errors before validate again
            this.$store.commit('resetErrors');

            // Form Validation
            if(!isEmailValid(this.userCredentials.email)) this.setError({code: 'INVALID_EMAIL', message: config.errors.INVALID_EMAIL})
            if(this.userCredentials.password === "" || this.userCredentials.password === null) this.setError({ code: 'INVALID_PASSWORD', message: config.errors.EMPTY_PASSWORD})
            if(this.errors.length === 0) {
                this.$store.commit('authRequest')
                this.$store.dispatch('signInAction', this.userCredentials)
            }
        }
    }
}
</script>
