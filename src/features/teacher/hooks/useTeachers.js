/**
 * Custom hook for Teacher feature
 */
'use client';
import { useState, useEffect } from 'react';
import { getTeachers } from '../services/teacherService';

export const useTeachers = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let isMounted = true;
        getTeachers()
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
