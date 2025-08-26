import { configureStore } from "@reduxjs/toolkit";
import usersReducer from "../reducers/mainAdminReducers/usersSlice";
import adminsReducer from "../reducers/mainAdminReducers/adminsSlice";
import accountsReducer from "../reducers/mainAdminReducers/accountsSlice";
import accountsUsersReducer from "../reducers/mainAdminReducers/accountsUsersSlice";


export const store = configureStore({
    reducer: {
        users: usersReducer,
        admins: adminsReducer,
        accounts: accountsReducer,
        accountsUsers: accountsUsersReducer,
    }

});