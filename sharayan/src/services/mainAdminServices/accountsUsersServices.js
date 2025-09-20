import axios from "axios";
import Cookies from 'universal-cookie';

const cookies = new Cookies();

const SERVER_URL = "https://admin.knowtify.ir/api/Admins";

const token = cookies.get('token');  // Get the token once

// ✅ Get all AccountsUsers
export const getAllAccountsUsers = (type) => {
    const url = `${SERVER_URL}/GetAccountsUsers?AccountType=${type}`;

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

// ✅ Add a new AccountsUsers
export const createAccountsUser = (createData) => {
    const url = `${SERVER_URL}/CreateAccount`;

    return axios.post(
        url,
        createData,
        {
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            }
        }
    );
};

// ✅ Delete an AccountsUser by ID
export const deleteAccountsUser = (deleteId) => {
    const url = `${SERVER_URL}/DeleteAccountsUser?UserId=${deleteId}`;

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

// ✅ Edit (update) an AccountsUser
export const updateAccountsUser = (id, updatedData) => {
    const url = `${SERVER_URL}/UpdateAccountsUser?userId=${id}`;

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