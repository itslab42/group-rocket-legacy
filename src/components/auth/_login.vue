<template>
    <div :class="$style['container']">
        <div :class="[$style['hg-subtitle'], $style['subtitle'], $style['has-text-centered']]">Welcome Back!</div>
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
            <div :class="[$style['control'], $style['has-text-right']]">
                <label :class="[$style['label'], $style['hg-label']]" style="cursor: pointer" @click="updateRoute('ResetPassword')">Forgot password</label>
            </div>
        </div>
        <div :class="$style['field']">
            <div :class="$style['control']">
                <button :class="[$style['button'], $style['is-link'], $style['is-small']]">Login Now</button>
                <button :class="[$style['button'], $style['is-link'], $style['is-small'], $style['is-outlined'], $style['ml-2']]" @click="updateRoute('SignUp')">Create Account</button>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    data: function() {
        return {
            userCredentials: {
                email: null,
                password: null
            }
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
