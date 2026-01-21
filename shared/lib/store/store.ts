import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import { userApi } from '../api/user-api';
import { productApi } from '../api/products-api';
import { categoriesApi } from '../api/categories-api';
import { gallerieApi } from '../api/gallerie-api';
import { orderApi } from '../api/order-api';
import { favoriteApi } from '../api/favorite-api';

export const store = configureStore({
    reducer: {
        auth: authReducer,
        [userApi.reducerPath]: userApi.reducer,
        [productApi.reducerPath]: productApi.reducer,
        [categoriesApi.reducerPath]: categoriesApi.reducer,
        [gallerieApi.reducerPath]: gallerieApi.reducer,
        [orderApi.reducerPath]: orderApi.reducer,
        [favoriteApi.reducerPath]: favoriteApi.reducer,
    },
    devTools: true,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(
            userApi.middleware,
            productApi.middleware,
            categoriesApi.middleware,
            gallerieApi.middleware,
            orderApi.middleware,
            favoriteApi.middleware,
        ),
});


