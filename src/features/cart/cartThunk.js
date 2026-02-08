import {setCart} from "./cartSlice.js";
import {loadCartFromStorage} from "../../entities/cart/cartLoading.js";


export function loadCart() {
    return (dispatch) => {
        const items = loadCartFromStorage();
        dispatch(setCart(items));
    }
}
