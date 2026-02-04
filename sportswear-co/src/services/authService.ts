import axiosClient from '../api/axiosClient';

// Types matching Backend DTOs
export interface LoginRequest {
    email: string;
    password: string;
}

export interface RegisterRequest {
    email: string;
    password: string;
    fullName: string;
    address: string;
}

export interface AuthResponse {
    id: string;
    email: string;
    fullName: string;
    token: string;
}

const authService = {
    register: (data: RegisterRequest): Promise<AuthResponse> => {
        return axiosClient.post('/auth/register', data);
    },
    login: (data: LoginRequest): Promise<AuthResponse> => {
        return axiosClient.post('/auth/login', data);
    },
    googleLogin: (idToken: string): Promise<AuthResponse> => {
        return axiosClient.post('/auth/google', { idToken });
    }
};

export default authService;
