import { configureStore } from "@reduxjs/toolkit";
import { ProductList } from "../ReduxToolkit/ProductList";
import { setupListeners } from "@reduxjs/toolkit/query";

export const store = configureStore({
  reducer: {
    [ProductList.reducerPath]: ProductList.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(ProductList.middleware),
});

setupListeners(store.dispatch);
