/**
 * User API Service
 */
import apiClient from '../../services/apiClient';

export const getUsers = async () => {
    return await apiClient.get('/users');
};

export const getUserById = async (id) => {
    return await apiClient.get(`/users/${id}`);
};

export const createUser = async (data) => {
    return await apiClient.post('/users', data);
};
