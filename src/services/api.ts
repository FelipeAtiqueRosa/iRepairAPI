import axios from 'axios';

    export const api = axios.create({
        baseURL: 'https://trainee.fidelis.workers.dev/api',
        withCredentials: true,
        headers: {
            'Authorization': '62763076-b89a-4e03-9417-e7d95be4765f',
            'Content-Type': 'application/json',
        },
    });