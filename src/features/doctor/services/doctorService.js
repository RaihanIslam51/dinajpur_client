/**
 * Doctor API Service
 */
import apiClient from '../../services/apiClient';

export const getDoctors = async () => {
    return await apiClient.get('/doctors');
};

export const getDoctorById = async (id) => {
    return await apiClient.get(`/doctors/${id}`);
};

export const createDoctor = async (data) => {
    return await apiClient.post('/doctors', data);
};
