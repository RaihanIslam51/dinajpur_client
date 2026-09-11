/**
 * ElectricityOffice Feature Page Component
 */
'use client';
import React from 'react';
import { useElectricityOffices } from '../hooks/useElectricityOffices';
import ElectricityOfficeCard from '../components/ElectricityOfficeCard';
import Loader from '../../../components/common/Loader';

export const ElectricityOfficePage = () => {
    const { data, loading } = useElectricityOffices();

    if (loading) return <Loader message="Loading ElectricityOffice directory..." />;

    return (
        <div className="space-y-6">
            <div className="border-b border-brand-border pb-4">
                <h1 className="text-2xl font-bold text-brand-black">ElectricityOffice Services</h1>
                <p className="text-sm text-brand-muted">Find and contact electricityOffice services in Dinajpur city.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.map((item, index) => (
                    <ElectricityOfficeCard key={item.id || index} item={item} />
                ))}
            </div>
        </div>
    );
};

export default ElectricityOfficePage;
