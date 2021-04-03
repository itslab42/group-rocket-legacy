<template>
    <section class="section">
        <div class="container">
            <figure class="image is-128x128 logo-wrapper">
                <img alt="HelloWare Logo" :src="require('@public/icons/logo.png')">
            </figure>
        </div>
        <div class="container has-text-centered" v-if="user.isLoggedIn">
            <div v-if="user.emailVerified">
                <div class="title hg-title">{{ company.productName }}</div>
                <div class="subtitle">{{ company.tagline }}</div>
                <div class="is-size-6">Logged In as: {{ user.email }}</div>
                <div class="columns is-mobile mt-2">
                    <div class="column"><button class="button is-link" @click="redirectToSettings" style="width: 100%">Dashboard</button></div>
                    <div class="column"><button class="button is-danger" @click="Logout" style="width: 100%">Logout</button></div>
                </div>
            </div>
            <div v-else>
                <div class="title hg-title">Please verify your email!</div>
                <div class="subtitle hg-subtitle has-text-left">
                    <p>Thanks for signing up! A verification mail has been sent to your email address. Please check your inbox to verify your email.</p>
                    <p>Note: you have to close the popup and start the plugin again after you verify the email.</p>
                    <p class="mt-3" v-if="verificationEmailTimer > 0">Make sure you check the spam folder. You can also request resend the verification mail in {{ verificationEmailTimer }} seconds</p>
                </div>
                <button class="button is-link" @click="sendVerificationEmailToUser" :disabled="verificationEmailTimer > 0">Resend Verification Email</button>
            </div>
        </div>
        <router-view v-else></router-view>
    </section>
</template>

<script>
import firebase from '@services/firebase';
import config from '@config';

const CS = chrome.storage.sync

export default {
    data: function() {
        return {
            company: config.company,
            user: config.userDefaults,
            verificationEmailTimer: config.verificationEmailTimeInterval,
        }
    },
    methods: {
        isObjectEmpty(object) {
            return Object.keys(object).length === 0 && object.constructor === Object;
        },
        Logout() {
            firebase.signOut();
        },
        redirectToSettings() {
            if (chrome.runtime.openOptionsPage) {
                chrome.runtime.openOptionsPage();
            } else {
                window.open(chrome.runtime.getURL('options.html'));
            }
        },
        sendVerificationEmailToUser() {
            this.verificationEmailTimer = config.verificationEmailTimeInterval
            firebase.auth().currentUser.sendEmailVerification()
                .then(() => this.startVerificationEmailTimer())
                .catch(() => alert(config.errors.UNKNOWN_ERROR))
        },
        startVerificationEmailTimer() {
            const timer = setInterval(() => {
                if(this.verificationEmailTimer > 0) {
                    this.verificationEmailTimer--
                    localStorage.setItem('verificationEmailTimer', this.verificationEmailTimer);
                } else clearInterval(timer)
            }, 1e3)
        }
    },
    mounted: function (){
        if(!!localStorage.getItem('verificationEmailTimer')) {
            this.verificationEmailTimer = localStorage.getItem('verificationEmailTimer')
            this.startVerificationEmailTimer()
        }
        CS.get(["HelloWare"], (data) => {
            if(!!data && !!data.HelloWare) {
                if(!!data.HelloWare.user && !this.isObjectEmpty(data.HelloWare.user)) this.user = data.HelloWare.user
            }
        })
        firebase.auth().onAuthStateChanged((user) => {
            if(!!user) {
                Object.keys(config.userDefaults).forEach(each => this.user[each] = user[each])
                this.user.isLoggedIn = !!user
                if(user.emailVerified && !!localStorage.getItem('verificationEmailTimer')) localStorage.removeItem('verificationEmailTimer');
                console.log(this.user)
            } else this.user = {
                uid: null,
                displayName: null,
                email: null,
                emailVerified: false,
                photoURL: null,
                isLoggedIn: false
            };
        });
        this.$root.$on('startTimer', this.startVerificationEmailTimer)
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
.subtitle {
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
