/**
 * CourierService Feature Page Component
 */
'use client';
import React from 'react';
import { useCourierServices } from '../hooks/useCourierServices';
import CourierServiceCard from '../components/CourierServiceCard';
import Loader from '../../../components/common/Loader';

export const CourierServicePage = () => {
    const { data, loading } = useCourierServices();

    if (loading) return <Loader message="Loading CourierService directory..." />;

    return (
        <div className="space-y-6">
            <div className="border-b border-brand-border pb-4">
                <h1 className="text-2xl font-bold text-brand-black">CourierService Services</h1>
                <p className="text-sm text-brand-muted">Find and contact courierService services in Dinajpur city.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.map((item, index) => (
                    <CourierServiceCard key={item.id || index} item={item} />
                ))}
            </div>
        </div>
    );
};

export default CourierServicePage;
