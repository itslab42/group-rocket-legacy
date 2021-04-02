<template>
    <div :class="$style['container']">
        <div :class="[$style['hg-subtitle'], $style['subtitle'], $style['has-text-centered']]">Create an Account</div>
        <form @submit="createUser">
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
                    <div :class="[$style['help'], $style['is-danger']]">{{ getErrorByCode("INVALID_PASSWORD") }}</div>
                </label>
            </div>
            <div :class="$style['field']">
                <div :class="$style['control']">
                    By filling this form, I agree to the <a :href="hellowareTermsURL" target="_blank">Terms</a> and <a :href="hellowarePrivacyPolicyURL" target="_blank">Privacy Policy</a> of Helloware Group
                </div>
            </div>
            <div :class="$style['field']">
                <div :class="$style['control']">
                    <button :class="[$style['button'], $style['is-link'], $style['is-small'], {[$style['is-loading']]: isLoading}]" @click="createUser">Create Account Now</button>
                    <button :class="[$style['button'], $style['is-link'], $style['is-small'], $style['is-outlined'], $style['ml-2']]" @click="updateRoute('LogIn')">Login</button>
                </div>
            </div>
        </form>
    </div>
</template>

<script>
import config from '@config';
import firebase from '@services/firebase';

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
            isLoading: false
        }
    },
    methods: {
        createUser: function (e) {
            e.preventDefault();
            if(this.validateForm(this.userCredentials)) {
                this.isLoading = true
                firebase.createUser(this.userCredentials)
                    .then(user => {
                        if(!user.emailVerified) this.$root.$emit('startTimer')
                        user.sendEmailVerification()
                            .then(() => this.isLoading = false)
                    })
                    .catch(error => {
                        let errorMessage = "";
                        if(error.code === "auth/invalid-email") errorMessage = config.errors.INVALID_EMAIL
                        else if(error.code === "auth/email-already-in-use") errorMessage = config.errors.EMAIL_ALREADY_IN_USE
                        else errorMessage = config.errors.UNKNOWN_ERROR

                        this.errors.push({code: "FIREBASE_AUTH_ERROR", message: errorMessage})
                    })
            }
        },
        getErrorByCode: function (code) {
            if(!["INVALID_EMAIL", "INVALID_PASSWORD", "FIREBASE_AUTH_ERROR"].includes(code)) return;
            const foundError = this.errors.find(error => error.code === code);
            return foundError ? foundError.message : "";
        },
        isEmailValid: function (email) {
            const regex = /[a-z0-9!#$%&'*+\/=?^_‘{|}~-]+(?:\.[a-z0-9!#$%&'*+\/=?^_‘{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?/g;
            return regex.test(email);
        },
        isPasswordValid: function(password) {
            return (/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/g).test(password)
        },
        updateRoute: function (route){
            this.$emit("updateRoute", route)
        },
        validateForm: function(userCredentials) {
            this.errors = [];
            if(!this.isEmailValid(userCredentials.email)) this.errors.push({code: "INVALID_EMAIL", message: config.errors.INVALID_EMAIL})
            if(!this.isPasswordValid(userCredentials.password)) this.errors.push({code: "INVALID_PASSWORD", message: config.errors.INVALID_PASSWORD})
            return this.errors.length === 0
        },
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
