import { configureStore } from "@reduxjs/toolkit";
import navReducer from "./slices/navSlice";
import quizReducer from "./slices/quizSlice";
import authReducer from "./slices/authSlice";

export const store = configureStore({
    reducer: {
        nav: navReducer,
        quiz: quizReducer,
        auth: authReducer,
    }
})