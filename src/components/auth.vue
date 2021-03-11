<template>
    <div :class="[$style.container, $style['has-text-centered']]">
        <button :class="[$style['button'], $style['is-link'], {[$style['is-loading']]: isLoading}]" @click="signIn">Sign-in with Google</button>
        <div :class="[$style['has-text-danger-dark'], $style['mt-3']]" v-if="errors">
            <ul>
                <li v-for="error in errors">{{ error }}</li>
            </ul>
        </div>
    </div>
</template>

<script>
import firebase from '@services/firebase';
import config from '@config';

export default {
    props: {
        user: {
            type: Object,
            required: true
        }
    },
    data: function() {
        return {
            errors: [],
            isLoading: false
        }
    },
    methods: {
        signIn: function () {
            this.isLoading = true;
            firebase.signIn()
                .catch(error => {
                    this.addError(error);
                    if(config.isDebugMode) console.error(error);
                })
                .finally(() => this.isLoading = false);
        },
        addError: function (error) {
            if(!this.errors.includes(error)) {
                this.errors.push(error)
            }
        }
    }
};
</script>

<style lang="scss" module>
@import "~bulma";
@import "~bulma-fluent";
.button {
    &.is-focused:not(:active), &:focus:not(:active) {
        box-shadow: none !important;
    }
}
</style>
