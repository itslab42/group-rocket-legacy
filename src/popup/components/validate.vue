<template>
    <div>
        <div class="title hg-title">Please verify your email!</div>
        <div class="subtitle hg-subtitle has-text-left">
            <p>Thanks for signing up! A verification mail has been sent to your email address. Please check your inbox to verify your email.</p>
            <p>Note: you have to close the popup and start the plugin again after you verify the email.</p>
            <p class="mt-3" v-if="verificationEmailTimer > 0">Make sure you check the spam folder. You can also request resend the verification mail in {{ verificationEmailTimer }} seconds</p>
        </div>
        <button class="button is-link" @click="sendVerificationEmailToUser" :disabled="verificationEmailTimer > 0">Resend Verification Email</button>
    </div>
</template>
<script>
import config from '@config';
import firebase from '@services/firebase';

export default {
    data: function() {
        return {
            verificationEmailTimer: config.verificationEmailTimeInterval,
        }
    },
    methods: {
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
    mounted() {
        if(!!localStorage.getItem('verificationEmailTimer')) {
            this.verificationEmailTimer = localStorage.getItem('verificationEmailTimer')
            this.startVerificationEmailTimer()
        }
        this.$root.$on('startTimer', this.startVerificationEmailTimer)
    }
}
</script>
