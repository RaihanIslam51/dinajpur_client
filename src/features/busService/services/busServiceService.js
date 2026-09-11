/**
 * BusService (বাস সেবা) API Service
 */
import apiClient from '../../../services/apiClient';

export const getBusServices = async (params = {}) => {
    const queryStr = new URLSearchParams(params).toString();
    const url = queryStr ? `/bus-services?${queryStr}` : '/bus-services';
    return await apiClient.get(url);
};

export const getBusServiceById = async (id) => {
    return await apiClient.get(`/bus-services/${id}`);
};

export const createBusService = async (data) => {
    return await apiClient.post('/bus-services', data);
};
