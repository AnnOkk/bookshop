import {saveCartToStorage} from "../../entities/cart/cartLoading.js";
import {changeQuantity} from "./cartSlice.js";


export function changeCartItemQuantity(payload) {
    return (dispatch, getState) => {
        dispatch(changeQuantity(payload));
        saveCartToStorage(getState().cart.cartItems);
    }
}