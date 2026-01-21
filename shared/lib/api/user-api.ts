import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { getAuthToken } from '../utils/auth-storage';
import { API_ROOT } from '@config/global-vars';

export interface User {
    id: string;
    email: string;
    firstname: string;
    lastname: string;
    phone: string;
    avatar: string | undefined;
}

export const userApi = createApi({ 
    reducerPath: 'userApi',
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
    tagTypes: ['User'],
    endpoints: (builder) => ({
        getProfile: builder.query<User, void>({
            query: () => '/users/me',
            providesTags: ['User'],
        }),

        updateUser: builder.mutation({
            query: (payload) => ({
                url: `/users/${payload.id}`,
                method: "PUT",
                body: payload,
            }),
            invalidatesTags: ["User"],
        }),
    }),
});

export const {
    useGetProfileQuery,
    useLazyGetProfileQuery,
    useUpdateUserMutation,
} = userApi;
