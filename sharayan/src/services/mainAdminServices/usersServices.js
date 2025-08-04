import axios from "axios";
import Cookies from 'universal-cookie';


const cookies = new Cookies();

const SERVER_URL = "http://localhost:5241/api/Admins";

const token = cookies.get('token');  // Get the token


export const getAllUsers = (sortByLeftDays) => {
    const url = `${SERVER_URL}/GetUsers`;
    const token = cookies.get('token');

    const requestBody = {
  "sortByLeftDays": sortByLeftDays
};

    return axios.post(
        url,
        requestBody,
        {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            }
        }
    );
};

