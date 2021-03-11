import Vue from 'vue';
import Options from './options';
import './styles/_iziToast.css';

new Vue({ // eslint-disable-line
    el: '#app',
    render: h => h(Options)
});
