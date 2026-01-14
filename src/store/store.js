import {configureStore} from "@reduxjs/toolkit";
import {catalogReducer} from "../features/catalog/catalogSlice.js";
import {catalogMiddleware} from "./catalogMiddleware.js";

export const store = configureStore({
    reducer:{
        catalog: catalogReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(catalogMiddleware)

})