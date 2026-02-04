import axiosClient from '../api/axiosClient';

export interface UserProfile {
    id: string;
    email: string;
    fullName: string;
    address: string;
    phoneNumber: string;
}

export interface UpdateProfileRequest {
    fullName: string;
    address: string;
    phoneNumber: string;
}

const userService = {
    getProfile: (): Promise<UserProfile> => {
        return axiosClient.get('/profile');
    },
    updateProfile: (data: UpdateProfileRequest): Promise<UserProfile> => {
        return axiosClient.put('/profile', data);
    }
};

export default userService;
