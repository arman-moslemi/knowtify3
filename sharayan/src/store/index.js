import { configureStore } from "@reduxjs/toolkit";
import usersReducer from "../reducers/mainAdminReducers/usersSlice";
import adminsReducer from "../reducers/mainAdminReducers/adminsSlice"


export const store = configureStore({
    reducer: {
        users: usersReducer,
        admins: adminsReducer,
    }

});