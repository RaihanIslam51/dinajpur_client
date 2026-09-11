/**
 * BloodService API Service
 */
import apiClient from '../../services/apiClient';

export const getBloodServices = async () => {
    return await apiClient.get('/bloodServices');
};

export const getBloodServiceById = async (id) => {
    return await apiClient.get(`/bloodServices/${id}`);
};

export const createBloodService = async (data) => {
    return await apiClient.post('/bloodServices', data);
};
