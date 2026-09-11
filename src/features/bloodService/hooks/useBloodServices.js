/**
 * Custom hook for BloodService feature
 */
'use client';
import { useState, useEffect } from 'react';
import { getBloodServices } from '../services/bloodServiceService';

export const useBloodServices = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let isMounted = true;
        getBloodServices()
            .then(res => {
                if (isMounted) {
                    setData(res.data || []);
                    setLoading(false);
                }
            })
            .catch(err => {
                if (isMounted) {
                    setError(err);
                    setLoading(false);
                }
            });
        return () => { isMounted = false; };
    }, []);

    return { data, loading, error };
};
