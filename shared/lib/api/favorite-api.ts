import { API_ROOT } from "@config/global-vars";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { getAuthToken } from "../utils/auth-storage";

export const favoriteApi = createApi({
    reducerPath: "favoriteApi",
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
    tagTypes: ["Favorites"],
    endpoints: (builder) => ({
        createFavorite: builder.mutation({
            query: (data) => ({
                url: `/favorites/add`,
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ["Favorites"],
        }),

        fetchFavorites: builder.query({
            query: () => `/favorites`,
            providesTags: ["Favorites"],
        }),

        deleteFavorite: builder.mutation({
            query: (id) => ({
                url: `/favorites/remove/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ["Favorites"],
        }),

        clearFavorite: builder.mutation({
            query: () => ({
                url: `/favorites/clear`,
                method: 'DELETE',
            }),
            invalidatesTags: ["Favorites"],
        }),

        getCountFavorites: builder.query({
            query: () => `/favorites/count`,
            providesTags: ["Favorites"],
        }),

        checkFavorites: builder.query({
            query: (id) => `/favorites/check/${id}`,
            providesTags: ["Favorites"],
        }),

        fetchFavoritesByUserId: builder.query({
            query: (id) => `/favorites/users/${id}`,
            providesTags: ["Favorites"],
        }),

        fetchFavoritesByCategoryId: builder.query({
            query: (id) => `/favorites/by-categoryId/${id}`,
            providesTags: ["Favorites"],
        }),

    }),
});

export const {
    useCreateFavoriteMutation,
    useFetchFavoritesQuery,
    useClearFavoriteMutation,
    useDeleteFavoriteMutation,
    useGetCountFavoritesQuery,
    useFetchFavoritesByUserIdQuery,
    useFetchFavoritesByCategoryIdQuery,
    useCheckFavoritesQuery
} = favoriteApi;
