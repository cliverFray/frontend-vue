import { defineStore } from "pinia";
import api from "../services/api";

export const useCategoryStore = defineStore("categories", {
  state: () => ({ items: [] }),
  actions: {
    async fetchCategories() {
      const { data } = await api.get("/categories");
      this.items = data.data;
    },
    async addCategory(category) {
      await api.post("/categories", category);
      await this.fetchCategories();
    },
    async deleteCategory(id) {
      await api.delete(`/categories/${id}`);
      await this.fetchCategories();
    }
  }
});
