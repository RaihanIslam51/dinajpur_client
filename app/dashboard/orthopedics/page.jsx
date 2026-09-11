'use client';
import React, { useState, useEffect } from 'react';
import { 
    FiSearch, FiCheckCircle, FiXCircle, FiTrash2, 
    FiPhone, FiMapPin, FiRefreshCw, FiAward, FiActivity, FiDollarSign 
} from 'react-icons/fi';

export default function AdminOrthopedicsDashboard() {
    const [specialists, setSpecialists] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filterStatus, setFilterStatus] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedUpazila, setSelectedUpazila] = useState('all');
    const [actionLoading, setActionLoading] = useState({});

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    const fetchOrthopedicsData = async () => {
        try {
            setLoading(true);
            const res = await fetch(`${apiBaseUrl}/api/orthopedics`);
            if (res.ok) {
                const data = await res.json();
                if (data.success) {
                    setSpecialists(data.data);
                }
            }
        } catch (err) {
            console.error('Failed to fetch orthopedics data:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrthopedicsData();
    }, []);

    const handleUpdateStatus = async (id, status) => {
        try {
            setActionLoading(prev => ({ ...prev, [id]: true }));
            const res = await fetch(`${apiBaseUrl}/api/orthopedics/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status })
            });
            if (res.ok) {
                setSpecialists(prev => prev.map(item => item._id === id ? { ...item, status } : item));
            }
        } catch (err) {
            console.error('Failed to update status:', err);
        } finally {
            setActionLoading(prev => ({ ...prev, [id]: false }));
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('আপনি কি নিশ্চিত যে এই অর্থোপেডিক সেবার তথ্য মুছে ফেলতে চান?')) return;
        try {
            setActionLoading(prev => ({ ...prev, [id]: true }));
            const res = await fetch(`${apiBaseUrl}/api/orthopedics/${id}`, {
                method: 'DELETE'
            });
            if (res.ok) {
                setSpecialists(prev => prev.filter(item => item._id !== id));
            }
        } catch (err) {
            console.error('Failed to delete item:', err);
        } finally {
            setActionLoading(prev => ({ ...prev, [id]: false }));
        }
    };

    const filteredSpecialists = specialists.filter(item => {
        const matchesStatus = filterStatus === 'all' || item.status === filterStatus;
        const matchesUpazila = selectedUpazila === 'all' || item.upazila === selectedUpazila;
        const matchesSearch = 
            (item.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            (item.phone || '').includes(searchTerm) ||
            (item.upazila || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            (item.degrees && item.degrees.toLowerCase().includes(searchTerm.toLowerCase()));

        return matchesStatus && matchesUpazila && matchesSearch;
    });

    const pendingCount = specialists.filter(d => d.status === 'pending').length;
    const approvedCount = specialists.filter(d => d.status === 'approved').length;

    return (
        <div className="p-6 space-y-6 bg-slate-50/50 min-h-screen">
            
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-gray-200/80 shadow-xs">
                <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                        <FiActivity className="w-5 h-5 text-amber-800" />
                        <h1 className="text-xl font-black text-gray-900">
                            অর্থোপেডিক & হাড়-জোড় সেবা অ্যাডমিন প্যানেল (Orthopedics Management)
                        </h1>
                    </div>
                    <p className="text-xs text-gray-500 font-medium">
                        দিনাজপুর জেলার নিবন্ধিত অর্থোপেডিক সার্জন, ট্রমা সেন্টার, জয়েন্ট রিপ্লেসমেন্ট ও বাত-ব্যথা চিকিৎসকদের তথ্য পরিচালনা করুন।
                    </p>
                </div>

                <div className="flex items-center space-x-3">
                    <button
                        onClick={fetchOrthopedicsData}
                        className="p-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors"
                        title="রিফ্রেশ করুন"
                    >
                        <FiRefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                    </button>
                    <div className="flex space-x-2 text-xs font-bold">
                        <span className="px-3 py-1.5 rounded-xl bg-amber-50 text-amber-900 border border-amber-200">
                            অপেক্ষমাণ: {pendingCount}
                        </span>
                        <span className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-900 border border-emerald-200">
                            অনুমোদিত: {approvedCount}
                        </span>
                    </div>
                </div>
            </div>

            {/* Controls Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 bg-white p-4 rounded-2xl border border-gray-200/80 shadow-xs text-xs">
                <div className="sm:col-span-6 relative">
                    <FiSearch className="absolute left-3.5 top-3 text-gray-400 w-4 h-4" />
                    <input
                        type="text"
                        placeholder="নাম, ফোন বা ডিগ্রি দিয়ে খুঁজুন..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-800"
                    />
                </div>

                <div className="sm:col-span-3">
                    <select
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-800 bg-white font-bold"
                    >
                        <option value="all">সকল স্ট্যাটাস</option>
                        <option value="approved">অনুমোদিত</option>
                        <option value="pending">অপেক্ষমাণ (Pending)</option>
                        <option value="rejected">বাতিলকৃত</option>
                    </select>
                </div>

                <div className="sm:col-span-3">
                    <select
                        value={selectedUpazila}
                        onChange={(e) => setSelectedUpazila(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-800 bg-white font-bold"
                    >
                        <option value="all">সকল উপজেলা</option>
                        <option value="দিনাজপুর সদর">দিনাজপুর সদর</option>
                        <option value="বীরগঞ্জ">বীরগঞ্জ</option>
                        <option value="পার্বতীপুর">পার্বতীপুর</option>
                        <option value="ফুলবাড়ী">ফুলবাড়ী</option>
                        <option value="বোচাগঞ্জ">বোচাগঞ্জ</option>
                        <option value="চিরিরবন্দর">চিরিরবন্দর</option>
                        <option value="নবাবগঞ্জ">নবাবগঞ্জ</option>
                        <option value="বিরামপুর">বিরামপুর</option>
                    </select>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-3xl border border-gray-200/80 shadow-xs overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-100 text-[11px] font-extrabold text-gray-500 uppercase tracking-wider">
                                <th className="py-3.5 px-4">ডাক্তার / সেন্টারের নাম</th>
                                <th className="py-3.5 px-4">ক্যাটাগরি & ডিগ্রি</th>
                                <th className="py-3.5 px-4">উপজেলা & ঠিকানা</th>
                                <th className="py-3.5 px-4">যোগাযোগ & ফি</th>
                                <th className="py-3.5 px-4">স্ট্যাটাস</th>
                                <th className="py-3.5 px-4 text-right">অ্যাকশন</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 text-xs font-medium">
                            {loading ? (
                                <tr>
                                    <td colSpan={6} className="text-center py-12 text-gray-500 font-bold">
                                        লোড হচ্ছে...
                                    </td>
                                </tr>
                            ) : filteredSpecialists.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="text-center py-12 text-gray-500 font-bold">
                                        কোনো তথ্য পাওয়া যায়নি
                                    </td>
                                </tr>
                            ) : (
                                filteredSpecialists.map((item) => (
                                    <tr key={item._id || item.id} className="hover:bg-gray-50/80 transition-colors">
                                        <td className="py-3.5 px-4">
                                            <div className="flex items-center space-x-3">
                                                <img 
                                                    src={item.photo || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80'} 
                                                    alt={item.name}
                                                    className="w-10 h-10 rounded-xl object-cover border border-amber-100"
                                                />
                                                <div>
                                                    <span className="font-extrabold text-gray-900 block">{item.name}</span>
                                                    <span className="text-[10px] text-gray-400 font-bold">{item.experienceYears || 0} বছর অভিজ্ঞতা</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-3.5 px-4">
                                            <span className="font-bold text-amber-950 block">{item.serviceType}</span>
                                            <span className="text-[11px] text-gray-500 truncate max-w-[200px] block">{item.degrees}</span>
                                        </td>
                                        <td className="py-3.5 px-4">
                                            <span className="font-bold text-gray-800 block">{item.upazila}</span>
                                            <span className="text-[11px] text-gray-500 truncate max-w-[180px] block">{item.address}</span>
                                        </td>
                                        <td className="py-3.5 px-4">
                                            <span className="font-bold text-gray-900 block">{item.phone}</span>
                                            <span className="text-[11px] font-extrabold text-amber-950 block">৳{item.visitingFee || 0}</span>
                                        </td>
                                        <td className="py-3.5 px-4">
                                            {item.status === 'approved' && (
                                                <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-900 text-[10px] font-extrabold border border-emerald-200">
                                                    অনুমোদিত
                                                </span>
                                            )}
                                            {item.status === 'pending' && (
                                                <span className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-900 text-[10px] font-extrabold border border-amber-200">
                                                    অপেক্ষমাণ
                                                </span>
                                            )}
                                            {item.status === 'rejected' && (
                                                <span className="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-900 text-[10px] font-extrabold border border-rose-200">
                                                    বাতিল
                                                </span>
                                            )}
                                        </td>
                                        <td className="py-3.5 px-4 text-right">
                                            <div className="flex items-center justify-end space-x-1.5">
                                                {item.status !== 'approved' && (
                                                    <button
                                                        onClick={() => handleUpdateStatus(item._id || item.id, 'approved')}
                                                        disabled={actionLoading[item._id || item.id]}
                                                        className="p-1.5 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-800 transition-colors"
                                                        title="অনুমোদন করুন"
                                                    >
                                                        <FiCheckCircle className="w-4 h-4" />
                                                    </button>
                                                )}

                                                {item.status !== 'rejected' && (
                                                    <button
                                                        onClick={() => handleUpdateStatus(item._id || item.id, 'rejected')}
                                                        disabled={actionLoading[item._id || item.id]}
                                                        className="p-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-800 transition-colors"
                                                        title="বাতিল করুন"
                                                    >
                                                        <FiXCircle className="w-4 h-4" />
                                                    </button>
                                                )}

                                                <button
                                                    onClick={() => handleDelete(item._id || item.id)}
                                                    disabled={actionLoading[item._id || item.id]}
                                                    className="p-1.5 rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-800 transition-colors"
                                                    title="মুছে ফেলুন"
                                                >
                                                    <FiTrash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
