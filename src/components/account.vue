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
                                            <input :class="$style['input']" type="text" placeholder="Your HelloWare API Key goes here..." v-model="apiKey" :readonly="!isApiKeyEditable">
                                        </div>
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="">
                        <div :class="$style['columns']">
                            <div :class="[$style['column'], $style['has-text-right']]">
                                <button type="submit" :class="[$style['button'], $style['is-link'], $style['is-small'], $style['ml-2'], {[$style['is-loading']]: user.isLoading}]" v-if="isApiKeyEditable" :disabled="apiKey === user.apiKey">Save</button>
                                <button type="button" :class="[$style['button'], $style['is-link'], $style['is-small']]" v-text="apiKeyEditButtonText" @click="toggleApiKeyEditButton"></button>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
            <div :class="$style['py-4']">
                <div :class="[]">
                    <div :class="$style['mb-5']">
                        <div :class="$style['card']">
                            <header :class="$style['card-header']">
                                <div :class="[$style['card-header-title'], $style['HG-card-title']]">Pending Contacts</div>
                            </header>
                            <div :class="$style['card-content']">
                                <table :class="$style['table']">
                                    <tbody v-if="!!pendingContacts">
                                        <tr>
                                            <th>Applicant Name</th>
                                            <th>Answer 1</th>
                                            <th>Answer 2</th>
                                            <th>Answer 3</th>
                                        </tr>
                                        <tr v-for="contact in pendingContacts[0]">
                                            <td>{{ contact.applicantName }}</td>
                                            <td :class="$style['has-text-right']" v-for="data in contact.applicantAnswers">{{ data.answer }}</td>
                                        </tr>
                                    </tbody>
                                    <tbody v-else>
                                        <tr>No Records Found!</tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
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
            apiKey: !!this.user.apiKey ? this.user.apiKey : null,
            isApiKeyEditable: false,
            apiKeyEditButtonText: "Edit",
            pendingContacts: null
        }
    },
    watch: {
        isApiKeyEditable: {
            handler(val) {
                console.log(val)
            }
        }
    },
    methods: {
        toggleApiKeyEditButton() {
            if(this.isApiKeyEditable) {
                this.apiKey = this.user.apiKey
            }
            this.isApiKeyEditable = !this.isApiKeyEditable
            this.apiKeyEditButtonText = this.isApiKeyEditable ? "Close" : "Edit"
        },
        validateForm: function (e) {
            if(this.apiKey === this.user.apiKey) return;
            this.user.isLoading = true
            const APIRegex = /^([a-z0-9]{8})(-[a-z0-9]{4}){3}-([a-z0-9]{12})$/i;

            if(APIRegex.exec(this.apiKey) !== null) {
                this.user.databaseRef.child('apiKey').set(this.apiKey)
                    .then(() => {
                        this.$root.$emit('notify', "success", {
                            title: "Success",
                            message: config.messages.API_KEY_UPDATED
                        });
                        // window.location.reload();
                    }).catch((error) => {
                    this.$root.$emit('notify', "error", {
                        title: "Error",
                        message: config.errors.UNKNOWN_ERROR
                    });
                    console.log(error)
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
    },
    mounted() {
        chrome.storage.local.get(["HellowareProfileData"], data => {
            if(!!data.HellowareProfileData) {
                this.pendingContacts = data.HellowareProfileData
                console.log(this.pendingContacts[0])
            }
        })
    }
}
</script>

<style lang="scss" module>
@import "~bulma";
@import "~bulma-fluent";
@import "../options/styles/styles";
</style>
