<template>
    <div class='container'>
        <div class='columns hg-column' v-if="isUserAuth">
            <sidebar></sidebar>
            <div class='column content'>
                <router-view></router-view>
<!--                <account :user.sync="user" v-if="user.activeTab === 'Account'"></account>-->
<!--                <settings :user.sync="user" v-if="user.activeTab === 'General Settings'"></settings>-->
<!--                <div v-for="group in user.groups">-->
<!--                    <group :group.sync="group" :fields="user.fields" :database="user.databaseRef" v-if="user.activeTab === group.name"></group>-->
<!--                </div>-->
            </div>
        </div>
        <div class='hg-container' v-else>
            <div class='loader-wrapper'>
                <div :class="{'loader': isLoading}"></div>
                <div class='mt-4'>{{ message }}</div>
            </div>
        </div>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import sidebar from './sidebar'

export default {
    computed: {
        message: function () {
            return this.$store.state.message
        },
        ...mapGetters(['isLoading', 'isUserAuth', 'user'])
    },
    methods: {
        ...mapActions(['keepStoreSynced', 'getDataFromHighLevel'])
    },
    components: {sidebar},
    mounted() {
        this.keepStoreSynced()
        this.getDataFromHighLevel()
    }
}
</script>

<style lang="scss">
@import "~bulma-fluent";
@import "../styles/main";
</style>
