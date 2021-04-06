<template>
    <section class="section">
        <div class="container">
            <figure class="image is-128x128 logo-wrapper">
                <img alt="HelloWare Logo" :src="require('@public/icons/logo.png')">
            </figure>
        </div>
        <div class="container has-text-centered" v-if="isUserAuth">
            <div v-if="user.emailVerified">
                <div class="title hg-title">{{ company.productName }}</div>
                <div class="subtitle"><p>{{ company.tagline }}<p></p></div>
                <div class="is-size-6">Logged In as: {{ user.displayName ? user.displayName : user.email }}</div>
                <div class="columns is-mobile mt-2">
                    <div class="column"><button class="button is-link" @click="redirectToSettings" style="width: 100%">Dashboard</button></div>
                    <div class="column"><button class="button is-danger" @click="Logout" style="width: 100%">Logout</button></div>
                </div>
            </div>
            <validate v-else></validate>
        </div>
        <router-view v-else></router-view>
    </section>
</template>

<script>
import { mapActions, mapGetters } from 'vuex';
import config from '@config';
import { isObjectEmpty } from "@utils/object";
import validate from './validate'

export default {
    data: function() {
        return {
            company: config.company,
        }
    },
    components: {validate},
    computed: {
        ...mapGetters(['isUserAuth', 'user'])
    },
    methods: {
        ...mapActions(['authAction', 'getUserFromBackground']),
        Logout() {
            this.$store.dispatch('logout')
        },
        redirectToSettings() {
            if (chrome.runtime.openOptionsPage) {
                chrome.runtime.openOptionsPage();
            } else {
                window.open(chrome.runtime.getURL('options.html'));
            }
        }
    },
    mounted: function (){
        this.getUserFromBackground()
        this.authAction();
    }
}
</script>

<style lang="scss">
@import "~bulma-fluent";

/* Root */
body {
    width: 24rem;
}
/* Markup */
.hg-section {
    padding: 3rem 2.5rem;
}
/* Typography */
.title {
    &.hg-title {
        font-size: 1.25rem;
    }
}
.subtitle p{
    font-size: 0.8rem;
}

/* Logo */
.logo-wrapper {
    margin: auto;
}

/* Icon */
.icon {
    height: 2.25rem!important;
    width: 2rem!important;
}
.button {
    &.is-focused:not(:active), &:focus:not(:active) {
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
