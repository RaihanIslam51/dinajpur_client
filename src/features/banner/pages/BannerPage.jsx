/**
 * Banner Feature Page Component
 */
'use client';
import React from 'react';
import { useBanners } from '../hooks/useBanners';
import BannerCard from '../components/BannerCard';
import Loader from '../../../components/common/Loader';

export const BannerPage = () => {
    const { data, loading } = useBanners();

    if (loading) return <Loader message="Loading Banner directory..." />;

    return (
        <div className="space-y-6">
            <div className="border-b border-brand-border pb-4">
                <h1 className="text-2xl font-bold text-brand-black">Banner Services</h1>
                <p className="text-sm text-brand-muted">Find and contact banner services in Dinajpur city.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.map((item, index) => (
                    <BannerCard key={item.id || index} item={item} />
                ))}
            </div>
        </div>
    );
};

export default BannerPage;
