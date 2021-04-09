import Vue from 'vue';
import Contacts from './contacts';

new Vue({ // eslint-disable-line
    el: '#app',
    render: h => h(Contacts)
});
