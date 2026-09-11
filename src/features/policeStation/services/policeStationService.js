/**
 * PoliceStation API Service
 */
import apiClient from '../../services/apiClient';

export const getPoliceStations = async () => {
    return await apiClient.get('/policeStations');
};

export const getPoliceStationById = async (id) => {
    return await apiClient.get(`/policeStations/${id}`);
};

export const createPoliceStation = async (data) => {
    return await apiClient.post('/policeStations', data);
};
