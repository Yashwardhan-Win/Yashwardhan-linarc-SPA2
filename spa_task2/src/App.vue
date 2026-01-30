<template>
  <div id="app" class="font-sans text-gray-900 bg-gray-50 min-h-screen">
    <nav class="bg-slate-900 text-white sticky top-0 z-50 p-4 shadow-lg">
      <div class="max-w-7xl mx-auto flex justify-between items-center">
        <h2 @click="$router.push('/')" class="text-2xl font-bold text-amber-500 cursor-pointer">FakeStore</h2>
        <div class="flex items-center gap-4 bg-slate-800 px-5 py-2 rounded-lg cursor-pointer hover:bg-slate-700 transition" @click="showCart = true">
          <span class="text-xl">🛒</span>
          <span class="bg-amber-500 text-slate-900 px-2.5 py-0.5 rounded-full text-sm font-black">
            {{ $store.getters.totalUnits }}
          </span>
        </div>
      </div>
    </nav>

    <router-view />

    <div v-if="showCart" class="fixed inset-0 bg-black/60 z-[100] flex justify-end" @click.self="showCart = false">
      <div class="w-full max-w-md bg-white h-full shadow-2xl p-6 flex flex-col">
        <div class="flex justify-between items-center border-b pb-5 mb-6 text-gray-800">
          <h2 class="text-2xl font-bold">Shopping Cart</h2>
          <button @click="showCart = false" class="text-3xl font-light hover:text-red-500">&times;</button>
        </div>

        <div v-if="$store.state.cart.length > 0" class="flex-1 overflow-y-auto">
          <div v-for="(item, index) in $store.state.cart" :key="item.id" class="flex gap-4 border-b py-5">
            <img :src="item.image" class="w-16 h-16 object-contain" />
            <div class="flex-1">
              <h4 class="text-sm font-semibold mb-1 line-clamp-1">{{ item.title }}</h4>
              <p class="text-red-700 font-bold">${{ (item.price * item.quantity).toFixed(2) }}</p>
              <div class="flex items-center justify-between mt-2">
                <div class="flex items-center gap-3">
                  <button @click="$store.commit('UPDATE_QTY', { index, amount: -1 })" class="px-2 bg-gray-100 border rounded hover:bg-gray-200">-</button>
                  <span class="font-bold text-sm">{{ item.quantity }}</span>
                  <button @click="$store.commit('UPDATE_QTY', { index, amount: 1 })" class="px-2 bg-gray-100 border rounded hover:bg-gray-200">+</button>
                </div>
                <button @click="$store.commit('REMOVE_ITEM', index)" class="text-xs text-blue-600 font-bold hover:underline">Remove</button>
              </div>
            </div>
          </div>
          <div class="pt-6 border-t mt-4 text-gray-900">
            <h3 class="text-xl font-bold flex justify-between">Total: <span>${{ $store.getters.cartTotal.toFixed(2) }}</span></h3>
            <button class="w-full bg-amber-400 py-3 mt-4 rounded-lg font-bold shadow-md hover:bg-amber-500">Checkout</button>
          </div>
        </div>
        <div v-else class="text-center py-20 text-gray-400 font-medium">Your cart is currently empty.</div>
      </div>
    </div>
  </div>
</template>

<script>
export default { data() { return { showCart: false }; } };
</script>