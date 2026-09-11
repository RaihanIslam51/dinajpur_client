/**
 * FireService / Emergency Service API Client Helper
 * Dinajpur Smart City Platform
 */
import { apiClient } from '../../../services/apiClient';

export const getFireServices = async (params = {}) => {
    return await apiClient.get('/fire-services', { params });
};

export const getFireServiceById = async (id) => {
    return await apiClient.get(`/fire-services/${id}`);
};

export const createFireService = async (data) => {
    return await apiClient.post('/fire-services', data);
};

export const updateFireService = async (id, data) => {
    return await apiClient.put(`/fire-services/${id}`, data);
};

export const deleteFireService = async (id) => {
    return await apiClient.delete(`/fire-services/${id}`);
};
