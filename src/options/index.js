import Vue from 'vue';
import store from './store';
import router from './router'
import App from './components/App';
// import './styles/_iziToast.css';

new Vue({ // eslint-disable-line
    el: '#app',
    store,
    router,
    render: h => h(App)
});
