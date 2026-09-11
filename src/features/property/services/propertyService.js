/**
 * Property API Service
 * Dinajpur Smart City Platform
 */
import { apiClient } from '../../../services/apiClient';

export const getProperties = async (params = {}) => {
    return await apiClient.get('/properties', { params });
};

export const getPropertyById = async (id) => {
    return await apiClient.get(`/properties/${id}`);
};

export const createProperty = async (data) => {
    return await apiClient.post('/properties', data);
};

export const updateProperty = async (id, data) => {
    return await apiClient.put(`/properties/${id}`, data);
};

export const deleteProperty = async (id) => {
    return await apiClient.delete(`/properties/${id}`);
};
