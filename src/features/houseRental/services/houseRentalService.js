/**
 * HouseRental (বাসা ভাড়া) API Service
 */
import apiClient from '../../../services/apiClient';

export const getHouseRentals = async (params = {}) => {
    const queryStr = new URLSearchParams(params).toString();
    const url = queryStr ? `/house-rentals?${queryStr}` : '/house-rentals';
    return await apiClient.get(url);
};

export const getHouseRentalById = async (id) => {
    return await apiClient.get(`/house-rentals/${id}`);
};

export const createHouseRental = async (data) => {
    return await apiClient.post('/house-rentals', data);
};
