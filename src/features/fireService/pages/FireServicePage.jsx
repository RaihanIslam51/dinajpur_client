/**
 * FireService Feature Page Component
 */
'use client';
import React from 'react';
import { useFireServices } from '../hooks/useFireServices';
import FireServiceCard from '../components/FireServiceCard';
import Loader from '../../../components/common/Loader';

export const FireServicePage = () => {
    const { data, loading } = useFireServices();

    if (loading) return <Loader message="Loading FireService directory..." />;

    return (
        <div className="space-y-6">
            <div className="border-b border-brand-border pb-4">
                <h1 className="text-2xl font-bold text-brand-black">FireService Services</h1>
                <p className="text-sm text-brand-muted">Find and contact fireService services in Dinajpur city.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.map((item, index) => (
                    <FireServiceCard key={item.id || index} item={item} />
                ))}
            </div>
        </div>
    );
};

export default FireServicePage;
