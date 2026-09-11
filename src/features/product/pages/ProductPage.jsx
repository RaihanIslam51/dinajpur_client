/**
 * Product Feature Page Component
 */
'use client';
import React from 'react';
import { useProducts } from '../hooks/useProducts';
import ProductCard from '../components/ProductCard';
import Loader from '../../../components/common/Loader';

export const ProductPage = () => {
    const { data, loading } = useProducts();

    if (loading) return <Loader message="Loading Product directory..." />;

    return (
        <div className="space-y-6">
            <div className="border-b border-brand-border pb-4">
                <h1 className="text-2xl font-bold text-brand-black">Product Services</h1>
                <p className="text-sm text-brand-muted">Find and contact product services in Dinajpur city.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.map((item, index) => (
                    <ProductCard key={item.id || index} item={item} />
                ))}
            </div>
        </div>
    );
};

export default ProductPage;
