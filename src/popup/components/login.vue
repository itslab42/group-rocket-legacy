<template>
    <div class="container">
        <div class="hg-subtitle subtitle has-text-centered">Welcome Back!</div>
        <form @submit.prevent="loginUser" novalidate>
            <div class="field">
                <div class="help is-danger">{{ getErrorByCode("FIREBASE_AUTH_ERROR") }}</div>
            </div>
            <div class="field">
                <label class="label">
                    <span class="hg-label">Email Address</span>
                    <div class="control">
                        <input class="input hg-input" type="email" placeholder="admin@helloware.io" v-model="userCredentials.email">
                    </div>
                    <div class="help is-danger">{{ getErrorByCode("INVALID_EMAIL") }}</div>
                </label>
            </div>
            <div class="field">
                <label class="label">
                    <span class="hg-label">Password</span>
                    <div class="control">
                        <input class="input hg-input" type="password" placeholder="**********" v-model="userCredentials.password">
                    </div>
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
import { getErrorByCode } from "@utils/error";

export default {
    data: function() {
        return {
            errors: [],
            userCredentials: {
                email: null,
                password: null
            }
        }
    },
    computed: {
        isLoading() {
            return this.$store.state.status === 'loading'
        }
    },
    methods: {
        getErrorByCode: getErrorByCode,
        loginUser: function() {
            this.errors = []
            this.$store.dispatch('loginUser', this.userCredentials)
                .catch(error => this.errors.push(error))
        }
    }
}
</script>
