import { configureStore } from '@reduxjs/toolkit'
import apiSlice from "../app/appSlice"
import UserSlice from "../features/user/UserSlice"

const store = configureStore({
  reducer: {
    user: UserSlice,
    [apiSlice.reducerPath]: apiSlice.reducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlice.middleware),
  devTools: true
})

export default store 