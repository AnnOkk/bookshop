import {addItem} from "../cartSlice.js";

export const addBook = (isbn)=>(dispatch)=>{
    dispatch(addItem(isbn));
}