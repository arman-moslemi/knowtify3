import { createSlice, nanoid, createAsyncThunk } from "@reduxjs/toolkit";
import { getAllAccountsUsers, deleteAccountsUser, updateAccountsUser } from "../../services/mainAdminServices/accountsUsersServices";

const initialState = {
    accountsUsers: [],
    status: "idle",
    error: null,
};

export const fetchAccountsUsers = createAsyncThunk(
    "/accountsUsers/fetchAccountsUsers",
    async (type, thunkAPI) => {
        try {
            const response = await getAllAccountsUsers(type);
            return response.data;
        } catch (err) {
            return thunkAPI.rejectWithValue(
                err.response?.data?.message || err.message
            );
        }
    }
);

export const deleteApiAccountsUser = createAsyncThunk(
    "/accountsUsers/deleteApiAccountsUser",
    async (initialUserId) => {
        await deleteAccountsUser(initialUserId);
        return initialUserId;
    });

export const updateApiAccountsUser = createAsyncThunk(
  "/accountsUsers/updateApiAccountsUser",
  async ({ id, user }) => {
    const updatedFields = await updateAccountsUser(id, user); // returns only changes
    return { id, ...updatedFields };
  }
);


const accountsUsersSlice = createSlice({
    name: "accountsUsers",
    initialState: initialState,
    reducers: {
        userUpdate: (state, action) => {
            const { id, fullName, company, phoneNumber, email } = action.payload;
            const existingUser = state.users.find((user) => user.id === id);
            if (existingUser) {
                existingUser.fullName = fullName;
                existingUser.company = company;
                existingUser.phoneNumber = phoneNumber;
                existingUser.email = email;
            }
        },
        userDelete: (state, action) => {
            const { id } = action.payload;
            state.users = state.users.filter((user) => user.id !== id);
        }

    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchAccountsUsers.pending, (state, action) => {
                state.status = "loading";

            })
            .addCase(fetchAccountsUsers.fulfilled, (state, action) => {
                state.status = "completed";
                state.accountsUsers = action.payload;

            })
            .addCase(fetchAccountsUsers.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message;
            })
            .addCase(deleteApiAccountsUser.fulfilled, (state, action) => {
                state.accountsUsers = state.accountsUsers.filter((user) => user.id !== action.payload);
            })
            .addCase(updateApiAccountsUser.fulfilled, (state, action) => {
                const { id, ...changes } = action.payload;
                const index = state.accountsUsers.findIndex((u) => u.id === id);
                if (index !== -1) {
                    state.accountsUsers[index] = {
                        ...state.accountsUsers[index], // keep old fields
                        ...changes             // apply changes
                    };
                }
            });

    },
});

export const selectAllAccountsUsers = state => state.accountsUsers.accountsUsers;
export const selectAccountsUserById = (state, userId) =>
  state.accountsUsers.accountsUsers?.find?.((user) => user.id === userId) || null;

export const { userUpdate, userDelete } = accountsUsersSlice.actions;
export default accountsUsersSlice.reducer;