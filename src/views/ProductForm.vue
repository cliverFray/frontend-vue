<template>
  <table class="w-full border-collapse border">
    <thead class="bg-gray-100">
      <tr>
        <th class="border p-2">Nombre</th>
        <th class="border p-2">Precio</th>
        <th class="border p-2">Stock</th>
        <th class="border p-2">Categoría</th>
        <th class="border p-2">Acciones</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="p in store.items" :key="p.id">
        <td class="border p-2">{{ p.name }}</td>
        <td class="border p-2">{{ p.price }}</td>
        <td class="border p-2">{{ p.stock }}</td>
        <td class="border p-2">{{ p.category?.name || '—' }}</td>
        <td class="border p-2 text-center">
          <button @click="store.deleteProduct(p.id)" class="bg-red-500 text-white px-3 py-1 rounded">Eliminar</button>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<script setup>
import { useProductStore } from "../stores/productStore";
const store = useProductStore();
</script>
