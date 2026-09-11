/**
 * Hospital API Service
 */
import apiClient from '../../services/apiClient';

export const getHospitals = async () => {
    return await apiClient.get('/hospitals');
};

export const getHospitalById = async (id) => {
    return await apiClient.get(`/hospitals/${id}`);
};

export const createHospital = async (data) => {
    return await apiClient.post('/hospitals', data);
};
