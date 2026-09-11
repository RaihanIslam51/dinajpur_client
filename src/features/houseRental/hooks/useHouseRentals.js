/**
 * Custom hook for HouseRental feature
 */
'use client';
import { useState, useEffect } from 'react';
import { getHouseRentals } from '../services/houseRentalService';

export const useHouseRentals = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let isMounted = true;
        getHouseRentals()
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
