<template>
    <aside :class="[$style['column'], $style['menu'], $style['is-one-third']]">
        <div class="">
            <ul :class="$style['menu-list']">
                <div :class="$style['menu-label']">
                    <div>Account</div>
                </div>
                <li @click="setActive('Account')" :class="{[$style['is-active']]: user.activeTab === 'Account'}"><a>Account</a></li>
                <div :class="$style['menu-label']">
                    <span>Groups</span>
                </div>
                <li @click="setActive('General Settings')" :class="{[$style['is-active']]: user.activeTab === 'General Settings'}"><a>General Settings</a></li>
                <li v-for="group in user.groups" @click="setActive(group.name)" :class="{[$style['is-active']]: user.activeTab === group.name }"><a>{{ group.name }}</a></li>
                <div :class="$style['menu-label']">
                    <span>Contacts</span>
                </div>
                <li @click="redirectToContacts"><a>Contacts</a></li>
            </ul>
        </div>
    </aside>
</template>

<script>
export default {
    props: {
        user: {
            type: Object,
            required: true
        }
    },
    methods: {
        redirectToContacts() {
            window.location.href = chrome.runtime.getURL('contacts.html');
        },
        setActive: function (tab) {
            this.user.activeTab = tab
        }
    }
}
</script>

<style lang="scss" module>
@import "~bulma";
@import "~bulma-fluent";
@import "../options/styles/styles";
</style>
