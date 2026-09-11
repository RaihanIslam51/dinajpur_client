/**
 * ShoppingStore / Product API Service Client Helper
 * Dinajpur Smart City Platform
 */
import apiClient, { apiClient as namedApiClient } from '../../../services/apiClient';

const client = apiClient || namedApiClient;

export const getProducts = async (params = {}) => {
    return await client.get('/products', { params });
};

export const getProductById = async (id) => {
    return await client.get(`/products/${id}`);
};

export const createProduct = async (data) => {
    return await client.post('/products', data);
};

export const updateProduct = async (id, data) => {
    return await client.put(`/products/${id}`, data);
};

export const deleteProduct = async (id) => {
    return await client.delete(`/products/${id}`);
};
