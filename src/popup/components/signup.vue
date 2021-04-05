<template>
    <div class="container">
        <div class="hg-subtitle subtitle has-text-centered">Create an Account</div>
        <form @submit.prevent="createUser" novalidate>
            <div class="field">
                <div class="label">
                    <div class="help is-danger">{{ getErrorByCode("FIREBASE_AUTH_ERROR") }}</div>
                </div>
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
                    <div class="help is-danger">{{ getErrorByCode("INVALID_PASSWORD") }}</div>
                </label>
            </div>
            <div class="field">
                <div class="control">
                    By filling this form, I agree to the <a :href="hellowareTermsURL" target="_blank">Terms</a> and <a :href="hellowarePrivacyPolicyURL" target="_blank">Privacy Policy</a> of Helloware Group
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
import { getErrorByCode } from "@utils/error";
import config from "@config";

export default {
    data: function() {
        return {
            errors: [],
            userCredentials: {
                email: "",
                password: "",
            },
            hellowareTermsURL: config.baseURI+config.routes.terms,
            hellowarePrivacyPolicyURL: config.baseURI+config.routes.privacyPolicy,
        }
    },
    computed: {
        isLoading() {
            return this.$store.state.status === 'loading'
        }
    },
    methods: {
        createUser: function () {
            this.errors = []
            this.$store.dispatch('createUser', this.userCredentials)
                .catch(error => this.errors.push(error))
        },
        getErrorByCode: getErrorByCode
    }
}
</script>
