/**
 * Restaurant API Service
 */
import apiClient from '../../../services/apiClient';

export const getRestaurants = async (params = {}) => {
    return await apiClient.get('/restaurants', { params });
};

export const getRestaurantById = async (id) => {
    return await apiClient.get(`/restaurants/${id}`);
};

export const createRestaurant = async (data) => {
    return await apiClient.post('/restaurants', data);
};

export const updateRestaurant = async (id, data) => {
    return await apiClient.put(`/restaurants/${id}`, data);
};

export const deleteRestaurant = async (id) => {
    return await apiClient.delete(`/restaurants/${id}`);
};
