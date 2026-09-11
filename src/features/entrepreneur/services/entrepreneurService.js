/**
 * Entrepreneur API Service
 * Dinajpur Smart City Platform
 */
import { apiClient } from '../../../services/apiClient';

export const getEntrepreneurs = async (params = {}) => {
    return await apiClient.get('/entrepreneurs', { params });
};

export const getEntrepreneurById = async (id) => {
    return await apiClient.get(`/entrepreneurs/${id}`);
};

export const createEntrepreneur = async (data) => {
    return await apiClient.post('/entrepreneurs', data);
};

export const updateEntrepreneur = async (id, data) => {
    return await apiClient.put(`/entrepreneurs/${id}`, data);
};

export const deleteEntrepreneur = async (id) => {
    return await apiClient.delete(`/entrepreneurs/${id}`);
};
