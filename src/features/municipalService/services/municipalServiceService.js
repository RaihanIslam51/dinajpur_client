/**
 * MunicipalService API Service
 */
import apiClient from '../../../services/apiClient';

export const getMunicipalServices = async (params = {}) => {
    return await apiClient.get('/municipal-services', { params });
};

export const getMunicipalServiceById = async (id) => {
    return await apiClient.get(`/municipal-services/${id}`);
};

export const createMunicipalService = async (data) => {
    return await apiClient.post('/municipal-services', data);
};

export const updateMunicipalService = async (id, data) => {
    return await apiClient.put(`/municipal-services/${id}`, data);
};

export const deleteMunicipalService = async (id) => {
    return await apiClient.delete(`/municipal-services/${id}`);
};
