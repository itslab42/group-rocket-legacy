<template>
    <section :class="$style.section">
        <div :class="$style.container">
            <figure :class="[$style.image, $style['is-128x128'], $style['logo-wrapper']]">
                <img alt="HelloWare Logo" :src="require('@public/icons/logo.png')">
            </figure>
        </div>
        <div :class="[$style.container, $style['has-text-centered']]" v-if="user.isLoggedIn">
            <div :class="[$style.title, $style['hg-title']]">HelloWare Group Rocket</div>
            <div :class="[$style.subtitle, $style['hg-subtitle']]">Powering Business Relationship</div>
            <div :class="$style['is-size-6']">Logged In as: {{ user.displayName }}</div>
            <div :class="[$style.columns, $style['is-mobile'], $style['mt-2']]">
                <div :class="$style.column"><button :class="[$style.button, $style['is-link']]" @click="redirectToSettings">Settings</button></div>
                <div :class="$style.column"><button :class="[$style.button, $style['is-danger']]" @click="Logout">Logout</button></div>
            </div>
        </div>
        <auth :user.sync="user" v-else></auth>
    </section>
</template>

<script>
import firebase from '@services/firebase';
import config from '@config';
import Auth from '../components/auth.vue';

export default {
    data: function() {
        return {
            user: config.userDefaults
        }
    },
    components: {Auth},
    methods: {
        redirectToSettings() {
            if (chrome.runtime.openOptionsPage) {
                chrome.runtime.openOptionsPage();
            } else {
                window.open(chrome.runtime.getURL('options.html'));
            }
        },
        Logout() {
            firebase.signOut();
        }
    },
    mounted: function (){
        chrome.storage.sync.get(["HelloWareProfile"], (data) => {
            if(!!data) {
                this.user = data.HelloWareProfile
            }
        })
        firebase.auth().onAuthStateChanged((user) => {
            if(!!user) {
                Object.keys(config.userDefaults).forEach(each => this.user[each] = user[each])
                this.user.isLoggedIn = !!user
            } else this.user = {
                uid: null,
                displayName: null,
                email: null,
                photoURL: null,
                isLoggedIn: false
            };
        });
    }
}
</script>

<style lang="scss" module>
@import "~bulma";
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
.subtitle {
    &.hg-subtitle {
        font-size: 0.8rem;
    }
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
</style>
