<template>
    <section :class="$style['section']">
        <div :class="$style['content']" v-if="!!user.isLoggedIn">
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
                <div :class="$style['column']">
                    <div :class="$style['control']">
                        <div :class="$style['select']">
                            <label>
                                <select v-model="activeContacts">
                                    <option value="pending">Pending</option>
                                    <option value="completed">Completed</option>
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
        </div>
        <div :class="$style['hg-container']" v-else>
            <div :class="$style['loader-wrapper']">
                <div :class="{[$style['loader']]: user.isLoading}"></div>
                <div :class="$style['mt-4']">{{ user.currentAction }}</div>
            </div>
        </div>
    </section>
</template>

<script>
import firebase from '@services/firebase';
import config from '@config';

export default {
    data() {
        return {
            activeContacts: "pending",
            activeGroup: "all",
            pendingContacts: [],
            completedContacts: [],
            user: {
                databaseRef: null,
                isLoading: true,
                isLoggedIn: false,
                currentAction: "Logging you in..."
            }
        }
    },
    computed: {
        FBGroups: function() {
            return this.pendingContacts.map(each => each.FBGroupName).filter((value, index, self) =>{
                return self.indexOf(value) === index;
            })
        },
        filteredContacts: function() {
            if(this.FBGroups.includes(this.activeGroup)) {
                if(this.activeContacts === "pending") return this.pendingContacts.filter(each => each.FBGroupName === this.activeGroup)
                if(this.activeContacts === "completed") return this.completedContacts.filter(each => each.FBGroupName === this.activeGroup)
            } else {
                if(this.activeContacts === "pending") return this.pendingContacts
                if(this.activeContacts === "completed") return this.completedContacts
            }
        }
    },
    methods: {
        loadPendingContacts() {
            chrome.storage.local.get(["HelloWarePendingContacts"], data => {
                if(!!data.HelloWarePendingContacts) this.pendingContacts = data.HelloWarePendingContacts
            })
        },
        redirectToOptionsPage() {
            window.location.href= chrome.runtime.getURL('options.html');
        }
    },
    mounted() {
        firebase.auth().onAuthStateChanged(user => {
            if(!!user) {
                this.user.databaseRef = firebase.database().ref('users').child(user.uid);
                this.user.isLoggedIn = !!user

                this.loadPendingContacts()
                this.user.currentAction = config.messages.FETCHING_DATA
                this.user.databaseRef.get().then(snapshot => {
                    if (snapshot.exists()) {
                        let data = snapshot.val();
                        this.completedContacts = data.contacts ? data.contacts : []
                    }
                }).catch((error) => {
                    this.notify("error", {
                        title: "Error",
                        message: config.errors.DATA_FETCH_ERROR
                    })
                    if(config.isDebugMode) console.error(error);
                }).finally(() => this.user.isLoading = false)
            } else {
                this.user.currentAction = config.messages.LOGIN_REQUIRED
                this.user.databaseRef = null
                this.user.isLoggedIn = this.user.isLoading = false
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
