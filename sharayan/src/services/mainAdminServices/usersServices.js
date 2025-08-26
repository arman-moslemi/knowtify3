import axios from "axios";
import Cookies from 'universal-cookie';

const cookies = new Cookies();
const SERVER_URL = "https://admin.knowtify.ir/api/Admins";

// Helper to get token
const getToken = () => cookies.get('token');

// Get all users
export const getAllUsers = (sortByLeftDays) => {
    const url = `${SERVER_URL}/GetUsers`;

    const requestBody = {
        sortByLeftDays: sortByLeftDays
    };

    return axios.post(
        url,
        requestBody,
        {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${getToken()}`,
            }
        }
    );
};

// Create a new user
export const createUser = (userData) => {
    const url = `${SERVER_URL}/CreateUser`;

    return axios.post(
        url,
        userData,
        {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${getToken()}`,
            }
        }
    );
};

// Delete a user by ID
export const deleteUser = (userId) => {
    const url = `${SERVER_URL}/DeleteUser?userId=${userId}`;

    return axios.delete(
        url,
        {
            headers: {
                Authorization: `Bearer ${getToken()}`,
            }
        }
    );
};

// Edit an existing user by ID
export const editUser = (userId, updatedData) => {
    const url = `${SERVER_URL}/UpdateUser?userId=${userId}`;

    return axios.put(
        url,
        updatedData,
        {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${getToken()}`,
            }
        }
    );
};


