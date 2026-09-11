/**
 * Custom hook for Job feature
 */
'use client';
import { useState, useEffect } from 'react';
import { getJobs } from '../services/jobService';

export const useJobs = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let isMounted = true;
        getJobs()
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
