import {saveCatalogToStorage} from "../features/catalog/catalogStorage.js";


let prevSerialized = null;

export const catalogMiddleware = store => next => action => {
    const result = next(action);

    const state = store.getState();
    const books = state.catalog.items;

    const serialized = JSON.stringify(books);
    if (serialized !== prevSerialized){
        prevSerialized = serialized;
        saveCatalogToStorage(books);
        console.log('catalog saved to LS')
    }
    return result;
};




