import Vue from 'vue';
import Vuex from 'vuex';

Vue.use(Vuex);

export default new Vuex.Store({
  state: {
    // FIX: Retrieve from localStorage so cart survives page refresh
    cart: JSON.parse(localStorage.getItem('cart')) || []
  },
  mutations: {
    ADD_TO_CART(state, product) {
      const existing = state.cart.find(item => item.id === product.id);
      if (existing) {
        existing.quantity++;
      } else {
        state.cart.push({ ...product, quantity: 1 });
      }
      // Save to localStorage
      localStorage.setItem('cart', JSON.stringify(state.cart));
    },
    UPDATE_QTY(state, { index, amount }) {
      state.cart[index].quantity += amount;
      // Remove item if quantity drops to 0
      if (state.cart[index].quantity <= 0) {
        state.cart.splice(index, 1);
      }
      localStorage.setItem('cart', JSON.stringify(state.cart));
    },
    REMOVE_ITEM(state, index) {
      state.cart.splice(index, 1);
      localStorage.setItem('cart', JSON.stringify(state.cart));
    }
  },
  getters: {
    totalUnits: state => state.cart.reduce((total, item) => total + item.quantity, 0),
    cartTotal: state => state.cart.reduce((total, item) => total + (item.price * item.quantity), 0)
  }
});