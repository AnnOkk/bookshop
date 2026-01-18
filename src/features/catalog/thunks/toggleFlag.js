import {setError, toggleFlag} from "../catalogSlice.js";


export function toggleFlagThunk(isbn) {
    return (dispatch, getState) => {
        const {items} = getState().catalog;
        const exist = items.some(b => b.isbn === isbn);
        if (!exist) {
            dispatch(setError('Book does not found'));
            return;
        }
        dispatch(toggleFlag(isbn));
    }
}