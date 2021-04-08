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
                                    <input class="input" type="url" name="URL" :value="modalOptions.data.URL" @input="updateModalData">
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
                    <button :class="['button', 'is-link', 'is-small', {'is-loading': isLoading}]" @click="validateForm">Yeah</button>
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
        ...mapGetters(['apiKey', 'isLoading']),
        ...mapState(['databaseRef'])
    },
    methods: {
        ...mapActions({
            closeModal: 'modal/closeModal',
            getDataFromHighLevel: 'getDataFromHighLevel',
            fetchHighLevelAPI: 'fetchHighLevelAPI',
            groupExists: 'checkIfGroupExists'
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
                        if(this.modalOptions.target === "Field") {
                        console.log(this.modalData)
                        // this.$store.commit('setState', 'loading')
                        // let formData = JSON.stringify({name: `${this.modalOptions.data.name}`, dataType: "TEXT"});
                        //
                        // this.fetchHighLevelAPI('put', `https://rest.gohighlevel.com/v1/custom-fields/${this.modalOptions.data.id}`, {
                        //     'Content-Type': 'application/json',
                        //     'Authorization': `Bearer ${this.user.apiKey}`
                        // }, formData).then(() => {
                        //     this.fetchHighLevelAPI('get', 'https://rest.gohighlevel.com/v1/custom-fields/', {
                        //         Authorization: `Bearer ${this.user.apiKey}`
                        //     }).then(response => {
                        //         this.user.fields = (response && !this.isEmpty(response)) ? response.customFields : [];
                        //     }).then(() => this.modal.isLoading = this.modal.isActive = false)
                        // })
                    }
                    else if(data.target === "Group") {
                        this.$store.commit('setState', 'loading')
                        this.databaseRef.child('groups').child(`${data.options.id}`)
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
            if((this.modalOptions.action === "insert" || this.modalOptions.action === "edit")) {
                let message = ""
                switch(this.modalOptions.target) {
                    case "Group":
                        const regex = /^(?:https?:\/\/)?(?:www\.)?facebook\.com\/groups\/([\w\-]+)/g;
                        const URL = regex.exec(this.modalData.URL)

                        if(!this.modalData.name) message = 'Invalid Group Name'
                        else if(!!URL) this.modalData.URL = URL[0];
                        else if(this.groupExists(this.modalData)) message = config.errors.GROUP_EXISTS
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
