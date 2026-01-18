import {createSlice} from "@reduxjs/toolkit";

const initialState = {
    items:[],
    info: null,
    error: null,
}

const catalogSlice = createSlice({
    name: 'catalog',
    initialState,
    reducers: {
        setCatalog: (state, action) => {
            state.items = action.payload;
            state.info = "Catalog loaded successfully";
            state.error = null;
        },

        setError: (state, action) => {
            state.error = action.payload;
            state.info = null;
        },

        addBook: (state, action) => {
            state.items.push(action.payload);
            state.error = null;
            state.info = "Book added successfully";
        },
        toggleFlag: (state,action) => {
        const isbn = action.payload;
        const book = state.items.find(item => item.isbn === isbn);
        if (!book) {
            state.error = "Book not found";
            state.info = "Book not found";
            return;
        }
        book.flagOutOfStock = !book.flagOutOfStock;
        state.error = null;
        state.info = 'Book is updated';

        },
        changeBookPrice: (state, action) => {
            const {isbn, price} = action.payload;
            const book = state.items.find(item => item.isbn === isbn);
            if (!book) {
                state.error = "Book not found";
                state.info = "Book not found";
                return;
            }

            book.price = price;
            state.error = null;
            state.info = "Price changed successfully";
        },
        // TODO toggleFlag out of stock
        // TODO change price by isbn
    }
});
export const { setCatalog, setError, addBook,changeBookPrice,toggleFlag } = catalogSlice.actions;
export const catalogReducer = catalogSlice.reducer;