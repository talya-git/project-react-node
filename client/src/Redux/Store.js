import {configureStore} from "@reduxjs/toolkit"
import apiSlice from  "./apiSlice"
import authSliceReducer from "../Redux/Auth/AuthSlice"
import basketApiSlice from "./Basket/BasketApiSlice"
const store = configureStore({
reducer:{
    auth: authSliceReducer,
    // basket:basketApiSlice,
  [apiSlice.reducerPath]: apiSlice.reducer
},
middleware: (getDefaultMiddleware) =>
getDefaultMiddleware().concat(apiSlice.middleware),
devTools:true
})
export default store