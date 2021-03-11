<template>
    <div :class="$style['px-4']">
        <div class="">
            <div :class="$style['py-4']">
                <div :class="$style['has-text-centered']">
                    <div :class="$style['subtitle']">Account Info</div>
                </div>
            </div>
            <div :class="$style['py-4']">
                <form>
                    <div class="">
                        <div :class="$style['columns']">
                            <div :class="$style['column']">
                                <div :class="$style['field']">
                                    <label :class="$style['label']">
                                        <span>Name</span>
                                        <div :class="[$style['control'], $style['mt-2']]">
                                            <input :class="$style['input']" type="text" v-model="user.displayName" readonly>
                                        </div>
                                    </label>
                                </div>
                            </div>
                            <div :class="$style['column']">
                                <div :class="$style['field']">
                                    <label :class="$style['label']">
                                        <span>E-mail</span>
                                        <div :class="[$style['control'], $style['mt-2']]">
                                            <input :class="$style['input']" type="email" v-model="user.email" readonly>
                                        </div>
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="">
                        <div :class="$style['columns']">
                            <div :class="$style['column']">
                                <div :class="$style['field']">
                                    <label :class="$style['label']">
                                        <span>HelloWare API Key</span>
                                        <div :class="[$style['control'], $style['mt-2']]">
                                            <input :class="$style['input']" type="text" placeholder="Your HelloWare API Key goes here..." v-model="apiKey">
                                        </div>
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="">
                        <div :class="$style['columns']">
                            <div :class="[$style['column'], $style['has-text-right']]">
                                <button type="submit" :class="[$style['button'], $style['is-link'], $style['is-small'], {[$style['is-loading']]: user.isLoading}]" @click="validateForm">Save</button>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    </div>
</template>

<script>
import config from '@config';
export default {
    props: {
        user: {
            type: Object,
            required: true
        }
    },
    data: function () {
        return {
            apiKey: !!this.user.apiKey ? this.user.apiKey : null
        }
    },
    methods: {
        validateForm: function (e) {
            this.user.isLoading = true
            const APIRegex = /^([a-z0-9]{8})(-[a-z0-9]{4}){3}-([a-z0-9]{12})$/i;

            if(APIRegex.exec(this.apiKey) !== null) {
                this.user.databaseRef.child('apiKey').set(this.apiKey)
                    .then(() => {
                        this.$root.$emit('notify', "success", {
                            title: "Success",
                            message: config.message.API_KEY_UPDATED
                        });
                    }).catch(() => {
                    this.$root.$emit('notify', "error", {
                        title: "Error",
                        message: config.errors.UNKNOWN_ERROR
                    });
                }).finally(() => {
                    this.user.apiKey = this.apiKey
                    this.user.isLoading = false
                })
            } else {
                this.$root.$emit('notify', "error", {
                    title: "Error",
                    message: config.errors.INVALID_API_KEY
                });
                this.user.isLoading = false
            }
            e.preventDefault()
        }
    }
}
</script>

<style lang="scss" module>
@import "~bulma";
@import "~bulma-fluent";
@import "../options/styles/styles";
</style>
