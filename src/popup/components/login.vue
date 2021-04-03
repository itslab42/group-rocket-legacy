<template>
    <div class="container">
        <div class="hg-subtitle subtitle has-text-centered">Welcome Back!</div>
        <form @submit="loginUser">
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
                    <button :class="['button', 'is-link', 'is-small', {'is-loading': isLoading}]" @click="loginUser">Login Now</button>
                    <router-link to="/signup" class="button is-link is-small is-outlined ml-2">Create Account</router-link>
                </div>
            </div>
        </form>
    </div>
</template>

<script>
import config from "@config";
import firebase from "@services/firebase";

export default {
    data: function() {
        return {
            errors: [],
            isLoading: false,
            userCredentials: {
                email: null,
                password: null
            }
        }
    },
    methods: {
        getErrorByCode: function (code) {
            if(!["INVALID_EMAIL", "INVALID_PASSWORD", "FIREBASE_AUTH_ERROR"].includes(code)) return;
            const foundError = this.errors.find(error => error.code === code);
            return foundError ? foundError.message : "";
        },
        isEmailValid: function (email) {
            const regex = /[a-z0-9!#$%&'*+\/=?^_‘{|}~-]+(?:\.[a-z0-9!#$%&'*+\/=?^_‘{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?/g;
            return regex.test(email);
        },
        loginUser: function(e) {
            e.preventDefault();
            if(this.validateForm(this.userCredentials)) {
                this.isLoading = true
                firebase.signIn(this.userCredentials)
                    .catch(error => {
                        let errorMessage = "";
                        if(error.code === "auth/invalid-email") errorMessage = config.errors.INVALID_EMAIL
                        else if(error.code === "auth/user-disabled") errorMessage = config.errors.USER_DISABLED
                        else if(error.code === "auth/user-not-found") errorMessage = config.errors.USER_NOT_FOUND
                        else if(error.code === "auth/wrong-password") errorMessage = config.errors.WRONG_PASSWORD
                        else errorMessage = config.errors.UNKNOWN_ERROR

                        this.errors.push({code: "FIREBASE_AUTH_ERROR", message: errorMessage})
                    })
                    .finally(() => this.isLoading = false)
            }
        },
        updateRoute: function (route){
            this.$emit("updateRoute", route)
        },
        validateForm: function(userCredentials) {
            this.errors = [];
            if(!this.isEmailValid(userCredentials.email)) this.errors.push({code: "INVALID_EMAIL", message: config.errors.INVALID_EMAIL})
            return this.errors.length === 0
        }
    }
}
</script>
