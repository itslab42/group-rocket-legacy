<template>
    <div :class="$style['container']">
        <div :class="[$style['hg-subtitle'], $style['subtitle'], $style['has-text-centered']]">Create an Account</div>
        <div :class="$style['field']">
            <label :class="$style['label']">
                <span :class="$style['hg-label']">Email Address</span>
                <div :class="$style['control']">
                    <input :class="[$style['input'], $style['hg-input']]" type="email" placeholder="admin@helloware.io" v-model="userCredentials.email">
                </div>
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
            <div :class="$style['control']">
                <label :class="[$style['checkbox'], $style['is-primary']]">
                    <input type="checkbox"> I agree to the <a :href="signupTermsURL" target="_blank">terms and conditions</a>
                </label>
            </div>
        </div>
        <div :class="$style['field']">
            <div :class="$style['control']">
                <button :class="[$style['button'], $style['is-link'], $style['is-small']]">Create Account Now</button>
                <button :class="[$style['button'], $style['is-link'], $style['is-small'], $style['is-outlined']]" @click="updateRoute('LogIn')">Login</button>
            </div>
        </div>
    </div>
</template>

<script>
import config from '@config';
import firebase from '@services/firebase';

export default {
    data: function() {
        return {
            userCredentials: {
                email: null,
                password: null
            },
            signupTermsURL: config.baseURI+config.routes.terms
        }
    },
    methods: {
        updateRoute: function (route){
            this.$emit("updateRoute", route)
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
