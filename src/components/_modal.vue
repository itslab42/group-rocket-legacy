<template>
    <div :class="[$style['modal'], $style['is-active']]">
        <div :class="$style['modal-background']"></div>
        <div :class="[$style['modal-content'], $style['box']]" v-if="modal.action === 'insert'">
            <div :class="$style['container']">
                <div :class="$style['columns']">
                    <div :class="[$style['column'], $style['has-text-centered']]">Add {{ modal.target }}</div>
                </div>
                <div :class="$style['columns']">
                    <div :class="$style['column']">
                        <div :class="$style['field']">
                            <label :class="$style['label']">
                                <span>Name</span>
                                <div :class="$style['control']">
                                    <input :class="$style['input']" v-model="modal.options.name">
                                </div>
                            </label>
                        </div>
                    </div>
                    <div :class="$style['column']" v-if="modal.target === 'Group'">
                        <div :class="$style['field']">
                            <label :class="$style['label']">
                                <span>Link</span>
                                <div :class="$style['control']">
                                    <input :class="$style['input']" v-model="modal.options.URL">
                                </div>
                            </label>
                        </div>
                    </div>
                </div>
                <div class="columns">
                    <div class="column has-text-right">
                        <button :class="[$style['button'], $style['is-link'], $style['is-small'], {[$style['is-loading']]: modal.isLoading}]" @click="action(modal)">Save</button>
                        <button :class="[$style['button'], $style['is-white'], $style['is-small']]" @click="closeModal">Cancel</button>
                    </div>
                </div>
            </div>
        </div>
        <div :class="[$style['modal-content'], $style['box']]" v-if="modal.action === 'edit'">
            <div :class="$style['container']">
                <div :class="$style['columns']">
                    <div :class="[$style['column'], $style['has-text-centered']]">Edit {{ modal.target }}</div>
                </div>
                <div :class="$style['columns']">
                    <div :class="$style['column']">
                        <div :class="$style['field']">
                            <label :class="$style['label']">
                                <span>Name</span>
                                <div :class="$style['control']">
                                    <input :class="$style['input']" type="text" v-model="modal.options.name">
                                </div>
                            </label>
                        </div>
                    </div>
                    <div :class="$style['column']" v-if="modal.target === 'Group'">
                        <div :class="$style['field']">
                            <label :class="$style['label']">
                                <span>Link</span>
                                <div :class="$style['control']">
                                    <input :class="$style['input']" type="url" v-model="modal.options.URL">
                                </div>
                            </label>
                        </div>
                    </div>
                </div>
                <div class="columns">
                    <div class="column has-text-right">
                        <button :class="[$style['button'], $style['is-link'], $style['is-small'], {[$style['is-loading']]: modal.isLoading}]" @click="action(modal)">Save</button>
                        <button :class="[$style['button'], $style['is-white'], $style['is-small']]" @click="closeModal">Cancel</button>
                    </div>
                </div>
            </div>
        </div>
        <div :class="[$style['modal-content'], $style['box']]" v-if="modal.action === 'delete'">
            <div :class="$style['columns']">
                <div :class="[$style['column'], $style['is-two-thirds']]">Are you sure you wanna delete that?</div>
                <div :class="[$style['column'], $style['has-text-right']]">
                    <button :class="[$style['button'], $style['is-link'], $style['is-small'], {[$style['is-loading']]: modal.isLoading}]" @click="action(modal)">Yeah</button>
                    <button :class="[$style['button'], $style['is-white'], $style['is-small']]" @click="closeModal">Cancel</button>
                </div>
            </div>
        </div>
        <button @click="closeModal" :class="[$style['modal-close'], $style['is-large']]"></button>
    </div>
</template>
<script>
export default {
    props: {
        modal: {
            type: Object,
            required: true
        }
    },
    methods: {
        action: function (modal) {
            if((modal.action === "insert" || modal.action === "edit")) {
                let message = ""
                switch(modal.target) {
                    case "Group":
                        const regex = /(?:https?:\/\/)?(?:www\.)?facebook\.com\/(?:.+\/)*([\w\-]+)/g;
                        const URL = regex.exec(modal.options.URL)

                        if(!!URL) this.modal.options.URL = URL[0];
                        else message = "URL is Invalid";
                        break;

                    case "Field":
                        if(this.isFieldNameInvalid(modal.options.name)) message = "Restricted Custom Field Name. Please type a different name."
                        break;
                }
                if(message !== "") {
                    this.$root.$emit("notify", "error", {
                        title: "Error",
                        message: message
                    })
                } else this.$emit('action', modal)
            } else this.$emit('action', modal)
        },
        isFieldNameInvalid(name) {
            return (["firstName", "lastName", "name", "email", "phone", "address1", "city", "state", "postalCode", "website", "tags", "source", "customField", "gender"].includes(name))
        },
        closeModal: function () {
            this.modal.isActive = false
        }
    },
    mounted: function() {
        if(!["delete", "edit", "insert"].includes(this.modal.action)){
            this.closeModal()
        }
        // close modal on ESC
        document.addEventListener('keyup', (key) => {
            if(key.keyCode === 27) {
                this.closeModal()
            }
        });
    }
}
</script>

<style lang="scss" module>
@import "~bulma";
@import "~bulma-fluent";
@import "../options/styles/styles";

</style>
