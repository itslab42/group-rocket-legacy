<template>
    <div :class="$style['px-4']">
        <div class="">
            <div :class="$style['py-4']">
                <div :class="$style['has-text-centered']">
                    <div :class="$style['subtitle']">Account Info</div>
                </div>
            </div>
            <div :class="$style['py-4']">
                <form @submit="validateForm">
                    <div class="">
                        <div :class="$style['columns']">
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
                            <div :class="$style['column']">
                                <div :class="$style['field']">
                                    <label :class="$style['label']">
                                        <span>HelloWare API Key</span>
                                        <div :class="[$style['control'], $style['mt-2']]">
                                            <input :class="$style['input']" type="text" placeholder="Your HelloWare API Key goes here..." ref="apiKey" v-model="apiKey" :readonly="!isApiKeyEditable">
                                        </div>
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="">
                        <div :class="$style['columns']">
                            <div :class="[$style['column'], $style['has-text-right']]">
                                <button type="button" :class="[$style['button'], $style['is-success'], $style['is-small'], $style['has-background-success-dark']]" v-if="user.apiKey">Verified</button>
                                <button type="submit" :class="[$style['button'], $style['is-link'], $style['is-small'], $style['ml-2'], {[$style['is-loading']]: user.isLoading}]" v-if="isApiKeyEditable" :disabled="apiKey === user.apiKey">Save</button>
                                <button type="button" :class="[$style['button'], $style['is-link'], $style['is-small'], $style['ml-2']]" v-text="apiKeyEditButtonText" @click="toggleApiKeyEditButton"></button>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    </div>
</template>

<script>
import axios from 'axios';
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
            apiKey: !!this.user.apiKey ? this.user.apiKey : null,
            isApiKeyEditable: false,
            apiKeyEditButtonText: "Edit",
        }
    },
    watch: {
        isApiKeyEditable: {
            handler(editable) {
                if(editable) this.$refs.apiKey.focus()
                else {
                    this.apiKey = this.user.apiKey
                    this.$refs.apiKey.blur()
                }
            }
        }
    },
    methods: {
        toggleApiKeyEditButton() {
            this.isApiKeyEditable = !this.isApiKeyEditable
            this.apiKeyEditButtonText = this.isApiKeyEditable ? "Close" : "Edit"
        },
        validateForm: function (e) {
            if(this.apiKey === this.user.apiKey) return;
            this.user.isLoading = true
            const APIRegex = /^([a-z0-9]{8})(-[a-z0-9]{4}){3}-([a-z0-9]{12})$/i;

            if(APIRegex.exec(this.apiKey) !== null) {
                axios({
                    method: "post",
                    url: "https://rest.gohighlevel.com/v1/custom-fields/",
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${this.apiKey}`
                    },
                    data: JSON.stringify({name: 'FB Group Name', dataType: "TEXT"})
                }).then(async (response) => {
                    if(!response && !response.data) return;
                    await this.user.databaseRef.set({
                        apiKey: this.apiKey,
                        CFGNID: response.data.id
                    }).then(() => {
                        this.user.apiKey = this.apiKey
                        this.$root.$emit('notify', "success", {
                            title: "Success",
                            message: config.messages.API_KEY_UPDATED,
                            onClosing: function () {window.location.reload()}
                        });
                    })
                }).catch(error => {
                    if(config.isDebugMode) console.log(error)
                    if(error.response) {
                        let msg = "";
                        if(error.response.data.msg) {
                            if(error.response.data.msg === config.errors.highLevel.INVALID_API_KEY) msg = config.errors.INVALID_API_KEY
                            else msg = config.errors.UNKNOWN_ERROR
                        }
                        this.$root.$emit("notify", "error", {
                            title: "Error",
                            message: msg
                        })
                    } else {
                        this.$root.$emit("notify", "error", {
                            title: "Error",
                            message: config.errors.UNKNOWN_ERROR
                        })
                    }
                }).finally(() => {
                    this.user.isLoading = false
                    this.toggleApiKeyEditButton()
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
