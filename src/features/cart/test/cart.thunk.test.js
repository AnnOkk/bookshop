import { describe, it, expect, vi, beforeEach } from "vitest";

// Мок модуля cartStorage **до импорта thunk**
vi.mock("../../../entities/cart/cartLoading.js", () => ({
    saveCartToStorage: vi.fn(),
    loadCartFromStorage: vi.fn(() => []),
}));

import { addItemToCart } from "../cartThunk2";
import {addItem, changeQuantity, removeItem} from "../cartSlice";
import * as storage from "../../../entities/cart/cartLoading.js";
import {removeItemFromCart} from "../cartThunkRemoveItem.js";
import {changeCartItemQuantity} from "../cartThunkChangeQuantity.js";

beforeEach(() => {
    vi.clearAllMocks();
});
describe("cart thunks", () => {
    it("addItemToCart dispatches addItem and calls saveCartToStorage", () => {
        const dispatch = vi.fn();
        const getState = vi.fn(() => ({
            cart: { cartItems: [{ isbn: "978978978978", quantity: 1 }] },
        }));

        addItemToCart("978978978978")(dispatch, getState);

        expect(dispatch).toHaveBeenCalledWith(addItem("978978978978"));
        expect(storage.saveCartToStorage).toHaveBeenCalledWith([{ isbn: "978978978978", quantity: 1 }]);
    });

    it("removeItemFromCart dispatches removeItem and calls saveCartToStorage", () => {
        const dispatch = vi.fn();
        const getState = vi.fn(() => ({
            cart: { cartItems: [{ isbn: "978978978978", quantity: 1 }] },
        }));

        removeItemFromCart("978978978978")(dispatch, getState);

        expect(dispatch).toHaveBeenCalledWith(removeItem("978978978978"));
        expect(storage.saveCartToStorage).toHaveBeenCalledWith([{ isbn: "978978978978", quantity: 1 }]);
    });

    it("changeCartItemQuantity dispatches changeQuantity and calls saveCartToStorage", () => {
        const dispatch = vi.fn();
        const getState = vi.fn(() => ({
            cart: { cartItems: [{ isbn: "978978978978", quantity: 2 }] },
        }));

        const payload = { isbn: "978978978978", newQuantity: 5 };
        changeCartItemQuantity(payload)(dispatch, getState);

        expect(dispatch).toHaveBeenCalledWith(changeQuantity(payload));
        expect(storage.saveCartToStorage).toHaveBeenCalledWith([{ isbn: "978978978978", quantity: 2 }]);
    });
});