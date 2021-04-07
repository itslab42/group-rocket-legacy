<template>
    <div class="modal is-active">
        <div class="modal-background"></div>
        <div class="modal-content box" v-if="modalOptions.action === 'insert'">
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
                                    <input class="input" v-model="modalData.name">
                                </div>
                            </label>
                        </div>
                    </div>
                    <div class="column" v-if="modalOptions.target === 'Group'">
                        <div class="field">
                            <label class="label">
                                <span>Link</span>
                                <div class="control">
                                    <input class="input" v-model="modalData.URL">
                                </div>
                            </label>
                        </div>
                    </div>
                </div>
                <div class="columns">
                    <div class="column has-text-right">
                        <button :class="['button', 'is-link', 'is-small', {'is-loading': isLoading}]" @click="validateForm()">Save</button>
                        <button class="button is-white is-small" @click="closeModal">Cancel</button>
                    </div>
                </div>
            </div>
        </div>
        <div class="modal-content box" v-if="false">
            <div :class="$style['container']">
                <div :class="$style['columns']">
                    <div :class="[$style['column'], $style['has-text-centered']]">Edit {{ modal.target }}</div>
                </div>
                <div :class="$style['columns']">
                    <div :class="$style['column']">
                        <div :class="$style['field']">
                            <label :class="$style['label']">
                                <span>Name</span>
                                <div :class="$style['control']">
                                    <input :class="$style['input']" type="text" v-model="modal.options.name">
                                </div>
                            </label>
                        </div>
                    </div>
                    <div :class="$style['column']" v-if="modal.target === 'Group'">
                        <div :class="$style['field']">
                            <label :class="$style['label']">
                                <span>Link</span>
                                <div :class="$style['control']">
                                    <input :class="$style['input']" type="url" v-model="modal.options.URL">
                                </div>
                            </label>
                        </div>
                    </div>
                </div>
                <div class="columns">
                    <div class="column has-text-right">
                        <button :class="[$style['button'], $style['is-link'], $style['is-small'], {[$style['is-loading']]: modal.isLoading}]" @click="action(modal)">Save</button>
                        <button :class="[$style['button'], $style['is-white'], $style['is-small']]" @click="closeModal">Cancel</button>
                    </div>
                </div>
            </div>
        </div>
        <div class="modal-content box" v-if="false">
            <div :class="$style['columns']">
                <div :class="[$style['column'], $style['is-two-thirds']]">Are you sure you wanna delete that?</div>
                <div :class="[$style['column'], $style['has-text-right']]">
                    <button :class="[$style['button'], $style['is-link'], $style['is-small'], {[$style['is-loading']]: modal.isLoading}]" @click="action(modal)">Yeah</button>
                    <button :class="[$style['button'], $style['is-white'], $style['is-small']]" @click="closeModal">Cancel</button>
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
        ...mapGetters(['apiKey', 'isLoading']),
        ...mapState(['databaseRef'])
    },
    methods: {
        ...mapActions({
            closeModal: 'modal/closeModal',
            getDataFromHL: 'getDataFromHighLevel',
            fetchHLAPI: 'fetchHighLevelAPI'
        }),
        modalAction() {
            switch (this.modalOptions.action) {
                case 'insert':
                    if(this.modalOptions.target === 'Field') {
                        this.$store.commit('setState', 'loading')
                        let formData = JSON.stringify({name: `${this.modalData.name}`, dataType: "TEXT"});

                        this.fetchHLAPI({
                            type: 'post',
                            url: 'https://rest.gohighlevel.com/v1/custom-fields/',
                            headers: {
                                'Content-Type': 'application/json',
                                'Authorization': `Bearer ${this.apiKey}`
                            },
                            data: formData
                        }).then(async () => {
                            await this.getDataFromHL()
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
                                        {name: "", _id: ""},
                                        {name: "", _id: ""},
                                        {name: "", _id: ""}
                                    ]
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
                    break;

                case 'delete':
                    break;
            }
        },
        validateForm() {
            if((this.modalOptions.action === "insert" || this.modalOptions.action === "edit")) {
                let message = ""
                switch(this.modalOptions.target) {
                    case "Group":
                        const regex = /^(?:https?:\/\/)?(?:www\.)?facebook\.com\/groups\/([\w\-]+)/g;
                        const URL = regex.exec(this.modalData.URL)

                        if(!!URL) this.modalData.URL = URL[0];
                        else message = config.errors.INVALID_URL;
                        break;

                    case "Field":
                        if(isFieldNameInvalid(this.modalData.name)) message = config.errors.RESTRICTED_FIELD_NAME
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
            } else this.modalAction()
        },
        modalaction(data) {
            if(!data.action && !data.options.id) return;
            switch (data.action) {
                case "insert":
                    if(data.target === "Field") {
                        this.modal.isLoading = true
                        let formData = JSON.stringify({name: `${data.options.name}`, dataType: "TEXT"});

                        this.fetchHighLevelAPI('post', 'https://rest.gohighlevel.com/v1/custom-fields/', {
                            'Content-Type': 'application/json',
                            'Authorization': `Bearer ${this.user.apiKey}`
                        }, formData).then(async () => {
                            await this.fetchHighLevelAPI('get', 'https://rest.gohighlevel.com/v1/custom-fields/', {
                                Authorization: `Bearer ${this.user.apiKey}`
                            }).then(response => {
                                this.user.fields = (response && !this.isEmpty(response)) ? response.customFields : [];
                            }).catch(() => {
                                this.$root.$emit("notify", "error", {
                                    title: "Error",
                                    message: config.errors.UNKNOWN_ERROR
                                })
                            }).finally(() => this.modal.isLoading = this.modal.isActive = false)
                        })
                    }
                    else if (data.target === "Group") {
                        this.modal.isLoading = true
                        data.options.id = new Date().getTime();
                        this.user.databaseRef.child('groups').child(`${data.options.id}`)
                            .set({
                                id: data.options.id,
                                name: data.options.name,
                                URL: data.options.URL,
                                settings: {
                                    googleSheetURL: "",
                                    sendDataTo: "crm",
                                    groupTag: this.createAcronym(data.options.name),
                                    groupRules: false,
                                    questions: [
                                        {name: "", _id: ""},
                                        {name: "", _id: ""},
                                        {name: "", _id: ""}
                                    ]
                                }
                            })
                            .then(() => this.updateGroups())
                            .catch(() => {
                                this.$root.$emit("notify", "error", {
                                    title: "Error",
                                    message: config.errors.UNKNOWN_ERROR
                                })
                            }).finally(() => this.modal.isLoading = this.modal.isActive = false)
                    }
                    break;
                case "edit":
                    if(data.target === "Field") {
                        this.modal.isLoading = true
                        let formData = JSON.stringify({name: `${data.options.name}`, dataType: "TEXT"});

                        this.fetchHighLevelAPI('put', `https://rest.gohighlevel.com/v1/custom-fields/${data.options.id}`, {
                            'Content-Type': 'application/json',
                            'Authorization': `Bearer ${this.user.apiKey}`
                        }, formData).then(() => {
                            this.fetchHighLevelAPI('get', 'https://rest.gohighlevel.com/v1/custom-fields/', {
                                Authorization: `Bearer ${this.user.apiKey}`
                            }).then(response => {
                                this.user.fields = (response && !this.isEmpty(response)) ? response.customFields : [];
                            }).then(() => this.modal.isLoading = this.modal.isActive = false)
                        })
                    } else if(data.target === "Group") {
                        this.modal.isLoading = true
                        this.user.databaseRef.child('groups').child(`${data.options.id}`)
                            .update({
                                name: data.options.name,
                                URL: data.options.URL
                            })
                            .then(() => this.updateGroups())
                            .catch(() => {
                                this.$root.$emit("notify", "error", {
                                    title: "Error",
                                    message: config.errors.UNKNOWN_ERROR
                                })
                            }).finally(() => this.modal.isLoading = this.modal.isActive = false)
                    }
                    break;
                case "delete":
                    if(data.target === "Field") {
                        this.modal.isLoading = true
                        this.fetchHighLevelAPI('delete', `https://rest.gohighlevel.com/v1/custom-fields/${data.options.id}`, {
                            Authorization: `Bearer ${this.user.apiKey}`
                        }).then(() => {
                            this.fetchHighLevelAPI('get', 'https://rest.gohighlevel.com/v1/custom-fields/', {
                                Authorization: `Bearer ${this.user.apiKey}`
                            }).then(response => {
                                this.user.fields = (response && !this.isEmpty(response)) ? response.customFields : [];
                            }).then(() => this.modal.isLoading = this.modal.isActive = false)
                        });
                    } else if(data.target === "Group") {
                        this.modal.isLoading = true
                        this.user.databaseRef.child('groups').child(`${data.options.id}`)
                            .remove()
                            .then(() => this.updateGroups())
                            .finally(() => this.modal.isLoading = this.modal.isActive = false)
                    }
                    break;
            }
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
