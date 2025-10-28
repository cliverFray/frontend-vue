


<template>
  <div class="p-6">
    <h2 class="text-2xl font-bold mb-4">Gestión de Productos</h2>

    <ProductForm />
    
    <div v-if="store.loading">Cargando productos...</div>
    <ProductTable v-else />
  </div>
</template>

<script setup>
import ProductForm from "../components/ProductForm.vue";
import ProductTable from "../components/ProductTable.vue";
import { useProductStore } from "../stores/productStore";
import { onMounted } from "vue";

const store = useProductStore();

onMounted(() => {
  store.fetchProducts();
});
</script>
