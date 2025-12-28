import { configureStore } from "@reduxjs/toolkit";
import movieReducer from "../features/movieList";

export const store=configureStore({
    reducer:{
        movies:movieReducer
    }
})

