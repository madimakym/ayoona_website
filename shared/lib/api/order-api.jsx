import { API_ROOT } from "@config/global-vars";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { getAuthToken } from "../utils/auth-storage";

export const orderApi = createApi({
    reducerPath: "orderApi",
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
    tagTypes: ["Order"],
    endpoints: (builder) => ({
        fetchOrders: builder.query({
            query: () => `/orders/me`,
            providesTags: ["Order"],
        }),

        fetchBestSellers: builder.query({
            query: () => `/orders/best-sellers`,
            providesTags: ["Order"],
        }),

        fetchMyOrders: builder.query({
            query: ({ page = 1, perPage = 10 } = {}) => `/orders/me?page=${page}&per_page=${perPage}`,
            providesTags: ["Order"],
        }),

        createOrder: builder.mutation({
            query: (payload) => ({
                url: "/orders",
                method: "POST",
                body: payload,
            }),
            invalidatesTags: ["Order"],
        }),

        updateOrder: builder.mutation({
            query: (payload) => ({
                url: `/orders/${payload.id}`,
                method: "PATCH",
                body: payload,
            }),
            invalidatesTags: ["Order"],
        }),

        fetchMySales: builder.query({
            query: () => `/orders/my-sales`,
            providesTags: ["Order"],
        }),

        fetchOrderById: builder.query({
            query: (id) => `/orders/${id}`,
            providesTags: (result, error, id) => [{ type: "Order", id }],
        }),

        cancelOrder: builder.mutation({
            query: (id) => ({
                url: `/orders/${id}`,
                method: "PUT",
                body: { status: "cancelled" },
            }),
            invalidatesTags: ["Order"],
        }),
    }),
});

export const {
    useFetchOrdersQuery,
    useCreateOrderMutation,
    useUpdateOrderMutation,
    useFetchMyOrdersQuery,
    useFetchMySalesQuery,
    useLazyFetchOrderByIdQuery,
    useCancelOrderMutation,
} = orderApi;
