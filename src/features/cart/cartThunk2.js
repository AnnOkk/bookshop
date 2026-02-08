import {saveCartToStorage} from "../../entities/cart/cartLoading.js";
import {addItem} from "./cartSlice.js";


export function addItemToCart(isbn) {
    return (dispatch, getState) => {
        dispatch(addItem(isbn));
        saveCartToStorage(getState().cart.cartItems);
    }
}