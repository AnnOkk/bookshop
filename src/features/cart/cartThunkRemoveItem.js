import {saveCartToStorage} from "../../entities/cart/cartLoading.js";
import {removeItem} from "./cartSlice.js";


export function removeItemFromCart(isbn) {
    return (dispatch, getState) => {
        dispatch(removeItem(isbn));
        saveCartToStorage(getState().cart.cartItems);
    }
}