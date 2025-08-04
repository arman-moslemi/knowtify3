import { createSlice, nanoid, createAsyncThunk } from "@reduxjs/toolkit";
import { getAllUsers } from "../../services/mainAdminServices/usersServices";

const initialState = {
    users: [],
    status: "idle",
    error: null,
};

export const fetchUsers = createAsyncThunk(
    "/users/fetchUsers",
    async (sortByLeftDaysValue, thunkAPI) => {
        try {
            const response = await getAllUsers(sortByLeftDaysValue);
            return response.data;
        } catch (err) {
            return thunkAPI.rejectWithValue(
                err.response?.data?.message || err.message
            );
        }
    }
);

const usersSlice = createSlice({
    name: "users",
    initialState: initialState,
    reducers: {
        userUpdate:(state,action) => {
            const { id, fullName, company, phoneNumber, email } = action.payload;
            const existingUser = state.users.find((user) => user.id === id);
            if (existingUser) {
                existingUser.fullName = fullName;
                existingUser.company = company;
                existingUser.phoneNumber = phoneNumber;
                existingUser.email = email;
            }
        },
        userDelete:(state,action) => {
            const {id} = action.payload;
            state.users = state.users.filter((user) => user.id !== id);
        }

    },
    extraReducers: (builder) => {
        builder
           .addCase(fetchUsers.pending, (state,action) => {
                state.status = "loading";

           })
           .addCase(fetchUsers.fulfilled, (state, action) => {
                state.status = "completed";
                state.users = action.payload;

           })
           .addCase(fetchUsers.rejected, (state, action) => {
                state.status = "failed"; 
                state.error = action.error.message; 
           });

    },
});

export const selectAllUsers = state => state.users.users;
export const selectUserById = (state, userId) =>
    state.users.users.find((user) => user.id === userId);

export const { userUpdate, userDelete } = usersSlice.actions;
export default usersSlice.reducer;