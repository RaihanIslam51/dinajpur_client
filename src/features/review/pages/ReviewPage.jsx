/**
 * Review Feature Page Component
 */
'use client';
import React from 'react';
import { useReviews } from '../hooks/useReviews';
import ReviewCard from '../components/ReviewCard';
import Loader from '../../../components/common/Loader';

export const ReviewPage = () => {
    const { data, loading } = useReviews();

    if (loading) return <Loader message="Loading Review directory..." />;

    return (
        <div className="space-y-6">
            <div className="border-b border-brand-border pb-4">
                <h1 className="text-2xl font-bold text-brand-black">Review Services</h1>
                <p className="text-sm text-brand-muted">Find and contact review services in Dinajpur city.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.map((item, index) => (
                    <ReviewCard key={item.id || index} item={item} />
                ))}
            </div>
        </div>
    );
};

export default ReviewPage;
