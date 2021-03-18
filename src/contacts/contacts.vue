<template>
    <section :class="$style['section']">
        <div :class="$style['columns']">
            <div :class="$style['column']">
                <button :class="[$style['button'], $style['is-link'], $style['is-small']]" @click="redirectToOptionsPage">Go to settings</button>
            </div>
            <div :class="$style['column']">
                <div :class="$style['control']">
                    <div :class="$style['select']">
                        <label>
                            <select v-model="activeGroup">
                                <option value="all">All</option>
                                <option v-for="group in FBGroups" :value="group" style="text-transform: capitalize">{{ group }}</option>
                            </select>
                        </label>
                    </div>
                </div>
            </div>
        </div>
        <div :class="$style['table-container']">
                <table :class="[$style['table'], $style['is-fullwidth'], $style['is-responsive'], $style['is-striped']]">
                    <thead>
                    <tr>
                        <th>FB Group</th>
                        <th>Full Name</th>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>UserName (beta)</th>
                        <th>Question 1</th>
                        <th>Question 2</th>
                        <th>Question 3</th>
                    </tr>
                    </thead>
                    <tbody>
                    <tr v-for="contact in filteredContacts">
                        <td>{{ contact.FBGroupName }}</td>
                        <td>{{ contact.applicantName }}</td>
                        <td>{{ contact.username }}</td>
                        <td>{{ contact.firstName }}</td>
                        <td>{{ contact.lastName }}</td>
                        <td v-for="data in contact.applicantAnswers">{{ data.answer }}</td>
                    </tr>
                    </tbody>
                </table>
            </div>
    </section>
</template>

<script>
import firebase from '@services/firebase';

export default {
    data() {
        return {
            activeGroup: "all",
            contacts: []
        }
    },
    computed: {
        FBGroups: function() {
            return this.contacts.map(each => each.FBGroupName).filter((value, index, self) =>{
                return self.indexOf(value) === index;
            })
        },
        filteredContacts: function() {
            if(this.FBGroups.includes(this.activeGroup)) {
                return this.contacts.filter(each => each.FBGroupName === this.activeGroup)
            } else return this.contacts
        }
    },
    methods: {
        loadLocalChromeData() {
            this.isLoading = true
            chrome.storage.local.get(["HelloWarePendingContacts"], data => {
                if(!!data.HelloWarePendingContacts) {
                    this.contacts = data.HelloWarePendingContacts
                    this.isLoading = false
                    console.log(data.HelloWarePendingContacts)
                }
            })
        },
        redirectToOptionsPage() {
            window.location.href= chrome.runtime.getURL('options.html');
        }
    },
    mounted() {
        this.loadLocalChromeData()
    }
}
</script>

<style lang="scss" module>
@import "~bulma";
@import "~bulma-fluent";
</style>
