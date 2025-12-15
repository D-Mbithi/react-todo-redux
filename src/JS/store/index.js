// Global store
import { configureStore } from '@reduxjs/toolkit';
import todoSlice from "./slice/todoSlice.js";

const store = configureStore({
    reducer: {
        todos: todoSlice
    }
});

export default store;