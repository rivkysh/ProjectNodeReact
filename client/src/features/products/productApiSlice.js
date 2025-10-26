
import apiSlice from "../../app/appSlice"
import { getOneProduct } from "./productCommponents/GetOneProduct";

const productApiSlice = apiSlice.injectEndpoints({
    endpoints: (build) => ({
        getAllProduct: build.query({
            query: () => ({
                url: "api/products/getAllProduct"
            }),
            providesTags: ["api/products/getAllProduct"]

        }),
        addProduct: build.mutation({
            query: (productsData) => ({
                url: "api/products/addProduct",
                method: "POST",
                body: productsData
            }),
            invalidatesTags: ["api/products/getAllProduct"]

        }),
        deletProduct: build.mutation({
            query: (id) => ({
                url:`api/products/deletProduct/${id}`,
                method: "DELETE"
               
            }),
             invalidatesTags: ["api/products/getAllProduct"]
        }),
        updateProduct: build.mutation({
            query: ({id,...productsData}) => ({
                url: `api/products/updateProduct/${id}`,
                method: "PUT",
                body: productsData
            }),
             invalidatesTags: ["api/products/getAllProduct"]
        }),
           getOneProduct: build.query({
            query: (id) => ({
                url: `api/products/getOneProduct/${id}`
            })
        }),
    })
})
export const {useGetAllProductQuery,useAddProductMutation,useDeletProductMutation,useUpdateProductMutation,useGetOneProductQuery } = productApiSlice;
