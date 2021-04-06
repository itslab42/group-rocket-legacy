<template>
    <div>
        <div class="title hg-title">Please verify your email!</div>
        <div class="subtitle hg-subtitle has-text-left">
            <p>Thanks for signing up! A verification mail has been sent to your email address. Please check your inbox to verify your email.</p>
            <p>Note: you have to close the popup and start the plugin again after you verify the email.</p>
            <p class="mt-3" v-if="resendEmailTime > 0">Make sure you check the spam folder. You can also request resend the verification mail in {{ resendEmailTime }} seconds</p>
        </div>
        <button class="button is-link" @click="sendVerificationEmail" :disabled="resendEmailTime > 0">Resend Verification Email</button>
    </div>
</template>
<script>
import { mapActions } from 'vuex';

export default {
    data: function() {
        return {
            resendEmailTime: 0,
        }
    },
    methods: {
        ...mapActions(['getVerificationEmailTime']),
        sendVerificationEmail() {
            this.$store.dispatch('sendVerificationEmail')
            this.startVerificationProcess()
        },
        startResendEmailTimer() {
            const timer = setInterval(() => {
                if(this.resendEmailTime > 0) {
                    this.resendEmailTime--
                } else clearInterval(timer)
            }, 1e3)
        },
        startVerificationProcess() {
            this.getVerificationEmailTime()
                .then(response => {
                    console.log(response.resendEmailTime)
                    this.resendEmailTime = response.resendEmailTime
                    this.startResendEmailTimer()
                }).catch(error => alert(error))
        }
    },
    mounted() {
        this.startVerificationProcess()
    }
}
</script>
