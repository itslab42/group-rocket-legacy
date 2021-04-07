<template>
    <div class='container'>
        <div class='columns hg-column' v-if="isUserAuth && isDataLoaded">
            <sidebar></sidebar>
            <div class='column content'>
                <router-view></router-view>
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
import { mapActions, mapGetters, mapState } from 'vuex';
import sidebar from './sidebar'

export default {
    computed: {
        message: function () {
            return this.$store.state.message
        },
        ...mapState(['isDataLoaded']),
        ...mapGetters(['isLoading', 'isUserAuth', 'notification'])
    },
    watch: {
        notification: {
            handler(payload) {
                if(!!payload) {
                    this.notify(payload)
                }
            }
        }
    },
    methods: {
        ...mapActions(['keepStoreSynced', 'getDataFromHighLevel', 'notify'])
    },
    components: {sidebar},
    mounted() {
        this.keepStoreSynced()
    }
}
</script>

<style lang="scss">
@import "~bulma-fluent";
@import "../styles/main";
</style>
