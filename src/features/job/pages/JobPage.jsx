/**
 * Job Feature Page Component
 */
'use client';
import React from 'react';
import { useJobs } from '../hooks/useJobs';
import JobCard from '../components/JobCard';
import Loader from '../../../components/common/Loader';

export const JobPage = () => {
    const { data, loading } = useJobs();

    if (loading) return <Loader message="Loading Job directory..." />;

    return (
        <div className="space-y-6">
            <div className="border-b border-brand-border pb-4">
                <h1 className="text-2xl font-bold text-brand-black">Job Services</h1>
                <p className="text-sm text-brand-muted">Find and contact job services in Dinajpur city.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.map((item, index) => (
                    <JobCard key={item.id || index} item={item} />
                ))}
            </div>
        </div>
    );
};

export default JobPage;
