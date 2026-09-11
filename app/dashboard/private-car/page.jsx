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
import PrivateCarFormModal from '../../../src/features/privateCar/components/PrivateCarFormModal';

export default function AdminPrivateCarPage() {
    const [cars, setCars] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [statusMessage, setStatusMessage] = useState({ type: '', text: '' });

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    const fetchCars = async () => {
        setLoading(true);
        try {
            const res = await fetch(`${apiBaseUrl}/api/private-cars`);
            const data = await res.json();
            if (res.ok && data.success) {
                setCars(data.data);
            }
        } catch (error) {
            console.error('Error fetching admin private cars:', error);
            setStatusMessage({ type: 'error', text: 'ডেটা লোড করতে ব্যর্থ হয়েছে' });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCars();
    }, []);

    const handleToggleApprove = async (id, currentStatus) => {
        try {
            const res = await fetch(`${apiBaseUrl}/api/private-cars/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ isApproved: !currentStatus }),
            });
            const data = await res.json();
            if (res.ok && data.success) {
                setStatusMessage({ type: 'success', text: `স্ট্যাটাস সফলভাবে ${!currentStatus ? 'অনুমোদিত' : 'স্থগিত'} করা হয়েছে` });
                fetchCars();
            }
        } catch (error) {
            setStatusMessage({ type: 'error', text: 'অপারেশন ব্যর্থ হয়েছে' });
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('আপনি কি নিশ্চিত যে এই প্রাইভেট কার এন্ট্রিটি মুছে ফেলতে চান?')) return;
        try {
            const res = await fetch(`${apiBaseUrl}/api/private-cars/${id}`, {
                method: 'DELETE',
            });
            const data = await res.json();
            if (res.ok && data.success) {
                setStatusMessage({ type: 'success', text: 'এন্ট্রি সফলভাবে মুছে ফেলা হয়েছে' });
                fetchCars();
            }
        } catch (error) {
            setStatusMessage({ type: 'error', text: 'ডিলিট করতে সমস্যা হয়েছে' });
        }
    };

    const handleCreateCar = async (formData) => {
        try {
            const res = await fetch(`${apiBaseUrl}/api/private-cars`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...formData, isApproved: true })
            });
            const data = await res.json();
            if (res.ok && data.success) {
                setStatusMessage({ type: 'success', text: 'নতুন প্রাইভেট কার সফলভাবে যুক্ত হয়েছে!' });
                setIsFormOpen(false);
                fetchCars();
            } else {
                setStatusMessage({ type: 'error', text: data.message || 'যুক্ত করতে ব্যর্থ হয়েছে' });
            }
        } catch (error) {
            setStatusMessage({ type: 'error', text: 'নেটওয়ার্ক এরর 발생' });
        }
    };

    const filteredCars = cars.filter((item) => {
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
                    <div className="p-3 bg-cyan-50 rounded-2xl border border-cyan-100">
                        <FiTruck className="w-6 h-6 text-cyan-600" />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold text-slate-900">প্রাইভেট কার অ্যাডমিন ম্যানেজমেন্ট</h1>
                        <p className="text-xs text-slate-500 mt-0.5">রেন্টাল প্রাইভেট কারের তালিকা ও অনুমোদন কন্ট্রোল</p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={fetchCars}
                        className="p-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
                        title="রিফ্রেশ করুন"
                    >
                        <FiRefreshCw className="w-4 h-4" />
                    </button>
                    <button
                        onClick={() => setIsFormOpen(true)}
                        className="py-3 px-4 rounded-2xl bg-cyan-700 hover:bg-cyan-800 text-white font-semibold text-xs flex items-center gap-2 shadow-md shadow-cyan-700/20 transition-all"
                    >
                        <FiPlus className="w-4 h-4" />
                        নতুন প্রাইভেট কার যোগ করুন
                    </button>
                </div>
            </div>

            {/* Notification alert */}
            {statusMessage.text && (
                <div
                    className={`p-4 rounded-2xl text-sm font-medium ${
                        statusMessage.type === 'success' ? 'bg-cyan-50 text-cyan-800 border border-cyan-200' : 'bg-rose-50 text-rose-800 border border-rose-200'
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
                        placeholder="কারের নাম, ব্র্যান্ড, মডেল, রেজিস্ট্রেশন, ড্রাইভার বা উপজেলা সার্চ করুন..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 text-sm"
                    />
                </div>
            </div>

            {/* Data Table */}
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                {loading ? (
                    <div className="p-12 text-center text-slate-500 text-sm">ডেটা লোড হচ্ছে...</div>
                ) : filteredCars.length === 0 ? (
                    <div className="p-12 text-center text-slate-400 text-sm">কোনো প্রাইভেট কার এন্ট্রি পাওয়া যায়নি</div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse text-xs">
                            <thead>
                                <tr className="bg-slate-50 border-b border-slate-100 text-slate-600 font-bold uppercase tracking-wider">
                                    <th className="p-4">গাড়ির নাম / ব্র্যান্ড</th>
                                    <th className="p-4">টাইপ / রেজিস্ট্রেশন</th>
                                    <th className="p-4">ড্রাইভার তথ্য</th>
                                    <th className="p-4">ভাড়ার হার</th>
                                    <th className="p-4">উপজেলা / ঠিকানা</th>
                                    <th className="p-4">স্ট্যাটাস</th>
                                    <th className="p-4 text-right">অ্যাকশন</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 text-slate-700">
                                {filteredCars.map((item) => (
                                    <tr key={item._id || item.id} className="hover:bg-slate-50/50 transition-colors">
                                        <td className="p-4">
                                            <div className="font-bold text-slate-900">{item.vehicle_name}</div>
                                            <div className="text-[11px] text-slate-500">{item.brand} {item.model}</div>
                                        </td>
                                        <td className="p-4">
                                            <span className="inline-block bg-cyan-50 text-cyan-800 text-[10px] px-2 py-0.5 rounded-full font-bold mb-1">
                                                {item.car_type || item.subcategory || 'সেডান'}
                                            </span>
                                            <div className="font-mono text-slate-500">{item.registration_no || 'N/A'}</div>
                                        </td>
                                        <td className="p-4">
                                            <div className="font-medium text-slate-900 flex items-center gap-1">
                                                <FiUserCheck className="text-cyan-600 w-3 h-3" />
                                                <span>{item.driver_name || 'N/A'}</span>
                                            </div>
                                            <div className="text-[11px] text-slate-500 flex items-center gap-1">
                                                <FiPhone className="w-3 h-3" />
                                                <span>{item.driver_contact || item.contact_number || 'N/A'}</span>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <div className="font-bold text-cyan-900">৳{item.rent_per_day}/দিন</div>
                                            {item.rent_per_hour && (
                                                <div className="text-[10px] text-slate-500">৳{item.rent_per_hour}/ঘণ্টা</div>
                                            )}
                                        </td>
                                        <td className="p-4">
                                            <div className="font-bold text-slate-800">{item.upazila}</div>
                                            <div className="text-[11px] text-slate-500 truncate max-w-[150px]">{item.address}</div>
                                        </td>
                                        <td className="p-4">
                                            <button
                                                onClick={() => handleToggleApprove(item._id || item.id, item.isApproved)}
                                                className={`px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 border transition-colors ${
                                                    item.isApproved
                                                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                                                        : 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100'
                                                }`}
                                            >
                                                {item.isApproved ? (
                                                    <>
                                                        <FiCheckCircle className="w-3 h-3" /> অনুমোদিত
                                                    </>
                                                ) : (
                                                    <>
                                                        <FiXCircle className="w-3 h-3" /> পেন্ডিং
                                                    </>
                                                )}
                                            </button>
                                        </td>
                                        <td className="p-4 text-right">
                                            <button
                                                onClick={() => handleDelete(item._id || item.id)}
                                                className="p-2 text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
                                                title="মুছে ফেলুন"
                                            >
                                                <FiTrash2 className="w-4 h-4" />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Create Modal */}
            <PrivateCarFormModal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleCreateCar}
            />
        </div>
    );
}
