<template>
    <section class="hero is-light welcome is-small">
        <div class="hero-body">
            <div class="container">
                <h1 class="title hg-title">
                    Hello, {{ user.email }}.
                </h1>
                <div class="subtitle hg-subtitle">You can check your performance here. (coming soon)</div>
            </div>
        </div>
    </section>
</template>

<script>
export default {
    computed: {
        user: function () {
            return this.$store.getters.user
        }
    }
}
</script>
