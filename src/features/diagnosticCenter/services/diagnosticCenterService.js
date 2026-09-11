/**
 * DiagnosticCenter API Service
 */
import apiClient from '../../../services/apiClient';

export const getDiagnosticCenters = async (params = {}) => {
    return await apiClient.get('/diagnostic-centers', { params });
};

export const getDiagnosticCenterById = async (id) => {
    return await apiClient.get(`/diagnostic-centers/${id}`);
};

export const createDiagnosticCenter = async (data) => {
    return await apiClient.post('/diagnostic-centers', data);
};

export const updateDiagnosticCenter = async (id, data) => {
    return await apiClient.put(`/diagnostic-centers/${id}`, data);
};

export const deleteDiagnosticCenter = async (id) => {
    return await apiClient.delete(`/diagnostic-centers/${id}`);
};
