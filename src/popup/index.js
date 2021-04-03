import Vue from 'vue';
import Popup from './popup';
import store from '../store';
import router from '../routes/popup';

new Vue({ // eslint-disable-line
    el: '#app',
    store,
    router,
    render: h => h(Popup)
});
