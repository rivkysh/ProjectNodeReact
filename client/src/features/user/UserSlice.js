import { createSlice } from "@reduxjs/toolkit"

const authInitState = {
    token: localStorage.getItem("token") || "",
    isUserLoggedIn: localStorage.getItem({token:"token",roles:"roles"}) ? true : false,
    userName: "",
}
const UserSlice = createSlice({
    name: "auth",
    initialState: authInitState,
    reducers: {
        setToken: (state, action) => {
            const token = action.payload.token
            const roles = action.payload.user.role
            const currentUser=action.payload.user._id
            state.token = token
            state.isUserLoggedIn = true
            localStorage.setItem("token", token)
            localStorage.setItem("roles", roles)
            localStorage.setItem("id", currentUser)

        },
        clearToken: (state) => {
            state.token = ""
            state.isUserLoggedIn = false
            localStorage.removeItem("token")
        }
    }
})
export const { setToken, clearToken } = UserSlice.actions
export default UserSlice.reducer