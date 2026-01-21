import { API_ENDPOINTS, API_TAGS } from "@config/constants/api-constants";
import { API_ROOT } from "@config/global-vars";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { getAuthToken } from "../utils/auth-storage";

export const gallerieApi = createApi({
    reducerPath: "gallerieApi",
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
    tagTypes: [API_TAGS.GALLERIES],
    endpoints: (builder) => ({
        // Créer une galerie
        createGallerie: builder.mutation({
            query: (payload) => ({
                url: API_ENDPOINTS.galleries,
                method: "POST",
                body: payload,
            }),
            invalidatesTags: [API_TAGS.GALLERIES],
        }),

        // Récupérer toutes les galeries pour un produit
        fetchGalleries: builder.query({
            query: (id) => `${API_ENDPOINTS.galleries}/product/${id}`,
            providesTags: [API_TAGS.GALLERIES],
        }),

        // Récupérer une galerie par ID
        fetchGallerie: builder.query({
            query: (id) => `${API_ENDPOINTS.galleries}/${id}`,
            providesTags: [API_TAGS.GALLERIES],
        }),

        // Supprimer une galerie
        deleteGallerie: builder.mutation({
            query: (id) => ({
                url: `${API_ENDPOINTS.galleries}/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: [API_TAGS.GALLERIES],
        }),
    }),
});

export const {
    useCreateGallerieMutation,
    useFetchGalleriesQuery,
    useFetchGallerieQuery,
    useDeleteGallerieMutation
} = gallerieApi;
