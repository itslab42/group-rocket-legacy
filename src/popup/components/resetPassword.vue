<template>
    <div class="container">
        <div class="hg-subtitle subtitle has-text-centered">Reset Password</div>
        <form @submit.prevent="resetPassword" novalidate>
            <div class="field">
                <div class="help is-danger">{{ getErrorByCode("FIREBASE_AUTH_ERROR") }}</div>
            </div>
            <div class="field">
                <label class="label">
                    <span class="hg-label">Email Address</span>
                    <div class="control">
                        <input class="input hg-input" type="email" placeholder="admin@helloware.io" v-model="userCredentials.email">
                    </div>
                    <div class="help is-success" v-if="isSuccess">{{ successMessage }}</div>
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
import { mapState } from 'vuex';
import { getErrorByCode } from "@utils/error";

export default {
    data: function () {
        return {
            errors: [],
            successMessage: "",
            userCredentials: {
                email: null
            }
        }
    },
    computed: {
        ...mapState(['status']),
        isLoading() {
            return this.status === 'loading'
        },
        isSuccess() {
            return this.status === 'success'
        }
    },
    methods: {
        getErrorByCode: getErrorByCode,
        resetPassword: function() {
            this.errors = []
            this.$store.dispatch('resetPassword', this.userCredentials.email)
                .then(response => {
                    if (response.success) this.successMessage = response.message
                })
                .catch(error => this.errors.push(error))
        }
    }
}
</script>
