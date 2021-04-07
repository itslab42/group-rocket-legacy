<template>
    <aside class='column menu is-one-third'>
        <ul class='menu-list'>
            <li><router-link to="/">DashBoard</router-link></li>
            <div class='menu-label'>
                <div>Account</div>
            </div>
            <li><router-link to="/account">Account</router-link></li>
            <div class='menu-label'>
                <span>Groups</span>
            </div>
            <li><router-link to="/general">General Settings</router-link></li>
            <li v-for="group in groups" v-if="!!groups"><router-link :to="group.url">{{ group.name }}</router-link></li>
        </ul>
    </aside>
</template>

<script>
export default {
    computed: {
        groups: function () {
            return null;
        }
    }
}
</script>
