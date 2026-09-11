/**
 * Banner API Service
 */
import apiClient from '../../services/apiClient';

export const getBanners = async () => {
    return await apiClient.get('/banners');
};

export const getBannerById = async (id) => {
    return await apiClient.get(`/banners/${id}`);
};

export const createBanner = async (data) => {
    return await apiClient.post('/banners', data);
};
