import {createSlice} from "@reduxjs/toolkit";
import {createCartItem} from "../../entities/cart/cartItem.js";
import {isValidCartItem} from "../../entities/cart/isValidCartItem.js";

const initialState = {
    cartItems: [],
    info: null,
    error: null,
}

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addItem: (state, action) => {
            const isbn = action.payload;
            // state.info = null;
            // state.error = null;
            if (!isbn) {
                state.error = 'ISBN is required';
                state.info = null
                return;
            }
            const existingItem = state.cartItems.find((item) => item.isbn === isbn);
            if (existingItem) {
                state.info = "Quantity increased";
                state.error = null;
                existingItem.quantity += 1;
                return;
            }

            const newItem = createCartItem({isbn});
            if (!isValidCartItem(newItem)) {
                state.error = "Invalid cart item";
                state.info = null
                return;
            }

            state.cartItems.push(newItem);
            state.info = "Item added to cart";
            state.error = null;

        },
        removeItem: (state, action) => {
            const isbn = action.payload;
            const existItem = state.cartItems.find((item) => item.isbn === isbn);
            if (!existItem) {
                state.error = "Item is not exists in cart";
                state.info = null;
                return;
            }
            if(existItem.quantity > 1) {
                existItem.quantity -= 1;
                state.info = "Quantity decreased";
            } else {
                state.cartItems=state.cartItems.filter((item) => item.isbn !== isbn);
                state.info = "Item removed from cart";
            }
            state.error = null;

        }
    },

});
export const {addItem,removeItem} = cartSlice.actions;
export const cartReducer = cartSlice.reducer;