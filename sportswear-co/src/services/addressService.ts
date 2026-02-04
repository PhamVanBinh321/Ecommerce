import axiosClient from '../api/axiosClient';
import { Address, CreateAddressRequest } from '../../types';

const addressService = {
    getAddresses: (): Promise<Address[]> => {
        return axiosClient.get('/addresses');
    },
    createAddress: (data: CreateAddressRequest): Promise<Address> => {
        return axiosClient.post('/addresses', data);
    },
    deleteAddress: (id: string): Promise<void> => {
        return axiosClient.delete(`/addresses/${id}`);
    }
};

export default addressService;
