<template>
    <div :class="$style['container']">
        <div :class="[$style['hg-subtitle'], $style['subtitle'], $style['has-text-centered']]">Reset Password</div>
        <form @submit="resetPassword">
            <div :class="$style['field']">
                <div :class="[$style['help'], $style['is-danger']]">{{ getErrorByCode("FIREBASE_AUTH_ERROR") }}</div>
            </div>
            <div :class="$style['field']">
                <label :class="$style['label']">
                    <span :class="$style['hg-label']">Email Address</span>
                    <div :class="$style['control']">
                        <input :class="[$style['input'], $style['hg-input']]" type="email" placeholder="admin@helloware.io" v-model="userCredentials.email">
                    </div>
                    <div :class="[$style['help'], $style['is-danger']]" v-if="!isSuccess">{{ getErrorByCode("INVALID_EMAIL") }}</div>
                    <div :class="[$style['help'], $style['is-success']]" v-else>{{ successMessage }}</div>
                </label>
            </div>
            <div :class="$style['field']">
                <div :class="$style['control']">
                    <button :class="[$style['button'], $style['is-link'], $style['is-small'], {[$style['is-loading']]: isLoading}]" @click="resetPassword">Reset Password</button>
                    <button :class="[$style['button'], $style['is-link'], $style['is-small'], $style['is-outlined'], $style['ml-2']]" @click="updateRoute('LogIn')">Go Back</button>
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
        updateRoute: function () {
            this.$emit('updateRoute', "LogIn")
        },
        validateForm: function(userCredentials) {
            this.errors = [];
            if(!this.isEmailValid(userCredentials.email)) this.errors.push({code: "INVALID_EMAIL", message: config.errors.INVALID_EMAIL})
            return this.errors.length === 0
        }
    }
}
</script>

<style lang="scss" module>
@import "~bulma";
@import "~bulma-fluent";
.button, .input {
    &.is-focused, &:focus {
        box-shadow: none !important;
    }
}
.hg- {
    &subtitle {
        font-size: 1.125rem
    }
    &label {
        color: gray;
    }
    &input {
        border-width: 0 0 2px;
    }
}
</style>
