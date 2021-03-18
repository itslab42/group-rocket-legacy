<template>
    <section>
        <b-table :data="contacts" :loading="loading" :paginated="isPaginated" :per-page="perPage" :current-page.sync="currentPage" :default-sort-direction="defaultSortDirection"
            @page-change="onPageChange"
            default-sort="eyeColor"
            aria-next-label="Next page"
            aria-previous-label="Previous page"
            aria-page-label="Page"
            aria-current-label="Current page">
            <b-table-column field="firstName" label="First Name" sortable v-slot="props">{{ props.row.firstName }}</b-table-column>
            <b-table-column field="lastName" label="Last Name" sortable v-slot="props">{{ props.row.lastName }}</b-table-column>
            <b-table-column field="applicantName" label="Full Name" sortable v-slot="props">{{ props.row.applicantName }}</b-table-column>
            <b-table-column field="username" label="Username (beta)" sortable v-slot="props">{{ props.row.username }}</b-table-column>
            <b-table-column field="applicantAnswers[0]" label="Answer 1" sortable v-slot="props">{{ props.row.applicantAnswers[0] }}</b-table-column>
            <b-table-column field="applicantAnswers[1]" label="Answer 2" sortable v-slot="props">{{ props.row.applicantAnswers[1] }}</b-table-column>
            <b-table-column field="applicantAnswers[2]" label="Answer 3" sortable v-slot="props">{{ props.row.applicantAnswers[2] }}</b-table-column>
        </b-table>
    </section>
</template>

<script>
export default {
    data() {
        return {
            contacts: [],
            isPaginated: true,
            paginationPosition: 'bottom',
            defaultSortDirection: 'asc',
            currentPage: 1,
            perPage: 10,
            loading: false
        }
    },
    methods: {
        loadLocalChromeData() {
            this.loading = true
            chrome.storage.local.get(["HelloWarePendingContacts"], data => {
                if(!!data.HelloWarePendingContacts) {
                    this.contacts = data.HelloWarePendingContacts
                    this.loading = false
                    console.log(data.HelloWarePendingContacts)
                }
            })
        },
        onPageChange(page) {
            this.currentPage = page
            this.loadLocalChromeData()
        },
    },
    mounted() {
        this.loadLocalChromeData()
    }
}
</script>
