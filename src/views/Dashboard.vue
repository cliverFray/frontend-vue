<template>
  <div class="p-10 text-center">
    <h1 class="text-3xl font-bold mb-6">Dashboard</h1>

    <div class="flex justify-center gap-4">
      <router-link
        to="/products"
        class="px-6 py-3 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Ir a Productos
      </router-link>

      <router-link
        to="/categories"
        class="px-6 py-3 bg-green-500 text-white rounded hover:bg-green-600"
      >
        Ir a Categorías
      </router-link>
    </div>
  </div>
</template>

<script setup>
// No se necesita lógica aún, solo navegación
</script>
