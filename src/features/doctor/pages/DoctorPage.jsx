/**
 * Doctor Feature Page Component
 */
'use client';
import React from 'react';
import { useDoctors } from '../hooks/useDoctors';
import DoctorCard from '../components/DoctorCard';
import Loader from '../../../components/common/Loader';

export const DoctorPage = () => {
    const { data, loading } = useDoctors();

    if (loading) return <Loader message="Loading Doctor directory..." />;

    return (
        <div className="space-y-6">
            <div className="border-b border-brand-border pb-4">
                <h1 className="text-2xl font-bold text-brand-black">Doctor Services</h1>
                <p className="text-sm text-brand-muted">Find and contact doctor services in Dinajpur city.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.map((item, index) => (
                    <DoctorCard key={item.id || index} item={item} />
                ))}
            </div>
        </div>
    );
};

export default DoctorPage;
