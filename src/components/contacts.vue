<template>
    <div :class="$style['py-4']">
        <div :class="[]">
            <div :class="$style['mb-5']">
                <div :class="$style['card']">
                    <header :class="$style['card-header']">
                        <div :class="[$style['card-header-title'], $style['HG-card-title']]">Pending Contacts</div>
                    </header>
                    <div :class="$style['card-content']">
                        <table :class="$style['table']">
                            <tbody v-if="!!pendingContacts">
                            <tr>
                                <th>Applicant Name</th>
                                <th>Answer 1</th>
                                <th>Answer 2</th>
                                <th>Answer 3</th>
                            </tr>
                            <tr v-for="contact in pendingContacts[0]">
                                <td>{{ contact.applicantName }}</td>
                                <td :class="$style['has-text-right']" v-for="data in contact.applicantAnswers">{{ data.answer }}</td>
                            </tr>
                            </tbody>
                            <tbody v-else>
                            <tr>No Records Found!</tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>

</script>

<style>
@import "~bulma";
@import "~bulma-fluent";
@import "../options/styles/_styles.scss";
</style>
