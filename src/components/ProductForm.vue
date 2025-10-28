<template>
  <form @submit.prevent="saveProduct" class="flex flex-wrap gap-2 mb-4">
    <input v-model="form.name" placeholder="Nombre" class="border p-2 rounded w-1/4" required />
    <input v-model.number="form.price" type="number" placeholder="Precio" class="border p-2 rounded w-1/4" required />
    <input v-model.number="form.stock" type="number" placeholder="Stock" class="border p-2 rounded w-1/4" required />
    <select v-model="form.category_id" class="border p-2 rounded w-1/4">
      <option value="">Selecciona categoría</option>
      <option v-for="cat in categories" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
    </select>
    <button type="submit" class="bg-blue-500 text-white px-4 py-2 rounded">Guardar</button>
  </form>
</template>

<script setup>
import { ref, onMounted } from "vue";
import api from "../services/api";
import { useProductStore } from "../stores/productStore";

const store = useProductStore();
const form = ref({ name: "", price: 0, stock: 0, category_id: "" });
const categories = ref([]);

onMounted(async () => {
  const { data } = await api.get("/categories");
  categories.value = data.data;
});

const saveProduct = async () => {
  await store.addProduct(form.value);
  form.value = { name: "", price: 0, stock: 0, category_id: "" };
};
</script>
