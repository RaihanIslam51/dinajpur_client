/**
 * Job API Service Client Helper
 * Dinajpur Smart City Platform
 */
import apiClient, { apiClient as namedApiClient } from '../../../services/apiClient';

const client = apiClient || namedApiClient;

export const getJobs = async (params = {}) => {
    return await client.get('/jobs', { params });
};

export const getJobById = async (id) => {
    return await client.get(`/jobs/${id}`);
};

export const createJob = async (data) => {
    return await client.post('/jobs', data);
};

export const updateJob = async (id, data) => {
    return await client.put(`/jobs/${id}`, data);
};

export const deleteJob = async (id) => {
    return await client.delete(`/jobs/${id}`);
};
