<template>
    <section :class="$style.section">
        <div :class="$style.container">
            <figure :class="[$style.image, $style['is-128x128'], $style['logo-wrapper']]">
                <img alt="HelloWare Logo" :src="require('@public/icons/logo.png')">
            </figure>
        </div>
        <div :class="[$style.container, $style['has-text-centered']]" v-if="user.isLoggedIn">
            <div v-if="user.emailVerified">
                <div :class="[$style.title, $style['hg-title']]">HelloWare Group Rocket</div>
                <div :class="[$style.subtitle, $style['hg-subtitle']]">Powering Business Relationship</div>
                <div :class="$style['is-size-6']">Logged In as: {{ user.displayName }}</div>
                <div :class="[$style.columns, $style['is-mobile'], $style['mt-2']]">
                    <div :class="$style.column"><button :class="[$style['button'], $style['is-link']]" @click="redirectToSettings">Settings</button></div>
                    <div :class="$style.column"><button :class="[$style['button'], $style['is-danger']]" @click="Logout">Logout</button></div>
                </div>
            </div>
            <div v-else>
                <div :class="[$style['title'], $style['hg-title']]">Please verify your email!</div>
                <div :class="[$style['subtitle'], $style['hg-subtitle'], $style['has-text-left']]">
                    <p>Thanks for signing up! A verification mail has been sent to your email address. Please check your inbox to verify your email.</p>
                    <p>Note: you have to close the popup and start the plugin again after you verify the email.</p>
                    <p :class="$style['mt-3']" v-if="verificationEmailTimer > 0">Make sure you check the spam folder. You can also request resend the verification mail in {{ verificationEmailTimer }} seconds</p>
                </div>
                <button :class="[$style['button'], $style['is-link']]" @click="sendVerificationEmailToUser" :disabled="verificationEmailTimer > 0">Resend Verification Email</button>
            </div>
        </div>
        <auth v-else></auth>
    </section>
</template>

<script>
import firebase from '@services/firebase';
import config from '@config';
import auth from '../components/auth';

const CS = chrome.storage.sync

export default {
    data: function() {
        return {
            user: config.userDefaults,
            verificationEmailTimer: config.verificationEmailTimeInterval,
        }
    },
    components: {auth},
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
        saveDataToChromeStorage(object, propToUpdate, newValue) {
            CS.get([object], data => {
                if(!!data && !!data[object]) {
                    data[object][propToUpdate] = newValue
                    CS.set({object: data.object})
                }
            })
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
                if(user.emailVerified) localStorage.removeItem('verificationEmailTimer');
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
