// ========================= src/redux/features/products/productsApi.js (نهائي) =========================
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { getBaseUrl } from "../../../utils/baseURL";

const productsApi = createApi({
  reducerPath: "productsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: `${getBaseUrl()}/api/products`,
    credentials: "include",
  }),
  tagTypes: ["Product", "ProductList"],
  endpoints: (builder) => ({
    fetchAllProducts: builder.query({
      query: ({
        category,
        roasterName,
        minPrice,
        maxPrice,
        search,
        sort = "createdAt:desc",
        page = 1,
        limit = 10,
      } = {}) => {
        const params = new URLSearchParams();

        params.append("page", String(page));
        params.append("limit", String(limit));
        params.append("sort", sort);

        if (category && category !== "الكل" && category !== "all") {
          params.append("category", category);
        }

        if (roasterName && roasterName !== "الكل" && roasterName !== "all") {
          params.append("roasterName", roasterName);
        }

        if (minPrice !== undefined && minPrice !== null && minPrice !== "") {
          params.append("minPrice", String(minPrice));
        }

        if (maxPrice !== undefined && maxPrice !== null && maxPrice !== "") {
          params.append("maxPrice", String(maxPrice));
        }

        if (search && search.trim()) {
          params.append("search", search.trim());
        }

        return `/?${params.toString()}`;
      },
      transformResponse: (response) => ({
        products: response?.products || [],
        totalPages: response?.totalPages || 1,
        totalProducts: response?.totalProducts || 0,
      }),
      providesTags: (result) =>
        result?.products
          ? [
              ...result.products.map(({ _id }) => ({
                type: "Product",
                id: _id,
              })),
              "ProductList",
            ]
          : ["ProductList"],
    }),

    fetchProductById: builder.query({
      query: (id) => `/product/${id}`,
      transformResponse: (response) => {
        if (!response?.product) {
          throw new Error("المنتج غير موجود");
        }

        const { product } = response;

        return {
          _id: product._id,
          name: product.name,
          category: product.category,
          size: product.size || "",
          price: product.price,
          oldPrice: product.oldPrice || "",
          description: product.description,
          image: Array.isArray(product.image) ? product.image : [product.image],
          author: product.author,
          weightGrams: product.weightGrams || "",
          roasterName: product.roasterName || "",
          inStock: product.inStock,
          stockQty: product.stockQty,
        };
      },
      providesTags: (result, error, id) => [{ type: "Product", id }],
    }),

    fetchRelatedProducts: builder.query({
      query: (id) => `/related/${id}`,
      providesTags: (result, error, id) => [
        { type: "Product", id },
        "ProductList",
      ],
    }),

    addProduct: builder.mutation({
      query: (newProduct) => ({
        url: "/create-product",
        method: "POST",
        body: newProduct,
      }),
      invalidatesTags: ["ProductList"],
    }),

    updateProduct: builder.mutation({
      query: ({ id, body, formData }) => ({
        url: `/update-product/${id}`,
        method: "PATCH",
        body: body || formData,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: "Product", id },
        "ProductList",
      ],
    }),

    deleteProduct: builder.mutation({
      query: (id) => ({
        url: `/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (result, error, id) => [
        { type: "Product", id },
        "ProductList",
      ],
    }),

    searchProducts: builder.query({
      query: (searchTerm) => `/search?q=${encodeURIComponent(searchTerm)}`,
      transformResponse: (response) =>
        Array.isArray(response)
          ? response.map((product) => ({
              ...product,
              image: Array.isArray(product.image)
                ? product.image
                : [product.image],
            }))
          : [],
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ _id }) => ({
                type: "Product",
                id: _id,
              })),
              "ProductList",
            ]
          : ["ProductList"],
    }),

    fetchBestSellingProducts: builder.query({
      query: (limit = 4) => `/best-selling?limit=${limit}`,
      providesTags: ["ProductList"],
    }),
  }),
});

export const {
  useFetchAllProductsQuery,
  useLazyFetchAllProductsQuery,
  useFetchProductByIdQuery,
  useLazyFetchProductByIdQuery,
  useAddProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
  useFetchRelatedProductsQuery,
  useSearchProductsQuery,
  useLazySearchProductsQuery,
  useFetchBestSellingProductsQuery,
} = productsApi;

export default productsApi;