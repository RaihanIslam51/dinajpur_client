/**
 * ElectricityOffice API Service
 * Dinajpur Smart City Platform
 */
import { apiClient } from '../../../services/apiClient';

export const getElectricityOffices = async (params = {}) => {
    return await apiClient.get('/electricity-offices', { params });
};

export const getElectricityOfficeById = async (id) => {
    return await apiClient.get(`/electricity-offices/${id}`);
};

export const createElectricityOffice = async (data) => {
    return await apiClient.post('/electricity-offices', data);
};

export const updateElectricityOffice = async (id, data) => {
    return await apiClient.put(`/electricity-offices/${id}`, data);
};

export const deleteElectricityOffice = async (id) => {
    return await apiClient.delete(`/electricity-offices/${id}`);
};
