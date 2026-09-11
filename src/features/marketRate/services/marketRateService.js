/**
 * MarketRate (আজকের বাজার দর) API Service
 */
import apiClient from '../../../services/apiClient';

export const getMarketRates = async (params = {}) => {
    const queryStr = new URLSearchParams(params).toString();
    const url = queryStr ? `/market-rates?${queryStr}` : '/market-rates';
    return await apiClient.get(url);
};

export const getMarketRateById = async (id) => {
    return await apiClient.get(`/market-rates/${id}`);
};

export const createMarketRate = async (data) => {
    return await apiClient.post('/market-rates', data);
};
