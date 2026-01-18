import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Product } from "../types/product";
const initialState:Product[]=[]

const productSlice=createSlice({
    name:'products',
    initialState,
    reducers:{
        addProduct:(state,action:PayloadAction<Product>)=>{
            state.push(action.payload);
        },
        updateProduct:(state,action:PayloadAction<Product>)=>{
            const index=state.findIndex(p=>p.id===action.payload.id);
            if(index !==-1) state[index]=action.payload;
        },
    },
});

export const {addProduct,updateProduct}= productSlice.actions;
export default productSlice.reducer ;
