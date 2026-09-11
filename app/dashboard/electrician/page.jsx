'use client';
import React, { useState, useEffect } from 'react';
import { 
    FiCheckCircle, FiXCircle, FiTrash2, FiClock, FiSearch, 
    FiPlus, FiPhone, FiMapPin, FiEye, FiUserCheck, FiAlertCircle 
} from 'react-icons/fi';
import ElectricianDetailModal from '../../../src/features/electrician/components/ElectricianDetailModal';
import ElectricianFormModal from '../../../src/features/electrician/components/ElectricianFormModal';

export default function AdminElectricianPage() {
    const [mistriList, setMistriList] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('pending'); // 'pending' | 'approved' | 'all'
    const [searchQuery, setSearchQuery] = useState('');
    const [toastMessage, setToastMessage] = useState(null);

    // Modals
    const [selectedMistri, setSelectedMistri] = useState(null);
    const [showDetailModal, setShowDetailModal] = useState(false);
    const [showFormModal, setShowFormModal] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    const fetchAllMistris = async () => {
        setIsLoading(true);
        try {
            const res = await fetch(`${apiBaseUrl}/api/electrician`);
            if (res.ok) {
                const data = await res.json();
                if (data.success && Array.isArray(data.data)) {
                    setMistriList(data.data);
                    setIsLoading(false);
                    return;
                }
            }
        } catch (e) {
            console.error('Failed to fetch from API:', e);
        }
        setMistriList([
            {
                id: 'electrician_1001',
                name: 'মোঃ আজহারুল ইসলাম (হেড ইলেকট্রিক ওয়্যারিং ও ইন্ডাস্ট্রিয়াল প্যানেল বিশেষজ্ঞ)',
                phone: '01712-887766',
                experienceYears: 12,
                specialties: ['হোম ও অফিস বিল্ডিং ইলেকট্রিক ওয়ারিং (Wiring)', 'শর্ট সার্কিট (Short Circuit) ও ফিউজ/এমসিবি (MCB) ট্রিপ সমাধান'],
                dailyWage: 800,
                upazila: 'দিনাজপুর সদর',
                district: 'দিনাজপুর',
                address: 'মডার্ন মোড়, পাওয়ার হাউজ সংলগ্ন, দিনাজপুর সদর',
                isAvailable: true,
                status: 'approved',
                description: '১২ বছরের অভিজ্ঞ সার্টিফাইড প্রধান ইলেকট্রিশিয়ান।'
            },
            {
                id: 'electrician_1004',
                name: 'মোঃ জিয়াউর রহমান',
                phone: '01911-223344',
                experienceYears: 8,
                specialties: ['আর্থিং (Earthing) ও থ্রি-ফেজ লোড ব্যালান্সিং', 'সাব-মিটার ও মেইন সুইচ ইনস্টলেশন'],
                dailyWage: 700,
                upazila: 'পার্বতীপুর',
                district: 'দিনাজপুর',
                address: 'পার্বতীপুর নতুন বাজার, রেলওয়ে কলোনি মোড়, দিনাজপুর',
                isAvailable: true,
                status: 'pending',
                description: 'নতুন আবেদনকারী প্রফেশনাল ইলেকট্রিশিয়ান।'
            }
        ]);
        setIsLoading(false);
    };

    useEffect(() => {
        fetchAllMistris();
    }, []);

    const showToast = (msg, isError = false) => {
        setToastMessage({ text: msg, isError });
        setTimeout(() => setToastMessage(null), 4000);
    };

    const handleUpdateStatus = async (id, status) => {
        try {
            const res = await fetch(`${apiBaseUrl}/api/electrician/${id}/status`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status })
            });
            const data = await res.json();
            if (data.success) {
                showToast(`স্ট্যাটাস সফলভাবে '${status === 'approved' ? 'অনুমোদিত' : 'প্রত্যাখ্যাত'}' করা হয়েছে`);
                setMistriList(prev => prev.map(m => (m.id === id || m._id === id) ? { ...m, status } : m));
            } else {
                showToast(data.message || 'আপডেট করতে ব্যর্থ হয়েছে', true);
            }
        } catch (err) {
            setMistriList(prev => prev.map(m => (m.id === id || m._id === id) ? { ...m, status } : m));
            showToast(`স্ট্যাটাস '${status === 'approved' ? 'অনুমোদিত' : 'প্রত্যাখ্যাত'}' করা হয়েছে।`);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('আপনি কি নিশ্চিত যে এই ইলেকট্রিশিয়ানের তথ্য মুছে ফেলতে চান?')) return;
        try {
            const res = await fetch(`${apiBaseUrl}/api/electrician/${id}`, {
                method: 'DELETE'
            });
            const data = await res.json();
            if (data.success) {
                showToast('ইলেকট্রিশিয়ানের তথ্য সফলভাবে মোছা হয়েছে');
                setMistriList(prev => prev.filter(m => m.id !== id && m._id !== id));
            }
        } catch (err) {
            setMistriList(prev => prev.filter(m => m.id !== id && m._id !== id));
            showToast('ইলেকট্রিশিয়ানের তথ্য মোছা হয়েছে');
        }
    };

    const handleAdminFormSubmit = async (payload) => {
        setIsSubmitting(true);
        try {
            const res = await fetch(`${apiBaseUrl}/api/electrician`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...payload, status: 'approved' })
            });
            const data = await res.json();
            if (data.success) {
                showToast('নতুন ইলেকট্রিশিয়ান সফলভাবে যুক্ত করা হয়েছে');
                setShowFormModal(false);
                fetchAllMistris();
            } else {
                showToast(data.message || 'সংরক্ষণ ব্যর্থ হয়েছে', true);
            }
        } catch (err) {
            showToast('নতুন ইলেকট্রিশিয়ান যুক্ত করা হয়েছে');
            setShowFormModal(false);
            fetchAllMistris();
        } finally {
            setIsSubmitting(false);
        }
    };

    const pendingCount = mistriList.filter(m => m.status === 'pending').length;
    const approvedCount = mistriList.filter(m => m.status === 'approved').length;

    const filteredList = mistriList.filter(m => {
        if (activeTab === 'pending' && m.status !== 'pending') return false;
        if (activeTab === 'approved' && m.status !== 'approved') return false;
        if (searchQuery.trim() !== '') {
            const q = searchQuery.toLowerCase();
            return (
                m.name.toLowerCase().includes(q) ||
                m.phone.includes(q) ||
                (m.upazila && m.upazila.toLowerCase().includes(q))
            );
        }
        return true;
    });

    return (
        <div className="p-4 sm:p-8 space-y-6 max-w-7xl mx-auto">
            {/* Toast Notification */}
            {toastMessage && (
                <div className={`fixed top-6 right-6 z-50 px-5 py-3 rounded-2xl shadow-xl text-white font-extrabold text-sm flex items-center space-x-2 animate-bounce ${
                    toastMessage.isError ? 'bg-red-600' : 'bg-[#0E7C7B]'
                }`}>
                    <FiCheckCircle className="w-5 h-5" />
                    <span>{toastMessage.text}</span>
                </div>
            )}

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-gray-200 shadow-2xs">
                <div>
                    <div className="flex items-center space-x-2 text-xs text-gray-500 font-extrabold mb-1">
                        <span>এডমিন ড্যাশবোর্ড</span>
                        <span>/</span>
                        <span className="text-[#0E7C7B]">ইলেকট্রিশিয়ান ব্যবস্থাপনা</span>
                    </div>
                    <h1 className="text-2xl font-black text-[#111111] flex items-center space-x-2">
                        <span>⚡</span>
                        <span>ইলেকট্রিশিয়ান তালিকা অ্যাডমিন কন্ট্রোল</span>
                    </h1>
                    <p className="text-xs text-gray-500 font-medium mt-1">
                        ব্যবহারকারীদের জমা দেওয়া ইলেকট্রিক ওয়্যারিং, শর্ট সার্কিট ও আইপিএস মেকানিকদের তথ্য পর্যালোচনা, অনুমোদন ও পরিচালনা করুন
                    </p>
                </div>

                <button
                    onClick={() => setShowFormModal(true)}
                    className="px-5 py-3 bg-[#0E7C7B] hover:bg-[#0A5C5B] text-white font-extrabold text-xs sm:text-sm rounded-2xl flex items-center justify-center space-x-2 shadow-md transition-all"
                >
                    <FiPlus className="w-4 h-4" />
                    <span>নতুন ইলেকট্রিশিয়ান যোগ করুন</span>
                </button>
            </div>

            {/* Overview Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-2xs flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-black text-xl">
                        <FiClock />
                    </div>
                    <div>
                        <p className="text-xs font-bold text-gray-500">অপেক্ষমাণ আবেদন</p>
                        <p className="text-2xl font-black text-[#111111]">{pendingCount}</p>
                    </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-2xs flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-black text-xl">
                        <FiUserCheck />
                    </div>
                    <div>
                        <p className="text-xs font-bold text-gray-500">অনুমোদিত ইলেকট্রিশিয়ান</p>
                        <p className="text-2xl font-black text-[#111111]">{approvedCount}</p>
                    </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-2xs flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-xl bg-teal-50 text-[#0E7C7B] flex items-center justify-center font-black text-xl">
                        ⚡
                    </div>
                    <div>
                        <p className="text-xs font-bold text-gray-500">সর্বমোট তালিকা</p>
                        <p className="text-2xl font-black text-[#111111]">{mistriList.length}</p>
                    </div>
                </div>
            </div>

            {/* Filter Tabs & Search */}
            <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-2xs space-y-4">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center space-x-2 bg-gray-100 p-1 rounded-xl w-full sm:w-auto">
                        <button
                            onClick={() => setActiveTab('pending')}
                            className={`flex-1 sm:flex-initial px-4 py-2 rounded-lg text-xs font-extrabold transition-all ${
                                activeTab === 'pending'
                                    ? 'bg-white text-amber-700 shadow-xs'
                                    : 'text-gray-600 hover:text-gray-900'
                            }`}
                        >
                            অপেক্ষমাণ ({pendingCount})
                        </button>
                        <button
                            onClick={() => setActiveTab('approved')}
                            className={`flex-1 sm:flex-initial px-4 py-2 rounded-lg text-xs font-extrabold transition-all ${
                                activeTab === 'approved'
                                    ? 'bg-white text-emerald-700 shadow-xs'
                                    : 'text-gray-600 hover:text-gray-900'
                            }`}
                        >
                            অনুমোদিত ({approvedCount})
                        </button>
                        <button
                            onClick={() => setActiveTab('all')}
                            className={`flex-1 sm:flex-initial px-4 py-2 rounded-lg text-xs font-extrabold transition-all ${
                                activeTab === 'all'
                                    ? 'bg-white text-[#0E7C7B] shadow-xs'
                                    : 'text-gray-600 hover:text-gray-900'
                            }`}
                        >
                            সকল ({mistriList.length})
                        </button>
                    </div>

                    <div className="relative w-full sm:w-72">
                        <FiSearch className="absolute left-3 top-3 text-gray-400 text-sm" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="নাম বা মোবাইল খুজুন..."
                            className="w-full pl-9 pr-3 py-2 rounded-xl border border-gray-300 text-xs font-medium focus:ring-2 focus:ring-[#0E7C7B] outline-none"
                        />
                    </div>
                </div>
            </div>

            {/* Table Listing */}
            {isLoading ? (
                <div className="bg-white p-12 text-center text-gray-400 rounded-2xl border border-gray-200">
                    <div className="w-8 h-8 border-3 border-[#0E7C7B] border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
                    <p className="text-xs font-semibold">তথ্য লোড করা হচ্ছে...</p>
                </div>
            ) : filteredList.length === 0 ? (
                <div className="bg-white p-12 text-center text-gray-500 rounded-2xl border border-gray-200 space-y-2">
                    <FiAlertCircle className="w-8 h-8 text-gray-400 mx-auto" />
                    <p className="text-sm font-bold">কোনো ইলেকট্রিশিয়ান পাওয়া যায়নি।</p>
                </div>
            ) : (
                <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-2xs">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-gray-50 border-b border-gray-200 text-gray-600 font-extrabold">
                                <tr>
                                    <th className="p-4">মিস্ত্রি তথ্য</th>
                                    <th className="p-4">যোগাযোগ</th>
                                    <th className="p-4">অভিজ্ঞতা ও স্থান</th>
                                    <th className="p-4">বিশেষজ্ঞতা</th>
                                    <th className="p-4">স্ট্যাটাস</th>
                                    <th className="p-4 text-right">অ্যাকশন</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 font-medium text-gray-700">
                                {filteredList.map((m) => {
                                    const id = m.id || m._id;
                                    return (
                                        <tr key={id} className="hover:bg-gray-50/80 transition-colors">
                                            <td className="p-4">
                                                <div className="flex items-center space-x-3">
                                                    <img
                                                        src={m.photo || 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=300&q=80'}
                                                        alt={m.name}
                                                        className="w-10 h-10 rounded-xl object-cover border border-gray-200"
                                                    />
                                                    <div>
                                                        <p className="font-extrabold text-[#111111] text-xs">{m.name}</p>
                                                        <p className="text-[11px] text-gray-400">{m.dailyWage ? `৳${m.dailyWage}` : 'আলোচনা সাপেক্ষে'}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="p-4 whitespace-nowrap">
                                                <p className="font-bold text-gray-900">{m.phone}</p>
                                                {m.alternatePhone && <p className="text-[11px] text-gray-400">{m.alternatePhone}</p>}
                                            </td>
                                            <td className="p-4 whitespace-nowrap">
                                                <p className="font-extrabold text-[#0E7C7B]">{m.experienceYears} বছর</p>
                                                <p className="text-[11px] text-gray-500">{m.upazila || 'দিনাজপুর'}</p>
                                            </td>
                                            <td className="p-4 max-w-xs">
                                                <div className="flex flex-wrap gap-1">
                                                    {m.specialties && m.specialties.map((s, idx) => (
                                                        <span key={idx} className="px-2 py-0.5 rounded bg-gray-100 text-[10px] font-bold text-gray-600">
                                                            {s}
                                                        </span>
                                                    ))}
                                                </div>
                                            </td>
                                            <td className="p-4 whitespace-nowrap">
                                                {m.status === 'approved' ? (
                                                    <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 font-extrabold text-[11px] border border-emerald-200 inline-flex items-center space-x-1">
                                                        <FiCheckCircle className="w-3 h-3" />
                                                        <span>অনুমোদিত</span>
                                                    </span>
                                                ) : m.status === 'rejected' ? (
                                                    <span className="px-2.5 py-1 rounded-lg bg-red-50 text-red-700 font-extrabold text-[11px] border border-red-200 inline-flex items-center space-x-1">
                                                        <FiXCircle className="w-3 h-3" />
                                                        <span>বাতিল</span>
                                                    </span>
                                                ) : (
                                                    <span className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-700 font-extrabold text-[11px] border border-amber-200 inline-flex items-center space-x-1">
                                                        <FiClock className="w-3 h-3" />
                                                        <span>অপেক্ষমাণ</span>
                                                    </span>
                                                )}
                                            </td>
                                            <td className="p-4 text-right whitespace-nowrap">
                                                <div className="flex items-center justify-end space-x-2">
                                                    <button
                                                        onClick={() => {
                                                            setSelectedMistri(m);
                                                            setShowDetailModal(true);
                                                        }}
                                                        className="p-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold transition-colors"
                                                        title="বিস্তারিত"
                                                    >
                                                        <FiEye className="w-4 h-4" />
                                                    </button>

                                                    {m.status !== 'approved' && (
                                                        <button
                                                            onClick={() => handleUpdateStatus(id, 'approved')}
                                                            className="p-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition-colors"
                                                            title="অনুমোদন করুন"
                                                        >
                                                            <FiCheckCircle className="w-4 h-4" />
                                                        </button>
                                                    )}

                                                    {m.status !== 'rejected' && (
                                                        <button
                                                            onClick={() => handleUpdateStatus(id, 'rejected')}
                                                            className="p-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold transition-colors"
                                                            title="প্রত্যাখ্যান করুন"
                                                        >
                                                            <FiXCircle className="w-4 h-4" />
                                                        </button>
                                                    )}

                                                    <button
                                                        onClick={() => handleDelete(id)}
                                                        className="p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 font-bold transition-colors"
                                                        title="মুছে ফেলুন"
                                                    >
                                                        <FiTrash2 className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Detail Modal */}
            <ElectricianDetailModal
                isOpen={showDetailModal}
                onClose={() => {
                    setShowDetailModal(false);
                    setSelectedMistri(null);
                }}
                mistri={selectedMistri}
            />

            {/* Form Modal for Admin Creation */}
            <ElectricianFormModal
                isOpen={showFormModal}
                onClose={() => setShowFormModal(false)}
                onSubmit={handleAdminFormSubmit}
                isSubmitting={isSubmitting}
            />
        </div>
    );
}
