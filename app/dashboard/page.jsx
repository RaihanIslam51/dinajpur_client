'use client';
import React, { useState, useEffect, useMemo } from 'react';
import { fetchWithCache } from '@/lib/cache';

// Icons
const UsersIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"></path>
    </svg>
);

const DashboardIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z"></path>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5a2 2 0 012-2h4a2 2 0 012 2v2H8V5z"></path>
    </svg>
);

const BellIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-5 5v-5zM15 17H9a6 6 0 01-6-6V9a6 6 0 0110-4.472"></path>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 9v6l4-3-4-3z"></path>
    </svg>
);

const UserIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
    </svg>
);

const Dashboard = () => {
    const [notifications, setNotifications] = useState(3);
    const [totalUsers, setTotalUsers] = useState(0);
    const [loading, setLoading] = useState(true);

    const fetchTotalUsers = async () => {
        try {
            const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://saidpur1server.vercel.app';
            console.log('Fetching total users from:', apiBaseUrl + '/api/users/count');
            
            const data = await fetchWithCache(apiBaseUrl + '/api/users/count', {
                cacheTTL: 5 * 60 * 1000
            });
            
            console.log('Total users response:', data);
            
            if (data && data.success) {
                setTotalUsers(data.data);
            }
        } catch (error) {
            console.error('Error fetching total users:', error);
            setTotalUsers(0);
        }
    };

    useEffect(() => {
        fetchTotalUsers();
        setTimeout(() => setLoading(false), 300);
    }, []);

    const statsData = useMemo(() => [
        {
            icon: UsersIcon,
            label: 'মোট ব্যবহারকারী',
            value: totalUsers.toString(),
            color: 'blue'
        },
        {
            icon: DashboardIcon,
            label: 'মোট পোস্ট',
            value: '567',
            color: 'green'
        },
        {
            icon: BellIcon,
            label: 'নোটিফিকেশন',
            value: notifications.toString(),
            color: 'yellow'
        },
        {
            icon: UserIcon,
            label: 'অনলাইন',
            value: '89',
            color: 'purple'
        }
    ], [notifications, totalUsers]);

    const activityData = useMemo(() => [
        {
            icon: UserIcon,
            text: 'নতুন ব্যবহারকারী যোগ হয়েছে',
            time: '২ ঘণ্টা আগে',
            color: 'blue'
        },
        {
            icon: DashboardIcon,
            text: 'নতুন পোস্ট যোগ হয়েছে',
            time: '৪ ঘণ্টা আগে',
            color: 'green'
        },
        {
            icon: BellIcon,
            text: 'নোটিফিকেশন পাঠানো হয়েছে',
            time: '৬ ঘণ্টা আগে',
            color: 'yellow'
        }
    ], []);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0F3A47] mx-auto mb-4"></div>
                    <p className="text-gray-600">ড্যাশবোর্ড লোড হচ্ছে...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="p-4 sm:p-6 lg:p-8">
            {/* Welcome Section */}
            <div className="mb-6">
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">ড্যাশবোর্ড</h1>
                <p className="text-gray-600 mt-1">আপনার অ্যাডমিন প্যানেলে স্বাগতম</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
                {statsData.map((stat, index) => (
                    <div key={index} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-4 sm:p-6">
                        <div className="flex items-center">
                            <div className={`p-2 sm:p-3 rounded-full bg-${stat.color}-100 text-${stat.color}-600 shrink-0`}>
                                <stat.icon />
                            </div>
                            <div className="ml-3 sm:ml-4 min-w-0 flex-1">
                                <p className="text-xs sm:text-sm font-medium text-gray-600 truncate">{stat.label}</p>
                                <p className="text-xl sm:text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900">সাম্প্রতিক কার্যকলাপ</h3>
                    <span className="text-xs text-gray-500">গত ২৪ ঘন্টা</span>
                </div>
                <div className="space-y-3 sm:space-y-4">
                    {activityData.map((activity, index) => (
                        <div key={index} className="flex items-center space-x-3 sm:space-x-4 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                            <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-${activity.color}-100 flex items-center justify-center shrink-0`}>
                                <activity.icon />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-gray-900 truncate">{activity.text}</p>
                                <p className="text-xs text-gray-500">{activity.time}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;