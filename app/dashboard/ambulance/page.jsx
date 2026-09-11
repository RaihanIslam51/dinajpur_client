'use client';

import React, { useState, useEffect } from 'react';
import {
    FiTruck,
    FiSearch,
    FiCheckCircle,
    FiXCircle,
    FiTrash2,
    FiPlus,
    FiPhone,
    FiMapPin,
    FiRefreshCw,
    FiDollarSign,
    FiUserCheck
} from 'react-icons/fi';
import AmbulanceFormModal from '../../../src/features/ambulance/components/AmbulanceFormModal';

export default function AdminAmbulancePage() {
    const [ambulances, setAmbulances] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [statusMessage, setStatusMessage] = useState({ type: '', text: '' });

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    const fetchAmbulances = async () => {
        setLoading(true);
        try {
            const res = await fetch(`${apiBaseUrl}/api/ambulances`);
            const data = await res.json();
            if (res.ok && data.success) {
                setAmbulances(data.data);
            }
        } catch (error) {
            console.error('Error fetching admin ambulances:', error);
            setStatusMessage({ type: 'error', text: 'ডেটা লোড করতে ব্যর্থ হয়েছে' });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAmbulances();
    }, []);

    const handleToggleApprove = async (id, currentStatus) => {
        try {
            const res = await fetch(`${apiBaseUrl}/api/ambulances/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ isApproved: !currentStatus }),
            });
            const data = await res.json();
            if (res.ok && data.success) {
                setStatusMessage({ type: 'success', text: `স্ট্যাটাস সফলভাবে ${!currentStatus ? 'অনুমোদিত' : 'স্থগিত'} করা হয়েছে` });
                fetchAmbulances();
            }
        } catch (error) {
            setStatusMessage({ type: 'error', text: 'অপারেশন ব্যর্থ হয়েছে' });
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('আপনি কি নিশ্চিত যে এই অ্যাম্বুলেন্স এন্ট্রিটি মুছে ফেলতে চান?')) return;
        try {
            const res = await fetch(`${apiBaseUrl}/api/ambulances/${id}`, {
                method: 'DELETE',
            });
            const data = await res.json();
            if (res.ok && data.success) {
                setStatusMessage({ type: 'success', text: 'এন্ট্রি সফলভাবে মুছে ফেলা হয়েছে' });
                fetchAmbulances();
            }
        } catch (error) {
            setStatusMessage({ type: 'error', text: 'ডিলিট করতে সমস্যা হয়েছে' });
        }
    };

    const filteredAmbulances = ambulances.filter((item) => {
        const q = searchTerm.toLowerCase();
        return (
            (item.vehicle_name && item.vehicle_name.toLowerCase().includes(q)) ||
            (item.brand && item.brand.toLowerCase().includes(q)) ||
            (item.model && item.model.toLowerCase().includes(q)) ||
            (item.registration_no && item.registration_no.toLowerCase().includes(q)) ||
            (item.driver_name && item.driver_name.toLowerCase().includes(q)) ||
            (item.address && item.address.toLowerCase().includes(q)) ||
            (item.upazila && item.upazila.toLowerCase().includes(q))
        );
    });

    return (
        <div className="p-6 space-y-6">
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                <div className="flex items-center gap-3">
                    <div className="p-3 bg-red-50 rounded-2xl border border-red-100">
                        <FiTruck className="w-6 h-6 text-red-600" />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold text-slate-900">অ্যাম্বুলেন্স অ্যাডমিন ম্যানেজমেন্ট</h1>
                        <p className="text-xs text-slate-500 mt-0.5">জরুরি অ্যাম্বুলেন্স সেবার তালিকা ও অনুমোদন কন্ট্রোল</p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={fetchAmbulances}
                        className="p-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
                        title="রিফ্রেশ করুন"
                    >
                        <FiRefreshCw className="w-4 h-4" />
                    </button>
                    <button
                        onClick={() => setIsFormOpen(true)}
                        className="py-3 px-4 rounded-2xl bg-red-700 hover:bg-red-800 text-white font-semibold text-xs flex items-center gap-2 shadow-md shadow-red-700/20 transition-all"
                    >
                        <FiPlus className="w-4 h-4" />
                        নতুন অ্যাম্বুলেন্স যোগ করুন
                    </button>
                </div>
            </div>

            {/* Notification alert */}
            {statusMessage.text && (
                <div
                    className={`p-4 rounded-2xl text-sm font-medium ${
                        statusMessage.type === 'success' ? 'bg-red-50 text-red-800 border border-red-200' : 'bg-rose-50 text-rose-800 border border-rose-200'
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
                        placeholder="অ্যাম্বুলেন্সের নাম, ব্র্যান্ড, মডেল, রেজিস্ট্রেশন, ড্রাইভার বা উপজেলা সার্চ করুন..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-red-500 text-sm"
                    />
                </div>
            </div>

            {/* Data Table */}
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                {loading ? (
                    <div className="p-12 text-center text-slate-500">লোড হচ্ছে...</div>
                ) : filteredAmbulances.length === 0 ? (
                    <div className="p-12 text-center text-slate-500">কোন অ্যাম্বুলেন্সের ডেটা পাওয়া যায়নি।</div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm text-slate-700">
                            <thead className="bg-slate-50 text-xs font-semibold text-slate-500 uppercase border-b border-slate-100">
                                <tr>
                                    <th className="px-6 py-4">অ্যাম্বুলেন্স ও রেজিস্ট্রেশন</th>
                                    <th className="px-6 py-4">ড্রাইভার বিবরণ</th>
                                    <th className="px-6 py-4">ভাড়ার বিবরণ</th>
                                    <th className="px-6 py-4">ঠিকানা ও উপজেলা</th>
                                    <th className="px-6 py-4 text-center">স্ট্যাটাস</th>
                                    <th className="px-6 py-4 text-right">অ্যাকশন</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {filteredAmbulances.map((item) => (
                                    <tr key={item._id || item.id} className="hover:bg-slate-50/80 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <img
                                                    src={item.photo || 'https://images.unsplash.com/photo-1587745416684-47953f16f02f?auto=format&fit=crop&q=80&w=400'}
                                                    alt={item.vehicle_name}
                                                    className="w-10 h-10 rounded-xl object-cover border border-slate-200 shrink-0"
                                                />
                                                <div>
                                                    <p className="font-bold text-slate-900 line-clamp-1">{item.vehicle_name}</p>
                                                    <div className="flex items-center gap-2 mt-0.5">
                                                        <span className="text-[10px] font-semibold bg-red-100 text-red-800 px-2 py-0.5 rounded-md">
                                                            {item.subcategory || item.serviceType || 'আইসিইউ'}
                                                        </span>
                                                        <span className="text-[11px] font-mono font-bold text-slate-500">
                                                            {item.registration_no}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="font-semibold text-red-700">{item.driver_name || 'N/A'}</p>
                                            <p className="text-xs text-slate-500">{item.driver_contact || item.contact_number}</p>
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="font-bold text-slate-900">৳{item.rent_per_day} <span className="text-xs font-normal text-slate-500">/দিন</span></p>
                                            {item.rent_per_km && (
                                                <p className="text-xs text-red-700 font-semibold">৳{item.rent_per_km} /কিমি</p>
                                            )}
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="font-medium text-slate-800 line-clamp-1">{item.address || 'N/A'}</p>
                                            <p className="text-xs text-slate-500">{item.upazila || 'দিনাজপুর সদর'}</p>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span
                                                className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${
                                                    item.isApproved ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-amber-50 text-amber-700 border border-amber-200'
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
                                                        item.isApproved ? 'bg-amber-50 hover:bg-amber-100 text-amber-700' : 'bg-red-50 hover:bg-red-100 text-red-700'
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

            <AmbulanceFormModal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={() => {
                    setIsFormOpen(false);
                    fetchAmbulances();
                }}
            />
        </div>
    );
}
