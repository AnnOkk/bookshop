import {changeBookPrice, setError} from "../catalogSlice.js";

export function changePriceByIsbn  ({isbn,price}) {
    return (dispatch,getState) => {
        if (price<=0){
            dispatch(setError('Price is less than 0'));
            return;
        }
        const {items} = getState().catalog;
        const exist = items.some(b=>b.isbn === isbn);
        if (!exist) {
            dispatch(setError('Book is not found'));
            return;
        }
        dispatch(changeBookPrice({isbn,price}));

    }
}