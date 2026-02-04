import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import authService, { LoginRequest, RegisterRequest } from '../src/services/authService';
import userService from '../src/services/userService';

// Define User Interface matching Backend/Service
export interface User {
    id: string;
    email: string;
    fullName: string;
    address: string;
    phoneNumber?: string;
    avatar?: string;
}

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    login: (data: LoginRequest) => Promise<void>;
    googleLogin: (idToken: string) => Promise<void>;
    register: (data: RegisterRequest) => Promise<void>;
    logout: () => void;
    isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    // Check for saved token on mount and fetch profile
    useEffect(() => {
        const initAuth = async () => {
            const token = localStorage.getItem('token');
            if (token) {
                try {
                    // Start Loading
                    // Verify token by fetching profile
                    const profile = await userService.getProfile();
                    setUser(profile);
                } catch (error) {
                    console.error("Failed to fetch user profile", error);
                    // Token might be invalid/expired
                    localStorage.removeItem('token');
                    setUser(null);
                }
            }
            setIsLoading(false);
        };
        initAuth();
    }, []);

    const login = async (data: LoginRequest) => {
        setIsLoading(true);
        try {
            const response = await authService.login(data);
            localStorage.setItem('token', response.token);
            // After login, we can use the response info or fetch profile
            setUser({
                id: response.id,
                email: response.email,
                fullName: response.fullName,
                address: '', // Response might not have address, fetch profile if needed or accept partial
                phoneNumber: ''
            });
        } catch (error) {
            console.error("Login failed", error);
            throw error; // Re-throw to let Component handle UI error
        } finally {
            setIsLoading(false);
        }
    };

    const register = async (data: RegisterRequest) => {
        setIsLoading(true);
        try {
            const response = await authService.register(data);
            localStorage.setItem('token', response.token);
            setUser({
                id: response.id,
                email: response.email,
                fullName: response.fullName,
                address: data.address,
                phoneNumber: ''
            });
        } catch (error) {
            console.error("Register failed", error);
            throw error;
        } finally {
            setIsLoading(false);
        }
    };

    const googleLogin = async (idToken: string) => {
        setIsLoading(true);
        try {
            const response = await authService.googleLogin(idToken);
            localStorage.setItem('token', response.token);
            setUser({
                id: response.id,
                email: response.email,
                fullName: response.fullName,
                address: '',
                phoneNumber: ''
            });
        } catch (error) {
            console.error("Google Login failed", error);
            throw error;
        } finally {
            setIsLoading(false);
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('token');
    };

    return (
        <AuthContext.Provider value={{
            user,
            isAuthenticated: !!user,
            login,
            googleLogin,
            register,
            logout,
            isLoading
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
