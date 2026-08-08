import axios from 'axios';

export const apiClient = axios.create({
    baseURL: 'http://localhost:5034/api', // Replace with your actual API base URL
});

//hola te amo mucho mi amor