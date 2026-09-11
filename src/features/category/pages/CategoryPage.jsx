/**
 * Category Feature Page Component
 */
'use client';
import React from 'react';
import { useCategorys } from '../hooks/useCategorys';
import CategoryCard from '../components/CategoryCard';
import Loader from '../../../components/common/Loader';

export const CategoryPage = () => {
    const { data, loading } = useCategorys();

    if (loading) return <Loader message="Loading Category directory..." />;

    return (
        <div className="space-y-6">
            <div className="border-b border-brand-border pb-4">
                <h1 className="text-2xl font-bold text-brand-black">Category Services</h1>
                <p className="text-sm text-brand-muted">Find and contact category services in Dinajpur city.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.map((item, index) => (
                    <CategoryCard key={item.id || index} item={item} />
                ))}
            </div>
        </div>
    );
};

export default CategoryPage;
