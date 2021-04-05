<template>
    <div class="container">
        <div class="hg-subtitle subtitle has-text-centered">Reset Password</div>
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
                        <input class="input hg-input" type="email" placeholder="admin@helloware.io" v-model="userCredentials.email" :disabled="isSuccess">
                    </div>
                    <div class="help is-success" v-if="isSuccess">{{ message }}</div>
                    <div class="help is-danger">{{ getErrorByCode("INVALID_EMAIL") }}</div>
                </label>
            </div>
            <div class="field">
                <div class="control">
                    <button type="submit" :class="['button', 'is-link', 'is-small', {'is-loading': isLoading}]" :disabled="isSuccess">Reset Password</button>
                    <router-link to="/" class="button is-link is-small is-outlined ml-2">Go Back</router-link>
                </div>
            </div>
        </form>
    </div>
</template>

<script>
import config from "@config";
import { mapState } from 'vuex';
import { getErrorByCode, isEmailValid } from "@utils";

export default {
    data: function () {
        return {
            userCredentials: {
                email: null
            }
        }
    },
    computed: {
        ...mapState(['status', 'errors', 'message']),
        isLoading() {
            return this.status === 'loading'
        },
        isSuccess() {
            return this.status === 'success'
        }
    },
    methods: {
        getErrorByCode: getErrorByCode,
        validateForm: function() {
            // Clear the errors before validate again
            this.$store.commit('resetErrors');

            // email validation
            if(isEmailValid(this.userCredentials.email)) {
                this.$store.commit('authRequest')
                this.$store.dispatch('resetPassword', this.userCredentials.email)
            } else this.setError({ code: "INVALID_EMAIL", message: config.errors.INVALID_EMAIL})
        },
        setError: function(error) {
            this.$store.commit('setError', error)
        }
    }
}
</script>
