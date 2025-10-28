import { defineStore } from "pinia";
import api from "../services/api";

export const useProductStore = defineStore ("Products",

{
    state:()=>({items:[],
        loading:false}),
        actions:{
            async fetchProduct(){
                this.loading=true;
                const {data}=await api.get("/products");
                this.items=data.data;
                this.loading=false;
            },
            async addProduct(p){
                await api.post("/products",p);
                await this.fetchProduct();
            }


        }
}


)