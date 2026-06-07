import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:3000/api/auth',
    withCredentials: true
});

export async function register(username, email, password) {
    try {
        const response = await api.post('/register', { username, email, password });
        return response.data;
    } catch (error) {
        console.error('Registration error:', error);
        throw error;
    }
}

export async function login(email, password) {
    try {
        const response = await api.post('/login', { email, password });
        return response.data;
    } catch (error) {
        console.error('Login error:', error);
        throw error;
    }
}

export async function logout() {
    try {
        const response = await api.post('/logout');
        return response.data;
    } catch (error) {
        console.error('Logout error:', error);
        throw error;
    }
}

export async function getUser() {
    try {
        const response = await api.get('/getUser');
        return response.data;
    } catch (error) {
        console.error('Get current user error:', error);
        throw error;
    }

}
