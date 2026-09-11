/**
 * Review API Service
 */
import apiClient from '../../services/apiClient';

export const getReviews = async () => {
    return await apiClient.get('/reviews');
};

export const getReviewById = async (id) => {
    return await apiClient.get(`/reviews/${id}`);
};

export const createReview = async (data) => {
    return await apiClient.post('/reviews', data);
};
