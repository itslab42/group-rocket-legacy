<template>
    <div class="px-4">
        <div class="columns has-text-centered py-4">
            <div class="column">
                <div class="subtitle">{{ !!group ? group.name : 'Group Not Found' }}</div>
            </div>
        </div>
        <div class="py-4" v-if="!!activeGroup">
            <form @submit.prevent="validateForm">
                <div class="columns pb-2">
                    <div class="column">
                        <div class="field">
                            <label class="label">
                                FB Group Name <span class="has-text-danger-dark">*</span>
                                <div class="control">
                                    <input class="input" :value="activeGroup.name">
                                </div>
                            </label>
                        </div>
                    </div>
                    <div class="column">
                        <div class="field">
                            <label class="label">
                                FB Group URL <span class="has-text-danger-dark">*</span>
                                <div class="control">
                                    <input class="input" v-model="activeGroup.URL" disabled>
                                </div>
                            </label>
                        </div>
                    </div>
                </div>
                <div class="columns">
                    <div class="column">
                        <div class="field">
                            <label class="label">
                                Group Tag <span class="has-text-danger-dark">*</span>
                                <div class="control">
                                    <input class="input" type="text" v-model="activeGroup.settings.groupTag">
                                </div>
                            </label>
                        </div>
                    </div>
                    <div class="column">
                        <div class="field">
                            <label class="label">
                                Rules Acceptance Required? <span class="has-text-danger-dark">*</span>
                                <div class="control">
                                    <div class="select" style="width: 100%">
                                        <select v-model="activeGroup.settings.ruleAcceptanceRequired">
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
                <!--            <div v-if="false" :class="$style['columns']">-->
                <!--                <div :class="$style['column']">-->
                <!--                    <div :class="$style['field']">-->
                <!--                        <label :class="$style['label']">-->
                <!--                            Google Sheet <b>ID</b> <span :class="$style['has-text-danger-dark']">*</span>-->
                <!--                            <div :class="$style['control']">-->
                <!--                                <input :class="$style['input']" type="text" v-model="group.settings.googleSheetURL">-->
                <!--                            </div>-->
                <!--                        </label>-->
                <!--                    </div>-->
                <!--                </div>-->
                <!--                <div :class="$style['column']">-->
                <!--                    <div :class="$style['field']">-->
                <!--                        <label :class="$style['label']">-->
                <!--                            Send Data to CRM/Google Sheets/Both? <span :class="$style['has-text-danger-dark']">*</span>-->
                <!--                            <div :class="$style['control']">-->
                <!--                                <div :class="$style['select']" style="width: 100%">-->
                <!--                                    <select v-model="group.settings.sendDataTo">-->
                <!--                                        <option value="">Select a Option</option>-->
                <!--                                        <option value="crm">CRM</option>-->
                <!--                                        <option value="google">Google Sheets</option>-->
                <!--                                        <option value="both">Both</option>-->
                <!--                                    </select>-->
                <!--                                </div>-->
                <!--                            </div>-->
                <!--                        </label>-->
                <!--                    </div>-->
                <!--                </div>-->
                <!--            </div>-->
                <!--        </div>-->
                <!-- Captured Info -->
                <div class="columns">
                    <div class="column has-text-centered">Captured Information</div>
                </div>
                <ul>
                    <li>FB Group Name</li>
                    <li>First Name</li>
                    <li>Last Name</li>
                    <li>City</li>
                    <li>State</li>
                </ul>
                <!-- questions -->
                <div class="card">
                    <header class="card-header">
                        <div class="card-header-title HG-card-title">Your Questions</div>
                        <div class="card-header-icon">
                            <button type="button" @click="addQuestion" class="button modal-button is-link is-small">Add question</button>
                        </div>
                    </header>
                    <div class="card-content">
                        <table class="table">
                            <tbody>
                            <tr v-for="(question, index) in 3" v-if="group.settings.questions[index].isActive">
                                <td>Question {{ question }}</td>
                                <td class="has-text-right">
                                    <div class="control" style="display: inline-flex">
                                        <div class="select">
                                            <label>
                                                <select v-model="group.settings.questions[index].name">
                                                    <option value="">select a field</option>
                                                    <option v-for="field in totalFields" :value="field.name" :disabled="QAFields.includes(field.name)">{{ field.name }}</option>
                                                </select>
                                            </label>
                                        </div>
                                    </div>
                                    <button type="button" class="button ml-1" @click="deleteQuestion(index)">
                                        <span class="icon is-small" style="vertical-align: top">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-trash-2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                                        </span>
                                        <span>Delete</span>
                                    </button>
                                </td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
                <div class="columns">
                    <div class="column">
                        <a :href="`${group.URL}/member-requests`" target="_blank" class="button is-link is-small" style="margin-left: auto">Visit FB Group</a>
                    </div>
                    <div class="column has-text-right">
                        <button type="submit" :class="['button', 'is-link', 'is-small', {'is-loading': isLoading}]">Save</button>
                    </div>
                </div>
            </form>
        </div>
    </div>
</template>

<script>
import {mapState} from 'vuex';

export default {
    data: function () {
        return {
            isLoading: false,
            activeGroup: null,
            defaultFields: [
                {name: "email"},
                {name: "phone"},
                {name: "address1"},
                {name: "postalCode"},
                {name: "website"},
                {name: "source"}
            ]
        }
    },
    computed: {
        group() {
            return this.$store.getters.groupById(this.$route.params.id)
        },
        ...mapState(['databaseRef', 'userFields']),
        totalFields() {
            return [...new Set(this.defaultFields.concat(this.userFields))]
        },
        QAFields() {
            return this.group.settings.questions.map(each => each.name)
        }
    },
    watch: {
        activeGroup: {
            handler(activeGroup) {
                activeGroup.settings.questions.forEach(each => {
                    if(!["firstName", "lastName", "name", "email", "phone", "address1", "city", "state", "postalCode", "website", "tags", "source", "gender"].includes(each.name) && each.name !== "") {
                        let fieldElem = this.userFields.filter(e => e.name === each.name);
                        each._id = fieldElem[0].id ? fieldElem[0].id : ""
                    } else each._id = ""
                })
            },
            deep: true
        }
    },
    created() {
        this.activeGroup = this.group ? {...this.group} : null
    },
    methods: {
        addQuestion() {
            if(this.activeGroup.settings.questions.filter(each => !!each.isActive).length < 3) {
                for(let each of this.activeGroup.settings.questions) {
                    if(!each.isActive) {
                        each.isActive = true;
                        break;
                    }
                }
            } else {
                this.$store.commit('setNotification', {
                    type: 'error',
                    options: {message: 'Facebook allow a maximum of three questions'}
                })
            }
        },
        deleteQuestion(index) {
            this.activeGroup.settings.questions[index] = {_id: '', isActive: false, name: ''}
            this.activeGroup.settings.questions.move(index, 2)
        },
        validateForm: function () {
            console.log(this.activeGroup)
            if(this.QAFields.includes("email") || this.QAFields.includes("phone")) {
                this.$store.commit('setState', 'loading')
                this.databaseRef.child('groups').child(this.activeGroup.id).set(this.activeGroup)
                    .then(() => this.$store.commit('setState', ''))
                    .then(() => this.$store.commit('setNotification', {
                        type: 'success',
                        options: {
                            message: 'Group settings have been updated successfully.',
                            onClosing : () => window.location.reload()
                        }
                    }))
            } else {
                this.$store.commit('setNotification', {
                    type: 'error',
                    options: {message: 'Either Email or Phone to create contacts in CRM.'}
                })
            }
        }
    },
    mounted() {
        Array.prototype.move = function(from,to){
            this.splice(to,0,this.splice(from,1)[0]);
            return this;
        }
    }
}
</script>
