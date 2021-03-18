<template>
    <section :class="$style['section']">
        <div :class="$style['container']">
            <div :class="$style['columns']">
                <div :class="$style['column']">
                    <button :class="[$style['button'], $style['is-link'], $style['is-small']]" @click="redirectToOptionsPage">Go to settings</button>
                </div>
            </div>
            <div :class="$style['table-container']">
                <table :class="[$style['table'], $style['is-fullwidth'], $style['is-responsive'], $style['is-striped']]">
                    <thead>
                    <tr>
                        <th>Name</th>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>UserName (beta)</th>
                        <th>Question 1</th>
                        <th>Question 2</th>
                        <th>Question 3</th>
                    </tr>
                    </thead>
                    <tbody>
                    <tr v-for="contact in contacts">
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
<!--        <div v-for="(column, index) in columns" :key="index" class="control">-->
<!--            <b-checkbox v-model="column.display">{{ column.title }}</b-checkbox>-->
<!--        </div>-->
    </section>
</template>

<script>
export default {
    data() {
        return {
            columns: {
                fullName: {title: 'Full Name', display: true },
                userName: {title: 'UserName (beta)', display: true },
                firstName: {title: 'First Name', display: true },
                lastName: {title: 'Last Name', display: true },
                answer1: {title: "Answer 1", display: true},
                answer2: {title: "Answer 2", display: true},
                answer3: {title: "Answer 3", display: true}
            },
            contacts: []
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
