import Vue from 'vue';
import Buefy from 'buefy'
import Contacts from './contacts';
import 'buefy/dist/buefy.css'

Vue.use(Buefy)
new Vue({ // eslint-disable-line
    el: '#app',
    render: h => h(Contacts)
});
