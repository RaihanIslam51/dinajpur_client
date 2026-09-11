/**
 * User Feature Page Component
 */
'use client';
import React from 'react';
import { useUsers } from '../hooks/useUsers';
import UserCard from '../components/UserCard';
import Loader from '../../../components/common/Loader';

export const UserPage = () => {
    const { data, loading } = useUsers();

    if (loading) return <Loader message="Loading User directory..." />;

    return (
        <div className="space-y-6">
            <div className="border-b border-brand-border pb-4">
                <h1 className="text-2xl font-bold text-brand-black">User Services</h1>
                <p className="text-sm text-brand-muted">Find and contact user services in Dinajpur city.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.map((item, index) => (
                    <UserCard key={item.id || index} item={item} />
                ))}
            </div>
        </div>
    );
};

export default UserPage;
