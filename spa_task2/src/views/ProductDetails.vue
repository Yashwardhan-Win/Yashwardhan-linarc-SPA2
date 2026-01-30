<template>
  <div class="p-8 bg-gray-50 min-h-screen">
    <LoadingSpinner v-if="loading" />
    
    <div v-else-if="product" class="max-w-5xl mx-auto">
      <button @click="$router.push('/')" class="mb-8 text-cyan-700 font-semibold hover:underline flex items-center gap-2">
        ← Back to products
      </button>
      
      <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 flex flex-col md:flex-row gap-12">
        <div class="flex-1 max-w-sm mx-auto bg-gray-50 p-6 rounded-xl flex items-center justify-center">
          <img :src="product.image" class="max-h-96 object-contain mix-blend-multiply" />
        </div>
        
        <div class="flex-1">
          <p class="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">{{ product.category }}</p>
          <h1 class="text-3xl font-extrabold text-gray-900 mb-4 leading-tight">{{ product.title }}</h1>
          <p class="text-3xl font-bold text-red-700 mb-8">${{ product.price }}</p>
          
          <button 
            @click="$store.commit('ADD_TO_CART', product)" 
            class="px-12 py-3 bg-amber-400 hover:bg-amber-500 text-gray-900 font-bold rounded-full shadow-md active:scale-95"
          >
            Add to Cart
          </button>
          
          <div class="border-t border-gray-100 pt-8 mt-10">
            <h3 class="text-lg font-bold text-gray-900 mb-4">Description</h3>
            <p class="text-gray-600 leading-relaxed text-lg">{{ product.description }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";
import LoadingSpinner from "../components/LoadingSpinner.vue";

export default {
  props: ["id"],
  components: { LoadingSpinner },
  data() { return { product: null, loading: true }; },
  async mounted() {
    try {
      this.loading = true;
      const res = await axios.get(`https://fakestoreapi.com/products/${this.id}`);
      this.product = res.data;
    } catch (err) { console.error("Details Error:", err.message); } //
    finally { this.loading = false; } //
  }
};
</script>