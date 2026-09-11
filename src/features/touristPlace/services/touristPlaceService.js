/**
 * TouristPlace (দর্শনীয় স্থান) API Service
 */
import apiClient from '../../../services/apiClient';

export const getTouristPlaces = async (params = {}) => {
    const queryStr = new URLSearchParams(params).toString();
    const url = queryStr ? `/tourist-places?${queryStr}` : '/tourist-places';
    return await apiClient.get(url);
};

export const getTouristPlaceById = async (id) => {
    return await apiClient.get(`/tourist-places/${id}`);
};

export const createTouristPlace = async (data) => {
    return await apiClient.post('/tourist-places', data);
};
