/**
 * Teacher API Service
 */
import apiClient from '../../../services/apiClient';

export const getTeachers = async (params = {}) => {
    return await apiClient.get('/teachers', { params });
};

export const getTeacherById = async (id) => {
    return await apiClient.get(`/teachers/${id}`);
};

export const createTeacher = async (data) => {
    return await apiClient.post('/teachers', data);
};

export const updateTeacher = async (id, data) => {
    return await apiClient.put(`/teachers/${id}`, data);
};

export const deleteTeacher = async (id) => {
    return await apiClient.delete(`/teachers/${id}`);
};
