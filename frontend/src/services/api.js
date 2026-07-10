import axios from "axios";

const API = axios.create({
    baseURL: "https://quicklink-backend-f6xy.onrender.com/api"
});

export default API;
