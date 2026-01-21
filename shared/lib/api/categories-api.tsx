import { API_ROOT } from "@config/global-vars";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { getAuthToken } from "../utils/auth-storage";


type Id = string | number;

type PaginationParams = {
  page?: number;
  limit?: number;
};

type Category = {
  id: Id;
  name: string;
  slug: string;
  [k: string]: unknown;
};

// type CategoriesResponse = Category[];

type PaginatedCategoriesResponse = {
  data: Category[];
  meta?: { total: number; page: number; limit: number };
};

type CategoryWithProducts = Category & {
  products?: Array<{ id: Id; name: string;[k: string]: unknown }>;
};

type CategoriesWithProductsResponse = {
  data: CategoryWithProducts[];
  meta?: { total: number; page: number; limit: number };
};

type CreateCategoryDto = Partial<Category>;
type UpdateCategoryDto = CreateCategoryDto & { id: Id };

// Tag local
const CATEGORY_TAG = "Categories";

export const categoriesApi = createApi({
  reducerPath: "categoriesApi",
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
  tagTypes: [CATEGORY_TAG],
  endpoints: (builder) => ({
    /** Créer une catégorie */
    createCategories: builder.mutation<unknown, CreateCategoryDto>({
      query: (payload) => ({
        url: "/categories",
        method: "POST",
        body: payload,
      }),
      invalidatesTags: [CATEGORY_TAG],
    }),

    /** Récupérer toutes les catégories */
    fetchCategories: builder.query<any, void>({
      query: () => "/categories/all",
      providesTags: [CATEGORY_TAG],
    }),

    /** Récupérer les catégories actives (paginées) */
    getActiveCategories: builder.query<PaginatedCategoriesResponse, PaginationParams>({
      query: ({ page = 1, limit = 10 }: PaginationParams = {}) => ({
        url: "/categories",
        params: { page, limit },
      }),
      providesTags: [CATEGORY_TAG],
    }),

    /** Récupérer les catégories avec produits (paginées) */
    getCategoriesWithProducts: builder.query<CategoriesWithProductsResponse, PaginationParams>({
      query: ({ page = 1, limit = 10 }: PaginationParams = {}) => ({
        url: "/categories/with-products",
        params: { page, limit },
      }),
      providesTags: [CATEGORY_TAG],
    }),

    /** Récupérer une catégorie par ID */
    fetchCategorie: builder.query<Category, Id>({
      query: (id: Id) => `/categories/${id}`,
      providesTags: [CATEGORY_TAG]
    }),

    /** Mettre à jour une catégorie */
    updateCategories: builder.mutation<unknown, UpdateCategoryDto>({
      query: (payload) => ({
        url: `/categories/${payload.id}`,
        method: "PUT",
        body: payload,
      }),
      invalidatesTags: [CATEGORY_TAG],
    }),

    /** Supprimer une catégorie */
    deleteCategories: builder.mutation<unknown, Id>({
      query: (id: Id) => ({
        url: `/categories/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [CATEGORY_TAG],
    }),

    /** Statistiques des catégories */
    fetchCategorieStats: builder.query<unknown, void>({
      query: () => "/categories/stats",
      providesTags: [CATEGORY_TAG],
    }),
  }),
});

export const {
  useCreateCategoriesMutation,
  useFetchCategoriesQuery,
  useGetActiveCategoriesQuery,
  useGetCategoriesWithProductsQuery,
  useFetchCategorieQuery,
  useUpdateCategoriesMutation,
  useDeleteCategoriesMutation,
  useFetchCategorieStatsQuery,
} = categoriesApi;
