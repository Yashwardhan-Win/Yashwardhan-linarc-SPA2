import store from './store'; // Import the store
import './assets/tailwind.css'; // We'll create this next
import Vue from 'vue';
import App from './App.vue';
import router from './router';

new Vue({
  router,
  store, // Register the store
  render: h => h(App),
}).$mount('#app');