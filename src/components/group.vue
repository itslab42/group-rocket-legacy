<template>
    <div :class="$style['px-4']">
        <!-- Title -->
        <div :class="$style['py-4']">
            <div :class="[$style['columns'], $style['has-text-centered']]">
                <div :class="$style['column']">
                    <div :class="$style['subtitle']">{{ group.name }}</div>
                </div>
            </div>
        </div>
        <!-- settings -->
        <div :class="$style['py-4']">
            <div :class="$style['columns']">
                <div :class="$style['column']">
                    <div :class="$style['field']">
                        <label :class="$style['label']">
                            <span>FB Group Name</span>
                            <div :class="$style['control']">
                                <input :class="$style['input']" v-model="group.name" readonly>
                            </div>
                        </label>
                    </div>
                </div>
                <div :class="$style['column']">
                    <div :class="$style['field']">
                        <label :class="$style['label']">
                            <span>FB Group URL</span>
                            <div :class="$style['control']">
                                <input :class="$style['input']" v-model="group.URL">
                            </div>
                        </label>
                    </div>
                </div>
            </div>
            <div :class="$style['columns']">
                <div :class="$style['column']">
                    <div :class="$style['field']">
                        <label :class="$style['label']">
                            Group Tag <span :class="$style['has-text-danger-dark']">*</span>
                            <div :class="$style['control']">
                                <input :class="$style['input']" type="text" v-model="group.settings.groupTag">
                            </div>
                        </label>
                    </div>
                </div>
                <div v-if="false" :class="$style['column']">
                    <div :class="$style['field']">
                        <label :class="$style['label']">
                            Email Required? <span :class="$style['has-text-danger-dark']">*</span>
                            <div :class="$style['control']">
                                <div :class="$style['select']" style="width: 100%">
                                    <select>
                                        <option value="">Select a Option</option>
                                        <option value="true">Yes</option>
                                        <option value="false">No</option>
                                    </select>
                                </div>
                            </div>
                        </label>
                    </div>
                </div>
            </div>
            <div v-if="false" :class="$style['columns']">
                <div :class="$style['column']">
                    <div :class="$style['field']">
                        <label :class="$style['label']">
                            Google Sheet <b>ID</b> <span :class="$style['has-text-danger-dark']">*</span>
                            <div :class="$style['control']">
                                <input :class="$style['input']" type="text" v-model="group.settings.googleSheetURL">
                            </div>
                        </label>
                    </div>
                </div>
                <div :class="$style['column']">
                    <div :class="$style['field']">
                        <label :class="$style['label']">
                            Send Data to CRM/Google Sheets/Both? <span :class="$style['has-text-danger-dark']">*</span>
                            <div :class="$style['control']">
                                <div :class="$style['select']" style="width: 100%">
                                    <select v-model="group.settings.sendDataTo">
                                        <option value="">Select a Option</option>
                                        <option value="crm">CRM</option>
                                        <option value="google">Google Sheets</option>
                                        <option value="both">Both</option>
                                    </select>
                                </div>
                            </div>
                        </label>
                    </div>
                </div>
            </div>
        </div>
        <!-- Captured Info -->
        <div :class="$style['py-4']">
            <div :class="$style['columns']">
                <div :class="[$style['column'], $style['has-text-centered']]">Captured Information</div>
            </div>
            <ul>
                <li>FB Group Name</li>
                <li>First Name</li>
                <li>Last Name</li>
            </ul>
        </div>
        <!-- questions -->
        <div :class="$style['py-2']">
            <div :class="$style['card']">
                <header :class="$style['card-header']">
                    <div :class="[$style['card-header-title'], $style['HG-card-title']]">Your Questions</div>
                    <div :class="[$style['card-header-icon']]">
                        <span :class="[$style['button'], $style['modal-button'], $style['is-link'], $style['is-small']]" @click="addFBQuestion">Add question</span>
                    </div>
                </header>
                <div :class="$style['card-content']">
                    <table :class="$style['table']">
                        <tbody>
                        <tr v-for="(question, index) in totalQuestions">
                            <td>Question {{ question }}</td>
                            <td :class="$style['has-text-right']">
                                <div :class="$style['control']" style="display: inline-flex">
                                    <div :class="$style['select']">
                                        <label>
                                            <select v-model="group.settings.questions[index].name">
                                                <option value="">select a field</option>
                                                <option v-for="field in totalFields" :value="field.name">{{ field.name }}</option>
                                            </select>
                                        </label>
                                    </div>
                                </div>
                                <span :class="[$style['icon'], $style['HGicon']]" style="vertical-align: top" @click="deleteFBQuestion">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-trash-2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                                </span>
                            </td>
                        </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
        <div :class="$style['py-2']">
            <div :class="$style['columns']">
                <div :class="$style['column']">
                    <a :href="`${group.URL}/member-requests`" target="_blank" :class="[$style['button'], $style['is-link'], $style['is-small']]" style="margin-left: auto">Visit FB Group</a>
                </div>
                <div :class="[$style['column'], $style['has-text-right']]">
                    <button type="submit" :class="[$style['button'], $style['is-link'], $style['is-small'], {[$style['is-loading']]: isLoading}]" @click="validateForm">Save</button>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    props: {
        group: {
            type: Object,
            required: true
        },
        fields: {
            type: Array,
            required: true
        },
        database: {
            type: Object,
            required: true
        }
    },
    data: function () {
        return {
            isLoading: false,
            totalQuestions: 3,
            defaultFields: [
                {name: "email"},
                {name: "phone"},
                {name: "address1"},
                {name: "postalCode"},
                {name: "website"},
                {name: "source"}
            ],
            QAFields: this.group.settings.questions.map(each => each.name)
        }
    },
    computed: {
        totalFields: function () {
            return [...new Set(this.defaultFields.concat(this.fields))]
        }
    },
    methods: {
        addFBQuestion: function () {
            if (this.totalQuestions < 3) {
                this.totalQuestions++
            } else {
                this.$root.$emit('notify', 'error', {
                    title: 'Error',
                    message: 'Facebook allow a maximum of three questions'
                })
            }
        },
        deleteFBQuestion: function () {
            if (this.totalQuestions > 0) {
                this.totalQuestions--
            }
        },
        validateForm: function () {
            console.log(this.QAFields)
            if(this.QAFields.includes("email") || this.QAFields.includes("phone")) {
                this.isLoading = true
                this.group.settings.questions.forEach(each => {
                    if(!["firstName", "lastName", "name", "email", "phone", "address1", "city", "state", "postalCode", "website", "tags", "source", "gender"].includes(each.name) && each.name !== "") {
                        let fieldElem = this.fields.filter(e => e.name === each.name);
                        console.log(fieldElem)
                        each._id = fieldElem[0].id ? fieldElem[0].id : ""
                    } else each._id = ""
                })
                this.database.child('groups').child(this.group.id).set(this.group)
                    .then(() => this.isLoading = false)
                    .then(() => this.$root.$emit('notify', "success", {
                        title: "Success",
                        message: "Group settings have been updated successfully."
                    }))
            } else {
                this.$root.$emit("notify", "error", {
                    title: "Error",
                    message: "Either Email or Phone to create contacts in CRM."
                })
            }
        }
    }
}
</script>

<style lang="scss" module>
@import "~bulma";
@import "~bulma-fluent";
</style>
