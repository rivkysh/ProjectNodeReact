import apiSlice from "../../app/appSlice";

const UserApiSlice = apiSlice.injectEndpoints({
    endpoints: (build) => ({
        register: build.mutation({
            query: (registerUser) => ({
                url: "api/auth/register",
                method: "POST",
                body: registerUser
            })
        }),
        login: build.mutation({
            query: (loginData) => ({
                url: "api/auth/login",
                method: "POST",
                body: loginData
            })
        })
    })
})
export const { useRegisterMutation, useLoginMutation } = UserApiSlice

