'use client';
import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import { fetchWithCache } from '@/lib/cache';

const formatDisplayVal = (val) => {
    if (val === null || val === undefined) return '';
    if (typeof val === 'string' || typeof val === 'number') return String(val);
    if (typeof val === 'object') return val.name || val.phone || val.id || '';
    return String(val);
};

const UsersPage = () => {
    const [users, setUsers] = useState([]);
    const [roleFilter, setRoleFilter] = useState('all');
    const [loading, setLoading] = useState(true);

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    const fetchUsers = async () => {
        try {
            setLoading(true);
            console.log('Fetching users from:', apiBaseUrl);
            const data = await fetchWithCache(`${apiBaseUrl}/api/users`, {
                cacheTTL: 3 * 60 * 1000
            });
            if (data && data.success) {
                setUsers(data.data || []);
            }
        } catch (error) {
            console.error('Error fetching users:', error);
            Swal.fire('ত্রুটি!', 'ব্যবহারকারী লোড করতে সমস্যা হয়েছে!', 'error');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const filteredUsers = users.filter(user => 
        roleFilter === 'all' ? true : user.role === roleFilter
    );

    const handleToggleStatus = async (userId, currentStatus) => {
        const newStatus = currentStatus === 'active' ? 'inactive' : 'active';
        const actionText = newStatus === 'active' ? 'একটিভ' : 'সাসপেন্ড';

        const result = await Swal.fire({
            title: `${actionText} করবেন?`,
            text: `আপনি কি এই ব্যবহারকারীকে ${actionText} করতে চান?`,
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: `হ্যাঁ, ${actionText} করুন`,
            cancelButtonText: 'বাতিল'
        });

        if (result.isConfirmed) {
            try {
                const response = await fetch(`${apiBaseUrl}/api/users/${userId}/status`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ status: newStatus }),
                });
                if (response.ok) {
                    Swal.fire('সফল!', `ব্যবহারকারী ${actionText} করা হয়েছে!`, 'success');
                    fetchUsers();
                } else {
                    Swal.fire('ব্যর্থ!', `${actionText} করতে ব্যর্থ হয়েছে!`, 'error');
                }
            } catch (error) {
                console.error('Error toggling status:', error);
                Swal.fire('ব্যর্থ!', `${actionText} করতে ব্যর্থ হয়েছে!`, 'error');
            }
        }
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
                const response = await fetch(`${apiBaseUrl}/api/users/${userId}/role`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ role: 'admin' }),
                });
                if (response.ok) {
                    Swal.fire('সফল!', 'ব্যবহারকারী এডমিন করা হয়েছে!', 'success');
                    fetchUsers();
                } else {
                    Swal.fire('ব্যর্থ!', 'এডমিন করতে ব্যর্থ হয়েছে!', 'error');
                }
            } catch (error) {
                console.error('Error making admin:', error);
                Swal.fire('ব্যর্থ!', 'এডমিন করতে ব্যর্থ হয়েছে!', 'error');
            }
        }
    };

    const handleDeleteUser = async (userId) => {
        const result = await Swal.fire({
            title: 'ডিলিট করবেন?',
            text: 'আপনি কি এই ব্যবহারকারীকে ডিলিট করতে চান?',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'হ্যাঁ, ডিলিট করুন',
            cancelButtonText: 'বাতিল'
        });

        if (result.isConfirmed) {
            try {
                const response = await fetch(`${apiBaseUrl}/api/users/${userId}`, {
                    method: 'DELETE',
                });
                if (response.ok) {
                    Swal.fire('ডিলিট!', 'ব্যবহারকারী ডিলিট করা হয়েছে!', 'success');
                    fetchUsers();
                } else {
                    Swal.fire('ব্যর্থ!', 'ডিলিট করতে ব্যর্থ হয়েছে!', 'error');
                }
            } catch (error) {
                console.error('Error deleting user:', error);
                Swal.fire('ব্যর্থ!', 'ডিলিট করতে ব্যর্থ হয়েছে!', 'error');
            }
        }
    };

    return (
        <div className="p-4 sm:p-6 lg:p-8">
            {/* Page Header */}
            <div className="mb-6">
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">ব্যবহারকারী ম্যানেজমেন্ট</h1>
                <p className="text-gray-600 mt-1">সকল ব্যবহারকারীর তথ্য দেখুন এবং পরিচালনা করুন</p>
            </div>

            {/* Users List Card */}
            <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 gap-4">
                    <div>
                        <h3 className="text-lg font-bold text-gray-900">সকল ব্যবহারকারী</h3>
                        <p className="text-sm text-gray-600 mt-1">মোট: {filteredUsers.length} জন</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <button
                            onClick={() => setRoleFilter('all')}
                            disabled={loading}
                            className={`px-3 py-2 sm:px-4 sm:py-2 rounded-lg text-sm font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
                                roleFilter === 'all' 
                                    ? 'bg-[#0F3A47] text-white shadow-md' 
                                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                            }`}
                        >
                            সবাই
                        </button>
                        <button
                            onClick={() => setRoleFilter('user')}
                            disabled={loading}
                            className={`px-3 py-2 sm:px-4 sm:py-2 rounded-lg text-sm font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
                                roleFilter === 'user' 
                                    ? 'bg-blue-600 text-white shadow-md' 
                                    : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                            }`}
                        >
                            জেনারেল ইউজার
                        </button>
                        <button
                            onClick={() => setRoleFilter('admin')}
                            disabled={loading}
                            className={`px-3 py-2 sm:px-4 sm:py-2 rounded-lg text-sm font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
                                roleFilter === 'admin' 
                                    ? 'bg-purple-600 text-white shadow-md' 
                                    : 'bg-purple-100 text-purple-700 hover:bg-purple-200'
                            }`}
                        >
                            এডমিন
                        </button>
                    </div>
                </div>

                {loading ? (
                    <div className="flex items-center justify-center py-12">
                        <div className="text-center">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0F3A47] mx-auto mb-4"></div>
                            <p className="text-gray-600">লোড হচ্ছে...</p>
                        </div>
                    </div>
                ) : filteredUsers.length === 0 ? (
                    <div className="text-center py-12">
                        <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path>
                        </svg>
                        <p className="text-gray-600 text-lg">কোন ব্যবহারকারী পাওয়া যায়নি</p>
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
                                    {filteredUsers.map((user) => (
                                        <tr key={user._id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm font-medium text-gray-900">{formatDisplayVal(user.name)}</div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm text-gray-900">{formatDisplayVal(user.phone)}</div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm text-gray-900">{user.gender === 'male' ? 'পুরুষ' : user.gender === 'female' ? 'মহিলা' : 'অন্যান্য'}</div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm text-gray-900">{user.occupation || 'N/A'}</div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                                    user.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'
                                                }`}>
                                                    {user.role === 'admin' ? 'এডমিন' : 'ইউজার'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                                    user.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                                }`}>
                                                    {user.status === 'active' ? 'একটিভ' : 'সাসপেন্ড'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() => handleToggleStatus(user._id, user.status)}
                                                        className={`px-3 py-1 rounded-md text-xs font-medium text-white transition-colors ${
                                                            user.status === 'active' ? 'bg-orange-500 hover:bg-orange-600' : 'bg-green-500 hover:bg-green-600'
                                                        }`}
                                                    >
                                                        {user.status === 'active' ? 'সাসপেন্ড' : 'একটিভ'}
                                                    </button>
                                                    {user.role !== 'admin' && (
                                                        <button
                                                            onClick={() => handleMakeAdmin(user._id)}
                                                            className="px-3 py-1 bg-purple-500 text-white rounded-md text-xs font-medium hover:bg-purple-600 transition-colors"
                                                        >
                                                            এডমিন করুন
                                                        </button>
                                                    )}
                                                    <button
                                                        onClick={() => handleDeleteUser(user._id)}
                                                        className="px-3 py-1 bg-red-500 text-white rounded-md text-xs font-medium hover:bg-red-600 transition-colors"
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
                            {filteredUsers.map((user) => (
                                <div key={user._id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow bg-white">
                                    <div className="space-y-3">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <p className="font-semibold text-gray-900">{formatDisplayVal(user.name)}</p>
                                                <p className="text-sm text-gray-600">{formatDisplayVal(user.phone)}</p>
                                            </div>
                                            <div className="flex flex-col gap-1 items-end">
                                                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                                                    user.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'
                                                }`}>
                                                    {user.role === 'admin' ? 'এডমিন' : 'ইউজার'}
                                                </span>
                                                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                                                    user.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                                }`}>
                                                    {user.status === 'active' ? 'একটিভ' : 'সাসপেন্ড'}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="text-sm text-gray-600">
                                            <p><span className="font-medium">লিঙ্গ:</span> {user.gender === 'male' ? 'পুরুষ' : user.gender === 'female' ? 'মহিলা' : 'অন্যান্য'}</p>
                                            <p><span className="font-medium">পেশা:</span> {user.profession || 'N/A'}</p>
                                        </div>
                                        <div className="flex flex-col gap-2 pt-2">
                                            <button
                                                onClick={() => handleToggleStatus(user._id, user.status)}
                                                className={`w-full px-4 py-2 rounded-lg text-sm font-medium text-white transition-colors ${
                                                    user.status === 'active' ? 'bg-orange-500 hover:bg-orange-600' : 'bg-green-500 hover:bg-green-600'
                                                }`}
                                            >
                                                {user.status === 'active' ? 'সাসপেন্ড করুন' : 'একটিভ করুন'}
                                            </button>
                                            {user.role !== 'admin' && (
                                                <button
                                                    onClick={() => handleMakeAdmin(user._id)}
                                                    className="w-full px-4 py-2 bg-purple-500 text-white rounded-lg text-sm font-medium hover:bg-purple-600 transition-colors"
                                                >
                                                    এডমিন করুন
                                                </button>
                                            )}
                                            <button
                                                onClick={() => handleDeleteUser(user._id)}
                                                className="w-full px-4 py-2 bg-red-500 text-white rounded-lg text-sm font-medium hover:bg-red-600 transition-colors"
                                            >
                                                ডিলিট করুন
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default UsersPage;
