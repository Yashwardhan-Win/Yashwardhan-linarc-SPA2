<template>
  <div class="p-8 bg-gray-50 min-h-screen">
    <div class="max-w-[1400px] mx-auto">
      <div class="text-center mb-10">
        <h1 class="text-3xl font-bold text-gray-800 mb-6">Store Gallery</h1>
        <input 
          v-model="searchQuery" 
          type="text" 
          placeholder="Search items..." 
          class="w-full max-w-lg px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-amber-500 outline-none"
        />
      </div>

      <LoadingSpinner v-if="loading" />

      <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        <div 
          v-for="product in filteredProducts" 
          :key="product.id" 
          class="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col cursor-pointer"
          @click="$router.push(`/product/${product.id}`)"
        >
          <div class="h-44 flex items-center justify-center mb-4 p-2 bg-gray-50 rounded-lg">
            <img :src="product.image" class="max-h-full object-contain mix-blend-multiply" />
          </div>
          <h3 class="text-sm font-semibold mb-2 h-10 overflow-hidden leading-tight text-gray-900">{{ product.title }}</h3>
          <p class="text-xl font-bold text-red-700 mb-4">${{ product.price }}</p>
          <button 
            @click.stop="$store.commit('ADD_TO_CART', product)"
            class="mt-auto bg-amber-400 hover:bg-amber-500 py-2.5 rounded-full font-bold text-gray-900 shadow-sm"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios';
import LoadingSpinner from '../components/LoadingSpinner.vue';

export default {
  components: { LoadingSpinner },
  data() { return { products: [], searchQuery: '', debouncedQuery: '', timer: null, loading: true }; },
  watch: {
    // FIX: Debounce implementation
    searchQuery(val) {
      clearTimeout(this.timer);
      this.timer = setTimeout(() => { this.debouncedQuery = val; }, 500);
    }
  },
  computed: {
    filteredProducts() {
      return this.products.filter(p => p.title.toLowerCase().includes(this.debouncedQuery.toLowerCase()));
    }
  },
  async mounted() {
    try {
      this.loading = true;
      const res = await axios.get('https://fakestoreapi.com/products');
      this.products = res.data;
    } catch (err) { console.error("Error swallowed:", err.message); } // Proper catch block
    finally { this.loading = false; } // Proper finally block
  }
};
</script>