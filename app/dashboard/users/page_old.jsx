'use client';
import React, { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Swal from 'sweetalert2';
import { fetchWithCache } from '@/lib/cache';

// Shared Icons and Components
const MenuIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
    </svg>
);

const CloseIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
    </svg>
);

const DashboardIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z"></path>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5a2 2 0 012-2h4a2 2 0 012 2v2H8V5z"></path>
    </svg>
);

const HomeIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
    </svg>
);

const UsersIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"></path>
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

const LogoutIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path>
    </svg>
);

const BannerIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
    </svg>
);

const CategoriesIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
    </svg>
);

const UsersPage = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [user, setUser] = useState(null);
    const [users, setUsers] = useState([]);
    const [roleFilter, setRoleFilter] = useState('all');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const router = useRouter();

    const fetchUsers = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await fetchWithCache(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/users`, {
                cacheTTL: 3 * 60 * 1000
            });
            if (data && data.success) {
                setUsers(data.data || []);
            } else {
                setError('Failed to fetch users');
            }
        } catch (error) {
            console.error('Error fetching users:', error);
            setError('Network error occurred');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
            fetchUsers();
        } else {
            router.push('/auth/login');
        }
    }, [router]);

    const filteredUsers = useMemo(() => {
        if (roleFilter === 'all') {
            return users;
        } else {
            return users.filter(u => u.role === roleFilter);
        }
    }, [users, roleFilter]);

    const handleLogout = () => {
        localStorage.removeItem('user');
        router.push('/');
    };

    const handleMakeAdmin = async (userId) => {
        const result = await Swal.fire({
            title: 'এডমিন করবেন?',
            text: 'আপনি কি এই ব্যবহারকারীকে এডমিন করতে চান?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'হ্যাঁ, এডমিন করুন',
            cancelButtonText: 'বাতিল'
        });

        if (result.isConfirmed) {
            try {
                const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/users/${userId}/role`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ role: 'admin' }),
                });
                if (response.ok) {
                    Swal.fire(
                        'সফল!',
                        'ব্যবহারকারীকে এডমিন করা হয়েছে!',
                        'success'
                    );
                    fetchUsers(); // Refresh the users list
                } else {
                    Swal.fire(
                        'ব্যর্থ!',
                        'এডমিন করতে ব্যর্থ হয়েছে!',
                        'error'
                    );
                }
            } catch (error) {
                console.error('Error making admin:', error);
                Swal.fire(
                    'ব্যর্থ!',
                    'এডমিন করতে ব্যর্থ হয়েছে!',
                    'error'
                );
            }
        }
    };

    const handleToggleStatus = async (userId, currentStatus) => {
        const newStatus = currentStatus === 'active' ? 'suspended' : 'active';
        const actionText = newStatus === 'active' ? 'একটিভ' : 'সাসপেন্ড';
        const confirmText = `আপনি কি এই ব্যবহারকারীকে ${actionText} করতে চান?`;

        const result = await Swal.fire({
            title: `${actionText} করবেন?`,
            text: confirmText,
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: `হ্যাঁ, ${actionText} করুন`,
            cancelButtonText: 'বাতিল'
        });

        if (result.isConfirmed) {
            try {
                const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/users/${userId}/status`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ status: newStatus }),
                });
                if (response.ok) {
                    Swal.fire(
                        'সফল!',
                        `ব্যবহারকারীকে ${actionText} করা হয়েছে!`,
                        'success'
                    );
                    fetchUsers(); // Refresh the users list
                } else {
                    Swal.fire(
                        'ব্যর্থ!',
                        `${actionText} করতে ব্যর্থ হয়েছে!`,
                        'error'
                    );
                }
            } catch (error) {
                console.error('Error toggling status:', error);
                Swal.fire(
                    'ব্যর্থ!',
                    `${actionText} করতে ব্যর্থ হয়েছে!`,
                    'error'
                );
            }
        }
    };

    const handleDelete = async (userId) => {
        const result = await Swal.fire({
            title: 'ডিলিট করবেন?',
            text: 'আপনি কি এই ব্যবহারকারীকে ডিলিট করতে চান? এই অ্যাকশন রিভার্স করা যাবে না!',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'হ্যাঁ, ডিলিট করুন',
            cancelButtonText: 'বাতিল'
        });

        if (result.isConfirmed) {
            try {
                const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/users/${userId}`, {
                    method: 'DELETE',
                });
                if (response.ok) {
                    Swal.fire(
                        'ডিলিট!',
                        'ব্যবহারকারীকে ডিলিট করা হয়েছে!',
                        'success'
                    );
                    fetchUsers(); // Refresh the users list
                } else {
                    Swal.fire(
                        'ব্যর্থ!',
                        'ডিলিট করতে ব্যর্থ হয়েছে!',
                        'error'
                    );
                }
            } catch (error) {
                console.error('Error deleting user:', error);
                Swal.fire(
                    'ব্যর্থ!',
                    'ডিলিট করতে ব্যর্থ হয়েছে!',
                    'error'
                );
            }
        }
    };

    const menuItems = [
        { icon: HomeIcon, label: 'হোম', href: '/' },
        { icon: DashboardIcon, label: 'ড্যাশবোর্ড', href: '/dashboard' },
        { icon: UsersIcon, label: 'ব্যবহারকারী', active: true },
        { icon: BannerIcon, label: 'ব্যানার', href: '/dashboard/banner' },
        { icon: CategoriesIcon, label: 'ক্যাটাগরি', href: '/dashboard/categories' },
        { icon: UserIcon, label: 'প্রোফাইল', href: '/profile' },
    ];

    if (!user) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-100">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0F3A47] mx-auto mb-4"></div>
                    <p className="text-gray-600">লোড হচ্ছে...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-100">
                <div className="text-center">
                    <div className="text-red-500 mb-4">
                        <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                        </svg>
                    </div>
                    <h2 className="text-xl font-semibold text-gray-900 mb-2">ত্রুটি ঘটেছে</h2>
                    <p className="text-gray-600 mb-4">{error}</p>
                    <button
                        onClick={fetchUsers}
                        className="bg-[#0F3A47] text-white px-6 py-2 rounded-lg hover:bg-[#0D3140] transition-colors"
                    >
                        আবার চেষ্টা করুন
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="flex h-screen bg-gray-100">
            {/* Sidebar */}
            <div className={`fixed inset-y-0 left-0 z-50 w-64 sm:w-72 bg-white shadow-lg transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0`}>
                <div className="flex items-center justify-center h-16 bg-[#0F3A47] text-white px-4">
                    <h1 className="text-lg sm:text-xl font-bold text-center">এডমিন ড্যাশবোর্ড</h1>
                </div>
                <nav className="mt-8">
                    <div className="px-4 space-y-2">
                        {menuItems.map((item, index) => (
                            <a
                                key={index}
                                href={item.href}
                                className={`flex items-center px-4 py-3 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors duration-200 ${item.active ? 'bg-[#0F3A47] text-white' : ''}`}
                            >
                                <item.icon />
                                <span className="ml-3 text-sm sm:text-base">{item.label}</span>
                            </a>
                        ))}
                    </div>
                </nav>
                <div className="absolute bottom-0 w-full p-4">
                    <button
                        onClick={handleLogout}
                        className="flex items-center w-full px-4 py-3 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                    >
                        <LogoutIcon />
                        <span className="ml-3 text-sm sm:text-base">লগ আউট</span>
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Mobile Menu Button */}
                <button
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                    className="lg:hidden fixed top-4 left-4 z-50 p-3 bg-white rounded-lg shadow-lg text-gray-500 hover:text-gray-700 hover:bg-gray-50 transition-colors duration-200"
                    aria-label="Toggle menu"
                >
                    {sidebarOpen ? <CloseIcon /> : <MenuIcon />}
                </button>

                {/* Content */}
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-3 sm:p-6">
                    <div className="bg-white rounded-lg shadow p-3 sm:p-6">
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 gap-4">
                            <h3 className="text-lg font-semibold text-gray-900">সকল ব্যবহারকারী</h3>
                            <div className="flex flex-wrap gap-2">
                                <button
                                    onClick={() => setRoleFilter('all')}
                                    disabled={loading}
                                    className={`px-3 py-2 sm:px-4 sm:py-2 rounded-md text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${roleFilter === 'all' ? 'bg-[#0F3A47] text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                                >
                                    সবাই
                                </button>
                                <button
                                    onClick={() => setRoleFilter('user')}
                                    disabled={loading}
                                    className={`px-3 py-2 sm:px-4 sm:py-2 rounded-md text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${roleFilter === 'user' ? 'bg-blue-600 text-white' : 'bg-blue-100 text-blue-700 hover:bg-blue-200'}`}
                                >
                                    জেনারেল ইউজার
                                </button>
                                <button
                                    onClick={() => setRoleFilter('admin')}
                                    disabled={loading}
                                    className={`px-3 py-2 sm:px-4 sm:py-2 rounded-md text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${roleFilter === 'admin' ? 'bg-purple-600 text-white' : 'bg-purple-100 text-purple-700 hover:bg-purple-200'}`}
                                >
                                    এডমিন
                                </button>
                            </div>
                        </div>

                        {loading ? (
                            <div className="flex items-center justify-center py-12">
                                <div className="text-center">
                                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0F3A47] mx-auto mb-2"></div>
                                    <p className="text-gray-600 text-sm">ডেটা লোড হচ্ছে...</p>
                                </div>
                            </div>
                        ) : (
                            <>
                                {/* Desktop Table View */}
                        <div className="hidden md:block overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">নাম</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ফোন</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">লিঙ্গ</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">পেশা</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">রোল</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">স্ট্যাটাস</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">একশন</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {filteredUsers.map((u, index) => (
                                        <tr key={u._id || index}>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{u.name}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{u.phone}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{u.gender === 'male' ? 'পুরুষ' : 'মহিলা'}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{u.occupation}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                <span className={`px-2 py-1 text-xs font-medium rounded-full ${u.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'}`}>
                                                    {u.role === 'admin' ? 'এডমিন' : 'জেনারেল ইউজার'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                <span className={`px-2 py-1 text-xs font-medium rounded-full ${u.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                                    {u.status === 'active' ? 'একটিভ' : 'সাসপেন্ড'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                <div className="flex space-x-2">
                                                    {u.role !== 'admin' && (
                                                        <button
                                                            onClick={() => handleMakeAdmin(u._id)}
                                                            disabled={loading}
                                                            className="text-indigo-600 hover:text-indigo-900 bg-indigo-50 hover:bg-indigo-100 px-3 py-1 rounded-md text-xs font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                                        >
                                                            এডমিন করুন
                                                        </button>
                                                    )}
                                                    <button
                                                        onClick={() => handleToggleStatus(u._id, u.status)}
                                                        disabled={loading}
                                                        className={`px-3 py-1 rounded-md text-xs font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${u.status === 'active' ? 'text-orange-600 hover:text-orange-900 bg-orange-50 hover:bg-orange-100' : 'text-green-600 hover:text-green-900 bg-green-50 hover:bg-green-100'}`}
                                                    >
                                                        {u.status === 'active' ? 'সাসপেন্ড' : 'একটিভ করুন'}
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(u._id)}
                                                        disabled={loading}
                                                        className="text-red-600 hover:text-red-900 bg-red-50 hover:bg-red-100 px-3 py-1 rounded-md text-xs font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                                    >
                                                        ডিলিট
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Mobile Card View */}
                        <div className="md:hidden space-y-4">
                            {filteredUsers.map((u, index) => (
                                <div key={u._id || index} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                                    <div className="flex justify-between items-start mb-3">
                                        <div>
                                            <h4 className="text-lg font-semibold text-gray-900">{u.name}</h4>
                                            <p className="text-sm text-gray-600">{u.phone}</p>
                                        </div>
                                        <div className="flex flex-col gap-1">
                                            <span className={`px-2 py-1 text-xs font-medium rounded-full text-center ${u.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'}`}>
                                                {u.role === 'admin' ? 'এডমিন' : 'জেনারেল ইউজার'}
                                            </span>
                                            <span className={`px-2 py-1 text-xs font-medium rounded-full text-center ${u.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                                {u.status === 'active' ? 'একটিভ' : 'সাসপেন্ড'}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-2 mb-4 text-sm">
                                        <div>
                                            <span className="font-medium text-gray-700">লিঙ্গ:</span>
                                            <span className="ml-2 text-gray-600">{u.gender === 'male' ? 'পুরুষ' : 'মহিলা'}</span>
                                        </div>
                                        <div>
                                            <span className="font-medium text-gray-700">পেশা:</span>
                                            <span className="ml-2 text-gray-600">{u.occupation}</span>
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap gap-2">
                                        {u.role !== 'admin' && (
                                            <button
                                                onClick={() => handleMakeAdmin(u._id)}
                                                disabled={loading}
                                                className="flex-1 min-w-0 text-indigo-600 hover:text-indigo-900 bg-indigo-50 hover:bg-indigo-100 px-3 py-2 rounded-md text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                            >
                                                এডমিন করুন
                                            </button>
                                        )}
                                        <button
                                            onClick={() => handleToggleStatus(u._id, u.status)}
                                            disabled={loading}
                                            className={`flex-1 min-w-0 px-3 py-2 rounded-md text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${u.status === 'active' ? 'text-orange-600 hover:text-orange-900 bg-orange-50 hover:bg-orange-100' : 'text-green-600 hover:text-green-900 bg-green-50 hover:bg-green-100'}`}
                                        >
                                            {u.status === 'active' ? 'সাসপেন্ড' : 'একটিভ করুন'}
                                        </button>
                                        <button
                                            onClick={() => handleDelete(u._id)}
                                            disabled={loading}
                                            className="flex-1 min-w-0 text-red-600 hover:text-red-900 bg-red-50 hover:bg-red-100 px-3 py-2 rounded-md text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            ডিলিট
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                            </>
                        )}
                    </div>
                </main>
            </div>

            {/* Overlay for mobile */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                ></div>
            )}
        </div>
    );
};

export default UsersPage;