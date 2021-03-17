<template>
    <table :class="[$style['table'], $style['is-fullwidth']]">
        <thead>
        <tr>
            <th>Index</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Full Name</th>
            <th>Username (beta)</th>
            <th>Answer 1</th>
            <th>Answer 2</th>
            <th>Answer 3</th>
        </tr>
        </thead>
        <tbody>
        <tr>
            <th></th>
            <td></td>
        </tr>
        </tbody>
    </table>
</template>

<script>
import firebase from '@services/firebase';

export default {
    data: function() {
        return {
            pendingContacts: null
        }
    },
    mounted() {
        chrome.storage.local.get(["HelloWarePendingContacts"], data => {
            if(!!data.HelloWarePendingContacts) {
                this.pendingContacts = data.HelloWarePendingContacts
                console.log(data.HelloWarePendingContacts)
            }
        })
    }
}
</script>

<style lang="scss" module>
@import "~bulma";
@import "~bulma-fluent";
</style>
