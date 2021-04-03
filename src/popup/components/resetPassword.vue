<template>
    <div class="container">
        <div class="hg-subtitle subtitle has-text-centered">Reset Password</div>
        <form @submit="resetPassword">
            <div class="field">
                <div class="help is-danger">{{ getErrorByCode("FIREBASE_AUTH_ERROR") }}</div>
            </div>
            <div class="field">
                <label class="label">
                    <span class="hg-label">Email Address</span>
                    <div class="control">
                        <input class="input hg-input" type="email" placeholder="admin@helloware.io" v-model="userCredentials.email">
                    </div>
                    <div class="help is-danger" v-if="!isSuccess">{{ getErrorByCode("INVALID_EMAIL") }}</div>
                    <div class="help success" v-else>{{ successMessage }}</div>
                </label>
            </div>
            <div class="field">
                <div class="control">
                    <button :class="['button', 'is-link', 'is-small', {'is-loading': isLoading}]" @click="resetPassword">Reset Password</button>
                    <router-link to="/" class="button is-link is-small is-outlined ml-2">Go Back</router-link>
                </div>
            </div>
        </form>
    </div>
</template>

<script>
import firebase from '@services/firebase';
import config from "@config";

export default {
    data: function () {
        return {
            errors: [],
            isLoading: false,
            isSuccess: false,
            successMessage: "",
            userCredentials: {
                email: null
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
        resetPassword: function(e) {
            e.preventDefault();
            if(this.validateForm(this.userCredentials)) {
                this.isLoading = true
                firebase.auth().sendPasswordResetEmail(this.userCredentials.email)
                    .then(() => {
                        this.isSuccess = true
                        this.successMessage = "Reset Password Email has been successfully sent"
                    })
                    .catch(error => {
                        let errorMessage = "";
                        if(error.code === "auth/invalid-email") errorMessage = config.errors.INVALID_EMAIL
                        else if(error.code === "auth/user-not-found") errorMessage = config.errors.USER_NOT_FOUND
                        else errorMessage = config.errors.UNKNOWN_ERROR

                        this.errors.push({code: "FIREBASE_AUTH_ERROR", message: errorMessage})
                    })
                    .finally(() => this.isLoading = false)
            }
        },
        validateForm: function(userCredentials) {
            this.errors = [];
            if(!this.isEmailValid(userCredentials.email)) this.errors.push({code: "INVALID_EMAIL", message: config.errors.INVALID_EMAIL})
            return this.errors.length === 0
        }
    }
}
</script>
