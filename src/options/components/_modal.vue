<template>
    <div class="modal is-active">
        <div class="modal-background"></div>
        <div class="modal-content box" v-if="modalOptions.action === 'insert'">
            <form @submit.prevent="validateForm">
                <div class="container">
                    <div class="columns">
                        <div class="column has-text-centered">Add {{ modalOptions.target }}</div>
                    </div>
                    <div class="columns">
                        <div class="column">
                            <div class="field">
                                <label class="label">
                                    <span>Name</span>
                                    <div class="control">
                                        <input class="input" type="text" v-model="modalData.name">
                                    </div>
                                </label>
                            </div>
                        </div>
                        <div class="column" v-if="modalOptions.target === 'Group'">
                            <div class="field">
                                <label class="label">
                                    <span>Link</span>
                                    <div class="control">
                                        <input class="input" type="url" v-model="modalData.URL">
                                    </div>
                                </label>
                            </div>
                        </div>
                    </div>
                    <div class="columns">
                        <div class="column has-text-right">
                            <button type="submit" :class="['button', 'is-link', 'is-small', {'is-loading': isLoading}]">Save</button>
                            <button class="button is-white is-small" @click="closeModal">Cancel</button>
                        </div>
                    </div>
                </div>
            </form>
        </div>
        <div class="modal-content box" v-if="modalOptions.action === 'edit'">
            <div class="container">
                <div class="columns">
                    <div class="column has-text-centered">Edit {{ modalOptions.target }}</div>
                </div>
                <div class="columns">
                    <div class="column">
                        <div class="'field">
                            <label class="label">
                                <span>Name</span>
                                <div class="control">
                                    <input class="input" type="text" name="name" :value="modalOptions.data.name" @input="updateModalData">
                                </div>
                            </label>
                        </div>
                    </div>
                    <div class="column" v-if="modalOptions.target === 'Group'">
                        <div class="field">
                            <label class="label">
                                <span>Link</span>
                                <div class="control">
                                    <input class="input" type="url" name="URL" :value="modalOptions.data.URL" @input="updateModalData" disabled>
                                </div>
                            </label>
                        </div>
                    </div>
                </div>
                <div class="columns">
                    <div class="column has-text-right">
                        <button :class="['button', 'is-link', 'is-small', {'is-loading': isLoading}]" @click="validateForm">Save</button>
                        <button class="button is-white is-small" @click="closeModal">Cancel</button>
                    </div>
                </div>
            </div>
        </div>
        <div class="modal-content box" v-if="modalOptions.action === 'delete'">
            <div class="columns">
                <div class="column is-two-thirds">Are you sure you wanna delete that?</div>
                <div class="column has-text-right">
                    <button :class="['button', 'is-link', 'is-small', {'is-loading': isLoading}]" @click="modalAction">Yeah</button>
                    <button class="button is-white is-small" @click="closeModal">Cancel</button>
                </div>
            </div>
        </div>
        <button @click="closeModal" class="modal-close is-large"></button>
    </div>
</template>

<script>
import { mapActions, mapGetters, mapState } from 'vuex';
import config from "@config";
import { createGroupTag, isFieldNameInvalid } from "@utils";

export default {
    data: function() {
        return {
            modalData: {
                name: null,
                URL: null
            }
        }
    },
    computed: {
        modalOptions: function () {
            return this.$store.state.modal.options
        },
        isEdited: function() {
            return Object.values(this.modalData).some(each => !!each)
        },
        ...mapGetters(['apiKey', 'isLoading']),
        ...mapState(['databaseRef'])
    },
    methods: {
        ...mapActions({
            closeModal: 'modal/closeModal',
            getDataFromHighLevel: 'getDataFromHighLevel',
            fetchHighLevelAPI: 'fetchHighLevelAPI',
        }),
        updateModalData(event) {
            this.modalData[event.target.name] = event.target.value
        },
        modalAction() {
            switch (this.modalOptions.action) {
                case 'insert':
                    if(this.modalOptions.target === 'Field') {
                        this.$store.commit('setState', 'loading')
                        let formData = JSON.stringify({name: `${this.modalData.name}`, dataType: "TEXT"});

                        this.fetchHighLevelAPI({
                            type: 'post',
                            url: 'https://rest.gohighlevel.com/v1/custom-fields/',
                            headers: {
                                'Content-Type': 'application/json',
                                'Authorization': `Bearer ${this.apiKey}`
                            },
                            data: formData
                        }).then(async () => {
                            await this.getDataFromHighLevel()
                            this.closeModal()
                        }).catch(error => {
                            this.$store.commit('setNotification', {
                                type: 'error',
                                options: {message: `${error.message} (${error.response})`}
                            })
                        }).finally(() => this.$store.commit('setState', ''))
                    }
                    else if(this.modalOptions.target === 'Group') {
                        this.$store.commit('setState', 'loading')

                        this.modalData.id = new Date().getTime();
                        this.databaseRef.child('groups').child(`${this.modalData.id}`)
                            .set({
                                id: this.modalData.id,
                                name: this.modalData.name,
                                URL: this.modalData.URL,
                                settings: {
                                    groupTag: createGroupTag(this.modalData.name),
                                    questions: [
                                        {_id: '', isActive: false, name: ''},
                                        {_id: '', isActive: false, name: ''},
                                        {_id: '', isActive: false, name: ''}
                                    ],
                                    ruleAcceptanceRequired: false
                                }
                            })
                            .then(() => this.closeModal())
                            .catch(() => {
                                this.$store.commit('setNotification', {
                                    type: 'error',
                                    options: {message: config.errors.UNKNOWN_ERROR}
                                })
                            }).finally(() => this.$store.commit('setState', ''))
                    }
                    break;

                case 'edit':
                    if(this.modalOptions.target === "Field") {
                        this.$store.commit('setState', 'loading')
                        let formData = JSON.stringify({name: `${this.modalData.name}`, dataType: "TEXT"});
                        this.fetchHighLevelAPI({
                            type: 'put',
                            url: `https://rest.gohighlevel.com/v1/custom-fields/${this.modalOptions.data.id}`,
                            headers: {
                                'Content-Type': 'application/json',
                                'Authorization': `Bearer ${this.apiKey}`
                            },
                            data: formData
                        }).then(async () => {
                            await this.getDataFromHighLevel()
                            this.closeModal()
                        }).catch(error => {
                            this.$store.commit('setNotification', {
                                type: 'error',
                                options: {message: `${error.message} (${error.response})`}
                            })
                        }).finally(() => this.$store.commit('setState', ''))
                    }
                    else if(this.modalOptions.target === "Group") {
                        this.$store.commit('setState', 'loading')
                        this.databaseRef.child('groups').child(`${this.modalOptions.data.id}`)
                            .update({
                                name: this.modalData.name
                            })
                            .then(() => this.closeModal())
                            .catch(() => {
                                this.$root.$emit("notify", "error", {
                                    title: "Error",
                                    message: config.errors.UNKNOWN_ERROR
                                })
                            }).finally(() => this.$store.commit('setState', ''))
                    }
                    break;

                case 'delete':
                    if(this.modalOptions.target === "Field") {
                        this.$store.commit('setState', 'loading')
                        this.fetchHighLevelAPI({
                            type: 'delete',
                            url: `https://rest.gohighlevel.com/v1/custom-fields/${this.modalOptions.data}`,
                            headers: {'Authorization': `Bearer ${this.apiKey}`},
                        }).then(async () => {
                            await this.getDataFromHighLevel()
                            this.closeModal()
                        }).catch(error => {
                            this.$store.commit('setNotification', {
                                type: 'error',
                                options: {message: `${error.message} (${error.response})`}
                            })
                        }).finally(() => this.$store.commit('setState', ''))
                    }
                    else if(this.modalOptions.target === "Group") {
                        this.$store.commit('setState', 'loading')
                        this.databaseRef.child('groups').child(`${this.modalOptions.data}`)
                            .remove()
                            .then(() => {
                                this.closeModal()
                                this.$store.commit('setState', '')
                            })
                    }
                    break;
            }
        },
        validateForm() {
            let action = this.modalOptions.action
            let message = ""
            if(!this.isEdited) message = "Fields can't be empty"
            switch(this.modalOptions.target) {
                case "Group":
                    const regex = /^(?:https?:\/\/)?(?:www\.)?facebook\.com\/groups\/([\w\-]+)/g;
                    const URL = regex.exec(this.modalData.URL)
                    if(!this.isEdited) message = action === 'insert' ? 'Invalid Group name.' : 'Please edit before submit'
                    if(!message && action === 'insert') {
                        if(!!URL) this.modalData.URL = URL[0];
                        else message = config.errors.INVALID_URL;
                    }
                    break;

                case "Field":
                    if(!this.isEdited) message = action === 'insert' ? "Field name can't be empty." : 'Please edit before submit'
                    else if(isFieldNameInvalid(this.modalData.name)) message = config.errors.RESTRICTED_FIELD_NAME
                    break;
            }
            if(message !== "") {
                this.$store.commit('setNotification', {
                    type: 'error',
                    options: {
                        message: message
                    }
                })
            } else this.modalAction()
        }
    },
    mounted: function() {
        if(!["delete", "edit", "insert"].includes(this.modalOptions.action)) this.closeModal()

        // close modal on ESC
        document.addEventListener('keyup', (key) => {
            if(key.keyCode === 27) {
                this.closeModal()
            }
        });
    }
}
</script>
