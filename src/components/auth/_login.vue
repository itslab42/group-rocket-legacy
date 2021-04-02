<template>
    <div :class="$style['container']">
        <div :class="[$style['hg-subtitle'], $style['subtitle'], $style['has-text-centered']]">Welcome Back!</div>
        <form @submit="loginUser">
            <div :class="$style['field']">
                <div :class="[$style['help'], $style['is-danger']]">{{ getErrorByCode("FIREBASE_AUTH_ERROR") }}</div>
            </div>
            <div :class="$style['field']">
                <label :class="$style['label']">
                    <span :class="$style['hg-label']">Email Address</span>
                    <div :class="$style['control']">
                        <input :class="[$style['input'], $style['hg-input']]" type="email" placeholder="admin@helloware.io" v-model="userCredentials.email">
                    </div>
                    <div :class="[$style['help'], $style['is-danger']]">{{ getErrorByCode("INVALID_EMAIL") }}</div>
                </label>
            </div>
            <div :class="$style['field']">
                <label :class="$style['label']">
                    <span :class="$style['hg-label']">Password</span>
                    <div :class="$style['control']">
                        <input :class="[$style['input'], $style['hg-input']]" type="password" placeholder="**********" v-model="userCredentials.password">
                    </div>
                </label>
            </div>
            <div :class="$style['field']">
                <div :class="[$style['control'], $style['has-text-right']]">
                    <label :class="[$style['label'], $style['hg-label']]" style="cursor: pointer" @click="updateRoute('ResetPassword')">Forgot password</label>
                </div>
            </div>
            <div :class="$style['field']">
                <div :class="$style['control']">
                    <button :class="[$style['button'], $style['is-link'], $style['is-small'], {[$style['is-loading']]: isLoading}]" @click="loginUser">Login Now</button>
                    <button :class="[$style['button'], $style['is-link'], $style['is-small'], $style['is-outlined'], $style['ml-2']]" @click="updateRoute('SignUp')">Create Account</button>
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

<style lang="scss"  module>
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
