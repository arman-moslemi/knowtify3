import { createSlice, nanoid, createAsyncThunk, current } from "@reduxjs/toolkit";
import { getAllAdmins, createAdmin, deleteAdmin, updateAdmin, updateAccessAdminService } from "../../services/mainAdminServices/adminsServices";

const initialState = {
    admins: [],
    status: "idle",
    error: null,
}

export const fetchAdmins = createAsyncThunk(
    "/admins/fetchAdmins",
    async (thunkAPI) => {
        try {
            const response = await getAllAdmins();
            return response.data.data;
        } catch (err) {
            return thunkAPI.rejectWithValue(
                err.response?.data?.message || err.message
            );
        }
    }
);

export const addNewAdmin = createAsyncThunk(
    "/admins/addNewAdmin",
    async (initialAdmin) => {
            const response = await createAdmin(initialAdmin);
            return response.data.data.data;
    }
);

export const deleteApiAdmin = createAsyncThunk(
    "/admins/deleteApiAdmin",
    async (initialAdminId) => {
        await deleteAdmin(initialAdminId);
        return initialAdminId;
    });

export const updateApiAdmin = createAsyncThunk(
    "/admins/updateApiAdmin",
    async (initialAdmin) => {
        await updateAdmin(initialAdmin);
        return initialAdmin;
    }
);

export const updateApiAccessAdmin = createAsyncThunk(
    "/admins/updateApiAccessAdmin",
    async (initialAdmin) => {
        await updateAccessAdminService(initialAdmin);
        return initialAdmin;
    }
);

const adminsSlice = createSlice({
    name: "admins",
    initialState: initialState,
    reducers: {
        adminAdd: {
            reducer(state,action) {
                state.admins.push(action.payload);
            },
            prepare(fullName,userName,password,phoneNumber,email) {
                return {
                    payload: {
                        id: nanoid(),fullName,userName,password,phoneNumber,email,
                    },
                };

            },
        },
        adminUpdate:(state,action) => {
            const { id, fullName, userName, password, phoneNumber, email } = action.payload;
            const existingAdmin = state.admins.find((admin) => admin.id === id);
            if (existingAdmin) {
                existingAdmin.fullName = fullName;
                existingAdmin.userName = userName;
                existingAdmin.password = password;
                existingAdmin.phoneNumber = phoneNumber;
                existingAdmin.email = email;
            }
        },
        adminDelete:(state,action) => {
            const {id} = action.payload;
            state.admins = state.admins.filter((admin) => admin.id !== id);
        }

    },
    extraReducers: (builder) => {
            builder
               .addCase(fetchAdmins.pending, (state,action) => {
                    state.status = "loading";
    
               })
               .addCase(fetchAdmins.fulfilled, (state, action) => {
                    state.status = "completed";
                    state.admins = action.payload;
    
               })
               .addCase(fetchAdmins.rejected, (state, action) => {
                    state.status = "failed"; 
                    state.error = action.error.message; 
               })
               .addCase(deleteApiAdmin.fulfilled, (state, action) => {
                    state.admins = state.admins.filter((admin) => admin.id !== action.payload);
               })
               .addCase(updateApiAdmin.fulfilled, (state, action) => {
                    const {id} = action.payload;
                    const updatedAdminIndex = state.admins.findIndex((blog) => blog.id === id);
                    state.admins[updatedAdminIndex] = action.payload;
               })
               // ✅ NEW: Update Access
            .addCase(updateApiAccessAdmin.fulfilled, (state, action) => {
                const { id } = action.payload;
                const updatedAdminIndex = state.admins.findIndex((admin) => admin.id === id);
                if (updatedAdminIndex !== -1) {
                    state.admins[updatedAdminIndex] = action.payload;
                }
            })
               .addCase(addNewAdmin.fulfilled, (state, action) => {
                    state.admins = action.payload; 
               });
            
    
        },
});

export const selectAllAdmins = state => state.admins.admins;
export const selectAdminById = (state, adminId) =>
    state.admins.admins.find((admin) => admin.id === adminId);

export const { adminUpdate, adminDelete, adminAdd } = adminsSlice.actions;
export default adminsSlice.reducer;