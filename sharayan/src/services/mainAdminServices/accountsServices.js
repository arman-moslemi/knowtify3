import axios from "axios";
import Cookies from 'universal-cookie';

const cookies = new Cookies();

const SERVER_URL = "https://admin.knowtify.ir/api/Admins";

const token = cookies.get('token');  // Get the token once

// ✅ Get all Accounts
export const getAllAccounts = () => {
    const url = `${SERVER_URL}/GetAccountTypes`;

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

// ✅ Add a new Account
export const createAccount = (accountData) => {
    const url = `${SERVER_URL}/CreateAccount`;

    return axios.post(
        url,
        accountData,
        {
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            }
        }
    );
};

// ✅ Delete an Account by ID
export const deleteAccount = (accountId) => {
    const url = `${SERVER_URL}/DeleteAccount/${accountId}`;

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

// ✅ Edit (update) an Account
export const updateAccount = (updatedData) => {
    const url = `${SERVER_URL}/UpdateAccount`;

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