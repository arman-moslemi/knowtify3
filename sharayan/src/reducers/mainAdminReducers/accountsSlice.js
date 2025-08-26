import { createSlice, nanoid, createAsyncThunk, current } from "@reduxjs/toolkit";
import { getAllAccounts, createAccount, deleteAccount, updateAccount } from "../../services/mainAdminServices/accountsServices";

const initialState = {
    accounts: [],
    status: "idle",
    error: null,
}


export const fetchAccounts = createAsyncThunk('accounts/fetchAccounts', async () => {
  const res = await getAllAccounts(); // 👈 adjust URL to your backend endpoint
  return res.data;
});

export const addNewAccount = createAsyncThunk(
    "/accounts/addNewAccount",
    async (initialAccount) => {
            const response = await createAccount(initialAccount);
            return response.data.data.data;
    }
);

export const deleteApiAccount = createAsyncThunk(
    "/accounts/deleteApiAccount",
    async (initialAccountId) => {
        await deleteAccount(initialAccountId);
        return initialAccountId;
    });

export const updateApiAccount = createAsyncThunk(
    "/accounts/updateApiAccount",
    async (initialAccount) => {
        await updateAccount(initialAccount);
        return initialAccount;
    }
);

const accountsSlice = createSlice({
    name: "accounts",
    initialState: initialState,
    reducers: {
        accountAdd: {
            reducer(state,action) {
                state.accounts.push(action.payload);
            },
            prepare(fullName,userName,password,phoneNumber,email) {
                return {
                    payload: {
                        id: nanoid(),fullName,userName,password,phoneNumber,email,
                    },
                };

            },
        },
        accountUpdate:(state,action) => {
            const { id, fullName, userName, password, phoneNumber, email } = action.payload;
            const existingAccount = state.accounts.find((account) => account.id === id);
            if (existingAccount) {
                existingAccount.fullName = fullName;
                existingAccount.userName = userName;
                existingAccount.password = password;
                existingAccount.phoneNumber = phoneNumber;
                existingAccount.email = email;
            }
        },
        accountDelete:(state,action) => {
            const {id} = action.payload;
            state.accounts = state.accounts.filter((account) => account.id !== id);
        }

    },
    extraReducers: (builder) => {
            builder
               .addCase(fetchAccounts.pending, (state,action) => {
                    state.status = "loading";
    
               })
               .addCase(fetchAccounts.fulfilled, (state, action) => {
                    state.status = "completed";
                    state.accounts = action.payload;
    
               })
               .addCase(fetchAccounts.rejected, (state, action) => {
                    state.status = "failed"; 
                    state.error = action.error.message; 
               })
               .addCase(deleteApiAccount.fulfilled, (state, action) => {
                    state.accounts = state.accounts.filter((account) => account.id !== action.payload);
               })
               .addCase(updateApiAccount.fulfilled, (state, action) => {
                    const {id} = action.payload;
                    const updatedAccountIndex = state.accounts.findIndex((blog) => blog.id === id);
                    state.accounts[updatedAccountIndex] = action.payload;
               })
               .addCase(addNewAccount.fulfilled, (state, action) => {
                    state.accounts = action.payload; 
               });
            
    
        },
});

export const selectAllAccounts = state => state.accounts.accounts; 
export const selectAccountById = (state, accountId) =>
    state.accounts.accounts.find((account) => account.id === accountId);

export const { accountUpdate, accountDelete, accountAdd } = accountsSlice.actions;
export default accountsSlice.reducer;