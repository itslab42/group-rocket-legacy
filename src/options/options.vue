<template>
    <div :class="$style['container']">
        <div :class="[$style['columns'], $style['hg-column']]" v-if="user.isLoggedIn">
            <sidebar :user.sync="user"></sidebar>
            <div :class="[$style['column'], $style['content']]">
                <account :user.sync="user" v-if="user.activeTab === 'Account'"></account>
                <settings :user.sync="user" v-if="user.activeTab === 'General Settings'"></settings>
                <div v-for="group in user.groups">
                    <group :group.sync="group" :fields="user.fields" :database="user.databaseRef" v-if="user.activeTab === group.name"></group>
                </div>
            </div>
        </div>
        <div :class="[$style['hero'], $style['is-large']]" v-else>
            <div :class="$style['loader-container']">
                <div :class="$style['loader-wrapper']">
                    <div :class="{[$style['loader']]: user.isLoading}"></div>
                    <div :class="$style['mt-4']">{{ user.currentAction }}</div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import axios from 'axios';
import notification from "izitoast";
import Firebase from '@services/firebase';
import config from '@config';
import sidebar from '../components/sidebar.vue';
import account from '../components/account.vue';
import settings from '../components/general.vue'
import group from '../components/group.vue'

export default {
    data: function () {
        return {
            user: {
                uid: null,
                displayName: null,
                email: null,
                photoURL: null,
                apiKey: null,
                groups: null,
                fields: null,
                databaseRef: null,
                isLoggedIn: false,
                // activeTab: "HelloWare Test Dummies Group",
                activeTab: "Account",
                isLoading: true,
                currentAction: "Logging you in...",
                nextMessage: null
            },
            defaults: {...config.userDefaults, isLoading: false}
        }
    },
    components: {sidebar, account, settings, group},
    methods: {
        isEmpty: function(object) {
            return Reflect.ownKeys(object).length === 0 && object.constructor === Object;
        },
        notify: function (type, options) {
            if(!["info", "success", "warning", "error", "show"].includes(type)) return;
            notification[type]({
                title: options.title,
                message: options.message,
                closeOnEscape: true,
                closeOnClick: true,
                position: "topRight",
                displayMode: 2
            });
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
                        console.log(error.response.data.msg)
                        if(error.response.data.msg === config.config.errors.highLevel.INVALID_API_KEY) {
                            msg = config.errors.INVALID_API_KEY
                        } else msg = config.errors.DATA_FETCH_ERROR
                    }
                    this.user.currentAction = msg
                } else this.user.currentAction = config.errors.DATA_FETCH_ERROR
            })
        },
    },
    mounted: function() {
        Firebase.auth().onAuthStateChanged(user => {
            if(!!user) {
                Object.keys(this.user).forEach(each => {
                    if(!!user[each]) this.user[each] = user[each]
                })
                this.user.databaseRef = Firebase.database().ref('users').child(this.user.uid)

                // Fetching firebaseData
                this.user.currentAction = config.messages.FETCHING_DATA;
                this.user.databaseRef.get().then(snapshot => {
                    if (snapshot.exists()) {
                        let data = snapshot.val();
                        this.user.apiKey = data.apiKey ? data.apiKey : null
                        this.user.groups = data.groups ? Object.values(data.groups) : null
                    }
                }).then(() => {
                    if(this.user.apiKey !== null) {
                        this.fetchHighLevelAPI('get', 'https://rest.gohighlevel.com/v1/custom-fields/', {
                            Authorization: `Bearer ${this.user.apiKey}`
                        }).then(response => {
                            if(response && !this.isEmpty(response)) {
                                this.user.fields = response.customFields
                            } else this.user.fields = []
                            if(config.isDebugMode) console.log(this.user.fields)
                        }).then(() => {
                            // Updating the AuthState
                            this.user.currentAction = "You are Logged In"
                            this.user.isLoggedIn = !!user
                            this.user.isLoading = !user
                            console.log(this.user)
                        })
                    } else {
                        this.user.currentAction = "You are Logged In"
                        this.user.isLoggedIn = !!user
                        this.user.isLoading = !user
                    }
                }).catch((error) => {
                    this.notify("error", {
                        title: "Error",
                        message: config.errors.DATA_FETCH_ERROR
                    })
                    this.user.currentAction = config.messages.REFRESH
                    if(config.isDebugMode) console.error(error);
                })
            } else {
                Object.keys(this.defaults).forEach(each => this.user[each] = this.defaults[each])
                this.user.currentAction = config.messages.LOGIN_REQUIRED
            }
        }, error => {
            Object.keys(this.defaults).forEach(each => this.user[each] = this.defaults[each])
            this.user.currentAction = config.errors.UNKNOWN_ERROR
            if(config.isDebugMode) console.error(error)
        })

        // Listening for notify events
        this.$root.$on('notify', (type, options) => {
            this.notify(type, options)
        })
    }
}
</script>

<style lang="scss" module>
@import "~bulma";
@import "~bulma-fluent";
@import "styles/main";
</style>
