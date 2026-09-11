/**
 * TrainService API Service
 * Dinajpur Smart City Platform
 */
import { apiClient } from '../../../services/apiClient';

export const getTrainServices = async (params = {}) => {
    return await apiClient.get('/train-services', { params });
};

export const getTrainServiceById = async (id) => {
    return await apiClient.get(`/train-services/${id}`);
};

export const createTrainService = async (data) => {
    return await apiClient.post('/train-services', data);
};

export const updateTrainService = async (id, data) => {
    return await apiClient.put(`/train-services/${id}`, data);
};

export const deleteTrainService = async (id) => {
    return await apiClient.delete(`/train-services/${id}`);
};
