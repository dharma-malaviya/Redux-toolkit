import { configureStore } from "@reduxjs/toolkit";
import couunterReducer from "./features/counterSlice"

export const store = configureStore({
    reducer: {
        counter: couunterReducer
    }
})