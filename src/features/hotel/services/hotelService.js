/**
 * Hotel API Service
 */
import apiClient from '../../../services/apiClient';

export const getHotels = async (params = {}) => {
    return await apiClient.get('/hotels', { params });
};

export const getHotelById = async (id) => {
    return await apiClient.get(`/hotels/${id}`);
};

export const createHotel = async (data) => {
    return await apiClient.post('/hotels', data);
};

export const updateHotel = async (id, data) => {
    return await apiClient.put(`/hotels/${id}`, data);
};

export const deleteHotel = async (id) => {
    return await apiClient.delete(`/hotels/${id}`);
};
