<template>
    <div class="p-4">
        <div class="py-4 has-text-centered">
            <div class="subtitle">Account Info</div>
        </div>
        <form class="py-4" @submit.prevent="validateForm">
            <div class="columns">
                <div class="column">
                    <div class="field">
                        <label class="label">
                            <span>E-mail</span>
                            <div class="control mt-2">
                                <input class="input" type="email" v-model="user.email" readonly>
                            </div>
                        </label>
                    </div>
                </div>
                <div class="column">
                    <div class="field">
                        <label class="label">
                            <span>HelloWare API Key</span>
                            <div class="control mt-2">
                                <input class="input" type="text" :value="database.apiKey" name="apiKey" @input="updateLocalUser($event)" placeholder="Your HelloWare API Key goes here..." ref="apiKey" :readonly="!isApiKeyEditable">
                            </div>
                        </label>
                    </div>
                </div>
            </div>
            <div class="columns">
                <div class="column has-text-right">
                    <button type="button" class="button is-small is-success has-background-success-dark" v-if="database.apiKey">Verified</button>
                    <button type="submit" :class="['button', 'is-small', 'is-link', 'ml-2', {'is-loading': isLoading}]" v-if="isApiKeyEditable" :disabled="apiKey === database.apiKey">Save</button>
                    <button type="button" class="button is-link is-small ml-2" v-text="apiKeyEditButtonText" @click="toggleApiKeyEditButton"></button>
                </div>
            </div>
        </form>
    </div>
</template>

<script>
import { mapGetters, mapState, mapActions } from 'vuex';
import config from "@config";

export default {
    data: function () {
        return {
            apiKey: null,
            apiKeyEditButtonText: 'Edit',
            isApiKeyEditable: false
        }
    },
    computed: {
        ...mapGetters(['isLoading']),
        ...mapState(['database', 'databaseRef', 'user']),
    },
    watch: {
        isApiKeyEditable: {
            handler(editable) {
                if(editable) this.$refs.apiKey.focus()
                else {
                    this.apiKey = this.database.apiKey
                    this.$refs.apiKey.blur()
                }
            }
        }
    },
    methods: {
        ...mapActions(['fetchHighLevelAPI']),
        toggleApiKeyEditButton() {
            this.isApiKeyEditable = !this.isApiKeyEditable
            this.apiKeyEditButtonText = this.isApiKeyEditable ? "Close" : "Edit"
        },
        updateLocalUser(event) {
            this.apiKey = event.target.value
        },
        validateForm: function () {
            console.log(this.apiKey)
            if(this.apiKey === this.database.apiKey) return;
            this.$store.commit('setState', 'loading')
            const APIRegex = /^([a-z0-9]{8})(-[a-z0-9]{4}){3}-([a-z0-9]{12})$/i;

            if(APIRegex.exec(this.apiKey) !== null) {
                this.fetchHighLevelAPI({
                    type: 'post',
                    url: 'https://rest.gohighlevel.com/v1/custom-fields/',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${this.apiKey}`
                    },
                    data: JSON.stringify({name: 'FB Group Name', dataType: 'TEXT'})
                }).then(async (response) => {
                    if(!response) return;
                    await this.databaseRef.set({
                        apiKey: this.apiKey,
                        FBGroupCFID: response.id
                    }).then(() => {
                        this.setNotification('success', {
                            message: config.messages.API_KEY_UPDATED,
                            onClosing: function () {window.location.reload()}
                        });
                    })
                }).catch(error => {
                    if(!!error.response) {
                        this.setNotification('error', {message: error.message})
                    }
                }).finally(() => this.toggleApiKeyEditButton())
            } else {
                this.setNotification('error', {
                    message: config.errors.INVALID_API_KEY
                })
            }
        },
        setNotification(type, options) {
            this.$store.commit('setState', '')
            this.$store.commit('setNotification', {
                type: type,
                options: options
            })
        }
    }
}
</script>
