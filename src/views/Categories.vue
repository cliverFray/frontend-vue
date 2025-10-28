<template>
  <form @submit.prevent="saveCategory" class="flex gap-2 mb-4">
    <input v-model="name" placeholder="Nombre de categoría" class="border p-2 rounded w-1/2" required />
    <button class="bg-green-600 text-white px-4 py-2 rounded">Guardar</button>
  </form>
</template>

<script setup>
import { ref } from "vue";
import { useCategoryStore } from "../stores/categoryStore";

const name = ref("");
const store = useCategoryStore();

const saveCategory = async () => {
  await store.addCategory({ name: name.value });
  name.value = "";
};
</script>
