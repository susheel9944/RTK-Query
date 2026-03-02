import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const ProductList = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://api.escuelajs.co/api/v1/",
  }),
  refetchOnFocus: true,
  endpoints: (builder) => ({
    //get API // GET ALL
    getAllProduct: builder.query({
      query: () => "products?limit=10&offset=1",
    }),
    createProduct: builder.mutation({
      //post api // CREATE
      query: (newProduct) => ({
        url: "products",
        method: "post",
        body: newProduct,
      }),
    }),
    getSingleProduct: builder.query({
      //get API  // GET SINGLE
      query: (id) => `products/${id}`,
    }),
    updateProduct: builder.mutation({
      // UPDATE product put api
      query: ({ id, updateData }) => ({
        url: `products/${id}`,
        method: "put",
        body: updateData,
      }),
    }),
  }),
});

export const {
  useGetAllProductQuery,
  useCreateProductMutation,
  useGetSingleProductQuery,
  useUpdateProductMutation,
} = ProductList;
