/**
 * Category API Service
 */
import apiClient from '../../services/apiClient';

export const getCategorys = async () => {
    return await apiClient.get('/categorys');
};

export const getCategoryById = async (id) => {
    return await apiClient.get(`/categorys/${id}`);
};

export const createCategory = async (data) => {
    return await apiClient.post('/categorys', data);
};
