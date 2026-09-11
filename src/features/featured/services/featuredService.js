/**
 * Featured API Service
 */
import apiClient from '../../services/apiClient';

export const getFeatureds = async () => {
    return await apiClient.get('/featureds');
};

export const getFeaturedById = async (id) => {
    return await apiClient.get(`/featureds/${id}`);
};

export const createFeatured = async (data) => {
    return await apiClient.post('/featureds', data);
};
