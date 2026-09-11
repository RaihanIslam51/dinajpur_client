'use client';

import React, { useState, useEffect } from 'react';
import {
    FiBookOpen,
    FiSearch,
    FiCheckCircle,
    FiXCircle,
    FiTrash2,
    FiPlus,
    FiPhone,
    FiMapPin,
    FiRefreshCw,
    FiCalendar,
    FiUserCheck
} from 'react-icons/fi';
import SchoolFormModal from '../../../src/features/school/components/SchoolFormModal';

export default function AdminSchoolPage() {
    const [schools, setSchools] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [statusMessage, setStatusMessage] = useState({ type: '', text: '' });

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    const fetchSchools = async () => {
        setLoading(true);
        try {
            const res = await fetch(`${apiBaseUrl}/api/schools`);
            const data = await res.json();
            if (res.ok && data.success) {
                setSchools(data.data);
            }
        } catch (error) {
            console.error('Error fetching admin schools:', error);
            setStatusMessage({ type: 'error', text: 'ডেটা লোড করতে ব্যর্থ হয়েছে' });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSchools();
    }, []);

    const handleToggleApprove = async (id, currentStatus) => {
        try {
            const res = await fetch(`${apiBaseUrl}/api/schools/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ isApproved: !currentStatus }),
            });
            const data = await res.json();
            if (res.ok && data.success) {
                setStatusMessage({ type: 'success', text: `স্ট্যাটাস সফলভাবে ${!currentStatus ? 'অনুমোদিত' : 'স্থগিত'} করা হয়েছে` });
                fetchSchools();
            }
        } catch (error) {
            setStatusMessage({ type: 'error', text: 'অপারেশন ব্যর্থ হয়েছে' });
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('আপনি কি নিশ্চিত যে এই শিক্ষা প্রতিষ্ঠানের এন্ট্রিটি মুছে ফেলতে চান?')) return;
        try {
            const res = await fetch(`${apiBaseUrl}/api/schools/${id}`, {
                method: 'DELETE',
            });
            const data = await res.json();
            if (res.ok && data.success) {
                setStatusMessage({ type: 'success', text: 'এন্ট্রি সফলভাবে মুছে ফেলা হয়েছে' });
                fetchSchools();
            }
        } catch (error) {
            setStatusMessage({ type: 'error', text: 'ডিলিট করতে সমস্যা হয়েছে' });
        }
    };

    const filteredSchools = schools.filter((item) => {
        const q = searchTerm.toLowerCase();
        return (
            (item.name && item.name.toLowerCase().includes(q)) ||
            (item.head_name && item.head_name.toLowerCase().includes(q)) ||
            (item.address && item.address.toLowerCase().includes(q)) ||
            (item.upazila && item.upazila.toLowerCase().includes(q))
        );
    });

    return (
        <div className="p-6 space-y-6">
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                <div className="flex items-center gap-3">
                    <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-100">
                        <FiBookOpen className="w-6 h-6 text-emerald-600" />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold text-slate-900">স্কুল ও শিক্ষা প্রতিষ্ঠান অ্যাডমিন ম্যানেজমেন্ট</h1>
                        <p className="text-xs text-slate-500 mt-0.5">বিদ্যালয়, কলেজ, মাদ্রাসা ও প্রতিষ্ঠানের তালিকা ও অনুমোদন কন্ট্রোল</p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={fetchSchools}
                        className="p-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
                        title="রিফ্রেশ করুন"
                    >
                        <FiRefreshCw className="w-4 h-4" />
                    </button>
                    <button
                        onClick={() => setIsFormOpen(true)}
                        className="py-3 px-4 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs flex items-center gap-2 shadow-md shadow-emerald-700/20 transition-all"
                    >
                        <FiPlus className="w-4 h-4" />
                        নতুন প্রতিষ্ঠান যোগ করুন
                    </button>
                </div>
            </div>

            {/* Notification alert */}
            {statusMessage.text && (
                <div
                    className={`p-4 rounded-2xl text-sm font-medium ${
                        statusMessage.type === 'success' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-rose-50 text-rose-800 border border-rose-200'
                    }`}
                >
                    {statusMessage.text}
                </div>
            )}

            {/* Filter & Search Bar */}
            <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm">
                <div className="relative">
                    <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                        type="text"
                        placeholder="প্রতিষ্ঠানের নাম, প্রধান শিক্ষক, ঠিকানা বা উপজেলা সার্চ করুন..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                    />
                </div>
            </div>

            {/* Data Table */}
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                {loading ? (
                    <div className="p-12 text-center text-slate-500">লোড হচ্ছে...</div>
                ) : filteredSchools.length === 0 ? (
                    <div className="p-12 text-center text-slate-500">কোন প্রতিষ্ঠানের ডেটা পাওয়া যায়নি।</div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm text-slate-700">
                            <thead className="bg-slate-50 text-xs font-semibold text-slate-500 uppercase border-b border-slate-100">
                                <tr>
                                    <th className="px-6 py-4">প্রতিষ্ঠানের নাম ও লোগো</th>
                                    <th className="px-6 py-4">প্রধান শিক্ষক/অধ্যক্ষ</th>
                                    <th className="px-6 py-4">ঠিকানা ও উপজেলা</th>
                                    <th className="px-6 py-4">যোগাযোগ & স্থাপিত</th>
                                    <th className="px-6 py-4 text-center">স্ট্যাটাস</th>
                                    <th className="px-6 py-4 text-right">অ্যাকশন</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {filteredSchools.map((item) => (
                                    <tr key={item._id || item.id} className="hover:bg-slate-50/80 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <img
                                                    src={item.logo || item.cover_image || 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=300'}
                                                    alt={item.name}
                                                    className="w-10 h-10 rounded-xl object-cover border border-slate-200 shrink-0"
                                                />
                                                <div>
                                                    <p className="font-bold text-slate-900 line-clamp-1">{item.name}</p>
                                                    <span className="text-[10px] font-semibold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md">
                                                        {item.subcategory || 'স্কুল'}
                                                    </span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="font-semibold text-emerald-700">{item.head_name || 'N/A'}</p>
                                            <p className="text-xs text-slate-500">{item.head_title || 'প্রধান শিক্ষক/অধ্যক্ষ'}</p>
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="font-medium text-slate-800 line-clamp-1">{item.address || 'N/A'}</p>
                                            <p className="text-xs text-slate-500">{item.upazila || 'দিনাজপুর সদর'}</p>
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="font-medium text-slate-800">{item.contact_number}</p>
                                            <p className="text-xs text-slate-500">স্থাপিত: {item.established_year || 'N/A'}</p>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span
                                                className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${
                                                    item.isApproved ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-amber-50 text-amber-700 border border-amber-200'
                                                }`}
                                            >
                                                {item.isApproved ? 'অনুমোদিত' : 'অপেক্ষমাণ'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    onClick={() => handleToggleApprove(item._id || item.id, item.isApproved)}
                                                    className={`p-2 rounded-xl transition-colors ${
                                                        item.isApproved ? 'bg-amber-50 hover:bg-amber-100 text-amber-700' : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700'
                                                    }`}
                                                    title={item.isApproved ? 'অনুমোদন বাতিল করুন' : 'অনুমোদন করুন'}
                                                >
                                                    {item.isApproved ? <FiXCircle className="w-4 h-4" /> : <FiCheckCircle className="w-4 h-4" />}
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(item._id || item.id)}
                                                    className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 transition-colors"
                                                    title="মুছে ফেলুন"
                                                >
                                                    <FiTrash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            <SchoolFormModal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={() => {
                    setIsFormOpen(false);
                    fetchSchools();
                }}
            />
        </div>
    );
}
