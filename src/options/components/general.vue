<template>
    <div class="p-4">
        <div class="py-4 has-text-centered">
            <div class="subtitle">Settings</div>
        </div>
        <div class="py-4" v-if="!!userFields">
            <div class="card mb-5">
                <header class="card-header">
                    <div class="card-header-title HG-card-title">Custom Fields</div>
                    <div class="card-header-icon">
                        <span @click="openModal('insert', 'Field')" class="button modal-button is-link is-small">Add Field</span>
                    </div>
                </header>
                <div class="card-content">
                    <table class="table">
                        <tbody v-if="!!userFields.length">
                        <tr v-for="field in userFields">
                            <td>{{ field.name }} <span style="color: red; font-size: 0.825rem" v-if="field.name === 'FB Group Name'">(Warning: don't delete)</span></td>
                            <td class="has-text-right">
                                <button class="button" @click="openModal('edit','Field', field)" :disabled="field.name === 'FB Group Name'">
                                    <span class="icon is-small">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
                                    </span>
                                    <span>Edit</span>
                                </button>
                                <button class="button ml-1" @click="openModal('delete', 'Field', field.id)" :disabled="field.name === 'FB Group Name'">
                                    <span class="icon is-small">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                                    </span>
                                    <span>Delete</span>
                                </button>
                            </td>
                        </tr>
                        </tbody>
                        <tbody v-else>
                        <tr>No Records Found!</tr>
                        </tbody>
                    </table>
                </div>
            </div>
            <div class="card">
                <header class="card-header">
                    <div class="card-header-title HG-card-title">Your Groups</div>
                    <div class="card-header-icon">
                        <span @click="openModal('insert', 'Group')" class="button modal-button is-link is-small">Add Group</span>
                    </div>
                </header>
                <div class="card-content">
                    <table class="table">
                        <tbody v-if="!!userGroups">
                            <tr v-for="group in userGroups">
                                <td>{{ group.name }}</td>
                                <td class="has-text-right">
                                    <button class="button" @click="openModal('edit', 'Group', group)">
                                        <span class="icon is-small">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-edit-3"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
                                        </span>
                                        <span>Edit</span>
                                    </button>
                                    <button class="button" @click="openModal('delete', 'Group', group.id)">
                                        <span class="icon is-small">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-trash-2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                                        </span>
                                        <span>Delete</span>
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                        <tbody v-else>
                        <tr>No Groups Found!</tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
        <modal v-if="isModalActive"></modal>
    </div>
</template>

<script>
import { mapState, mapGetters } from 'vuex';
import modal from './_modal'

export default {
    data: function () {
        return {
        }
    },
    computed: {
        ...mapState(['userFields']),
        isModalActive: function () {
            return this.$store.state.modal.isActive
        },
        userGroups: function () {
            return this.$store.getters.userGroups
        }
    },
    components: {modal},
    methods: {
        openModal(type, target, data) {
            this.$store.dispatch('modal/openModal')
            this.$store.commit('modal/updateOptions', {
                action: type,
                target: target,
                data: data ? data : null
            })
        }
    },
    mounted() {
        console.log(this.userFields)
        console.log(this.isModalActive)
        console.log(this.userGroups)
    }
}
</script>
