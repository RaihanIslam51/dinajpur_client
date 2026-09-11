/**
 * CourierService API Service
 * Dinajpur Smart City Platform
 */
import { apiClient } from '../../../services/apiClient';

export const getCourierServices = async (params = {}) => {
    return await apiClient.get('/courier-services', { params });
};

export const getCourierServiceById = async (id) => {
    return await apiClient.get(`/courier-services/${id}`);
};

export const createCourierService = async (data) => {
    return await apiClient.post('/courier-services', data);
};

export const updateCourierService = async (id, data) => {
    return await apiClient.put(`/courier-services/${id}`, data);
};

export const deleteCourierService = async (id) => {
    return await apiClient.delete(`/courier-services/${id}`);
};
