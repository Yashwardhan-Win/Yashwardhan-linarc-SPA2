import Vue from "vue";
import VueRouter from "vue-router";
import ProductList from "../views/ProductList.vue";
import ProductDetails from "../views/ProductDetails.vue";

Vue.use(VueRouter);

const routes = [
  { path: "/", component: ProductList },
  { path: "/product/:id", component: ProductDetails, props: true }
];

export default new VueRouter({
  mode: "history",
  routes
});