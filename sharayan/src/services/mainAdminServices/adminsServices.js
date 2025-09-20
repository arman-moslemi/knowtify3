import axios from "axios";
import Cookies from 'universal-cookie';

const cookies = new Cookies();

const SERVER_URL = "https://admin.knowtify.ir/api/Admins";

const token = cookies.get('token');  // Get the token once

// ✅ Get all admins
export const getAllAdmins = () => {
    const url = `${SERVER_URL}/GetAdmins`;

    return axios.get(
        url,
        {
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            }
        }
    );
};

// ✅ Add a new admin
export const createAdmin = (adminData) => {
    const url = `${SERVER_URL}/CreateAdmin`;

    return axios.post(
        url,
        adminData,
        {
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            }
        }
    );
};

// ✅ Delete an admin by ID
export const deleteAdmin = (adminId) => {
    const url = `${SERVER_URL}/DeleteAdmin/${adminId}`;

    return axios.delete(
        url,
        {
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            }
        }
    );
};

// ✅ Edit (update) an admin
export const updateAdmin = (updatedData) => {
    const url = `${SERVER_URL}/UpdateAdmin`;

    return axios.put(
        url,
        updatedData,
        {
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            }
        }
    );
};

// ✅ Edit (update) an admin access
export const updateAccessAdminService = (updatedData) => {
    const url = `${SERVER_URL}/AdminAccess`;

    return axios.put(
        url,
        updatedData,
        {
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            }
        }
    );
};
