import { API_ROOT } from "@config/global-vars";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { getAuthToken } from "../utils/auth-storage";

export interface Product {
    id: number;
    name: string;
    slug: string;
    price: number;
    description: string;
    image: string;
    stock: number;
    categoryId?: number;
    [key: string]: any;
}

const PRODUCT_TAG = "Products";
export const productApi = createApi({
    reducerPath: "productApi",
    baseQuery: fetchBaseQuery({
        baseUrl: API_ROOT,
        prepareHeaders: (headers) => {
            headers.set('Content-Type', 'application/json');
            headers.set('Accept', 'application/json');
            const token = getAuthToken();
            if (token) {
                headers.set('Authorization', `Bearer ${token}`);
            }
            return headers;
        },
    }),

    tagTypes: [PRODUCT_TAG],
    endpoints: (builder) => ({
        // Créer un produit
        createProduct: builder.mutation<Product, Partial<Product>>({
            query: (payload) => ({
                url: "/products",
                method: "POST",
                body: payload,
            }),
            invalidatesTags: [PRODUCT_TAG],
        }),

        // Récupérer tous les produits
        fetchProducts: builder.query<Product[], void>({
            query: () => "/products",
            providesTags: [PRODUCT_TAG],
        }),

        // Récupérer un produit par ID
        fetchProduct: builder.query<Product, number | string>({
            query: (id) => `/products/${id}`,
            providesTags: [PRODUCT_TAG],
        }),

         // Rechercher un produit
         searchProduct: builder.query<Product, string>({
            query: (query) => `/products/search?query=${query}`,
            providesTags: [PRODUCT_TAG],
        }),


        // Récupérer les produits par utilisateur
        getProductsByUserId: builder.query<Product[], { userId: string | number }>({
            query: ({ userId }) => ({ url: `/products/by-user-id/${userId}` }),
            providesTags: [PRODUCT_TAG],
        }),

        // Récupérer les produits par catégorie
        getProductsByCategory: builder.query<Product[], { categoryId: string | number; page?: number; limit?: number }>({
            query: ({ categoryId, page = 1, limit = 10 }) => ({
                url: `/products/by-categoryId/${categoryId}`,
                params: { page, limit },
            }),
            providesTags: [PRODUCT_TAG],
        }),

        // Mettre à jour un produit
        updateProduct: builder.mutation<Product, Partial<Product> & { id: number | string }>({
            query: ({ id, ...payload }) => ({
                url: `/products/${id}`,
                method: "PUT",
                body: payload,
            }),
            invalidatesTags: [PRODUCT_TAG],
        }),

        // Supprimer un produit
        deleteProduct: builder.mutation<void, number | string>({
            query: (id) => ({
                url: `/products/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: [PRODUCT_TAG],
        }),

        // Statistiques de stock
        getStockStats: builder.query<any, void>({
            query: () => `/products/stock-stats`,
            providesTags: [PRODUCT_TAG],
        }),

        // Créer une galerie
        createGallerie: builder.mutation<any, any>({
            query: (payload) => ({
                url: "/galleries",
                method: "POST",
                body: payload,
            }),
            invalidatesTags: [PRODUCT_TAG],
        }),

        // Supprimer une galerie
        deleteGallerie: builder.mutation<void, number | string>({
            query: (id) => ({
                url: `/galleries/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: [PRODUCT_TAG],
        }),


    }),
});

export const {
    useFetchProductsQuery,
    useFetchProductQuery,
    useLazyFetchProductQuery,
    useGetProductsByCategoryQuery,
    useGetStockStatsQuery,
    useCreateProductMutation,
    useUpdateProductMutation,
    useDeleteProductMutation,
    useCreateGallerieMutation,
    useDeleteGallerieMutation,
    useGetProductsByUserIdQuery,
    useSearchProductQuery,
    useLazySearchProductQuery,
} = productApi;