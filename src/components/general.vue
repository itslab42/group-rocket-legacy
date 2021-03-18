<template>
    <div :class="$style['px-4']">
        <div :class="[]">
            <div :class="$style['py-4']">
                <div :class="$style['has-text-centered']">
                    <div :class="$style['subtitle']">Settings</div>
                </div>
            </div>
            <div :class="$style['py-4']" v-if="!!user.fields">
                <div :class="[]">
                    <div :class="$style['mb-5']">
                        <div :class="$style['card']">
                            <header :class="$style['card-header']">
                                <div :class="[$style['card-header-title'], $style['HG-card-title']]">Custom Fields</div>
                                <div :class="$style['card-header-icon']">
                                    <span @click="openModal('insert', 'Field')" :class="[$style['button'], $style['modal-button'], $style['is-link'], $style['is-small']]">Add Field</span>
                                </div>
                            </header>
                            <div :class="$style['card-content']">
                                <table :class="$style['table']">
                                    <tbody v-if="!!user.fields.length">
                                    <tr v-for="field in user.fields">
                                        <td>{{ field.name }}</td>
                                        <td :class="$style['has-text-right']">
                                                <span @click="openModal('edit','Field', field)" :class="[$style['icon'], $style['HGicon']]">
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
                                                </span>
                                            <span @click="openModal('delete', 'Field', field)" :class="[$style['icon'], $style['HGicon']]">
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                                                </span>
                                        </td>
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
                <div :class="[]">
                    <div :class="$style['card']">
                        <header :class="$style['card-header']">
                            <div :class="[$style['card-header-title'], $style['HG-card-title']]">Your Groups</div>
                            <div :class="$style['card-header-icon']">
                                <span @click="openModal('insert', 'Group')" :class="[$style['button'], $style['modal-button'], $style['is-link'], $style['is-small']]">Add Group</span>
                            </div>
                        </header>
                        <div :class="$style['card-content']">
                            <table :class="$style['table']">
                                <tbody v-if="!!user.groups">
                                <tr v-for="group in user.groups">
                                    <td>{{ group.name }}</td>
                                    <td :class="$style['has-text-right']">
                                        <span @click="openModal('edit', 'Group', group)" :class="[$style['icon'], $style['HGicon']]">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-edit-3"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
                                        </span>
                                        <span @click="openModal('delete', 'Group', group)" :class="[$style['icon'], $style['HGicon']]">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-trash-2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                                        </span>
                                    </td>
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
        <modal :modal.sync="modal" @action="modalAction" v-if="modal.isActive"></modal>
    </div>
</template>

<script>
import axios from 'axios';
import modal from './_modal';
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
            modal: {
                isActive: false,
                target: null,
                action: null,
                isLoading: false,
                options: {
                    id: null,
                    name: null,
                    URL: null
                }
            },
            modalDefaults: {
                options: {
                    id: null,
                    name: null,
                    URL: null
                }
            }
        }
    },
    components: {modal},
    methods: {
        isEmpty: function(object) {
            return Reflect.ownKeys(object).length === 0 && object.constructor === Object;
        },
        openModal(action, target = 'self', options = {}) {
            if(["delete", "edit", "insert"].includes(action)) {
                this.modal.action = action
                this.modal.target = target
                if(action !== "insert") {
                    Object.keys(this.modal.options).forEach(each => this.modal.options[each] = options[each])
                } else Object.keys(this.modal.options).forEach(each => this.modal.options[each] = this.modalDefaults.options[each])
                this.modal.isActive = true
            }
            if(config.isDebugMode) console.log(this.modal)
        },
        createAcronym(string) {
            return string.substring(0, 20);
        },
        modalAction(data) {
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
                    } else if (data.target === "Group") {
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
        },
        fetchHighLevelAPI(type, url, headers, data) {
            return axios({
                method: type,
                url: url,
                headers: headers,
                data: data
            }).then(res => {
                return (!!res) ? res.data : null
            }).catch(error => {
                if(config.isDebugMode) console.log(error)
                if(error.response) {
                    let msg = "";
                    if(error.response.data.msg) {
                        if(error.response.data.msg === config.errors.highLevel.INVALID_API_KEY) {
                            msg = config.errors.INVALID_API_KEY
                        } else {
                            msg = config.errors.DATA_FETCH_ERROR
                        }
                    }
                    this.$root.$emit("notify", "error", {
                        title: "Error",
                        message: msg
                    })
                } else {
                    this.$root.$emit("notify", "error", {
                        title: "Error",
                        message: config.errors.DATA_FETCH_ERROR
                    })
                }
            })
        },
        updateGroups() {
            this.user.databaseRef.get().then(snapshot => {
                if (snapshot.exists()) {
                    let data = snapshot.val();
                    this.user.groups = data.groups ? Object.values(data.groups) : null
                }
            })
        },
        // updateCustomFields() {
        //     this.fetchHighLevelAPI('get', 'https://rest.gohighlevel.com/v1/custom-fields/', {
        //         Authorization: `Bearer ${this.user.apiKey}`
        //     }).then(response => {
        //         if(response && !this.isEmpty(response)) {
        //             this.user.fields = response.customFields
        //         } else {
        //             this.user.fields = []
        //         }
        //         if(config.isDebugMode) console.log(this.user.fields)
        //     })
        // }
    },
    mounted: function () {
        if(!this.user.apiKey) {
            this.$root.$emit("notify", "error", {
                title: "Error",
                message: config.errors.NO_API_KEY_FOUND
            })
        }
    }
}
</script>

<style lang="scss" module>
@import "~bulma";
@import "~bulma-fluent";
@import "../options/styles/styles";
</style>
