/**
 * TrainService Feature Page Component
 */
'use client';
import React from 'react';
import { useTrainServices } from '../hooks/useTrainServices';
import TrainServiceCard from '../components/TrainServiceCard';
import Loader from '../../../components/common/Loader';

export const TrainServicePage = () => {
    const { data, loading } = useTrainServices();

    if (loading) return <Loader message="Loading TrainService directory..." />;

    return (
        <div className="space-y-6">
            <div className="border-b border-brand-border pb-4">
                <h1 className="text-2xl font-bold text-brand-black">TrainService Services</h1>
                <p className="text-sm text-brand-muted">Find and contact trainService services in Dinajpur city.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.map((item, index) => (
                    <TrainServiceCard key={item.id || index} item={item} />
                ))}
            </div>
        </div>
    );
};

export default TrainServicePage;
