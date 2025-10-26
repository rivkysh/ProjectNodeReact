

import apiSlice from "../../app/appSlice"

const BasketApiSlice = apiSlice.injectEndpoints({
    endpoints: (build) => ({
        getAllBasket: build.query({
            query: (token) => ({
                url: "api/basket/getAllBasket",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                }
            }),
            providesTags: ["basket"]
        }),
        addToBasket: build.mutation({
            query: ({ id, token }) => ({
                url: "api/basket/addToBasket",
                method: "POST",
                body: { id },
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                }
            }),
            invalidatesTags: ["basket"]
        }),
        deleteBasket: build.mutation({
            query: ({ id, token }) => ({
                url: "api/basket/deleteBasket",
                method: "DELETE",
                body: { id },
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                }
            }),
            invalidatesTags: ["basket"]
        }),
        updateCount: build.mutation({
            query: ({ id, tav, token }) => ({
                url: "api/basket/updateCount",
                method: "POST",
                body: { id, tav, token },
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                }
            }),
            invalidatesTags: ["basket"]
        }),
        clearBasket: build.mutation({
            query: ({id,token}) => ({
                url: "api/basket/claerBasket",
                method: "DELETE",
                body: {id},
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                }
            }),
            invalidatesTags: ["basket"]
        }),
    })
})
export const { useGetAllBasketQuery, useAddToBasketMutation, useDeleteBasketMutation, useClearBasketMutation, useUpdateCountMutation } = BasketApiSlice;
