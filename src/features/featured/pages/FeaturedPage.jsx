/**
 * Featured Feature Page Component
 */
'use client';
import React from 'react';
import { useFeatureds } from '../hooks/useFeatureds';
import FeaturedCard from '../components/FeaturedCard';
import Loader from '../../../components/common/Loader';

export const FeaturedPage = () => {
    const { data, loading } = useFeatureds();

    if (loading) return <Loader message="Loading Featured directory..." />;

    return (
        <div className="space-y-6">
            <div className="border-b border-brand-border pb-4">
                <h1 className="text-2xl font-bold text-brand-black">Featured Services</h1>
                <p className="text-sm text-brand-muted">Find and contact featured services in Dinajpur city.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.map((item, index) => (
                    <FeaturedCard key={item.id || index} item={item} />
                ))}
            </div>
        </div>
    );
};

export default FeaturedPage;
