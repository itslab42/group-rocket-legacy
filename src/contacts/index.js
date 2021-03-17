import Vue from 'vue';
import { Table } from 'buefy'
import Contacts from './contacts';
import 'buefy/dist/buefy.css'

Vue.use(Table)
new Vue({ // eslint-disable-line
    el: '#app',
    render: h => h(Contacts)
});
