import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../features/CounterSlice"
import nameReducer from "../features/NameSlice"

export const store=configureStore({
    reducer:{
    counter:counterReducer,
    name:nameReducer

    }
})