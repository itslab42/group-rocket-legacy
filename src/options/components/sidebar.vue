<template>
    <aside class='column menu is-one-third'>
        <ul class='menu-list'>
<!--            <li><router-link to="/">DashBoard</router-link></li>-->
            <div class='menu-label'>
                <div>Account</div>
            </div>
            <li><router-link to="/">Account</router-link></li>
            <div class='menu-label'>
                <span>Groups</span>
            </div>
            <li><router-link to="/general">General Settings</router-link></li>
            <li v-for="group in userGroups"><router-link :to="getRoute(group.id)">{{ group.name }}</router-link></li>
        </ul>
    </aside>
</template>

<script>
export default {
    computed: {
        userGroups: function () {
            return this.$store.getters.userGroups
        }
    },
    methods: {
        getRoute: function(groupID) {
            return `/group/${groupID}`
        }
    }
}
</script>
