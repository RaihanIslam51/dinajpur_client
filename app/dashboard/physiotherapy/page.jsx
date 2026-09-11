'use client';

import React, { useState, useEffect } from 'react';
import {
    FiActivity,
    FiSearch,
    FiCheckCircle,
    FiXCircle,
    FiTrash2,
    FiPlus,
    FiPhone,
    FiMapPin,
    FiRefreshCw
} from 'react-icons/fi';
import PhysiotherapyFormModal from '../../../src/features/physiotherapy/components/PhysiotherapyFormModal';

export default function AdminPhysiotherapyPage() {
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [statusMessage, setStatusMessage] = useState({ type: '', text: '' });

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    const fetchDoctors = async () => {
        setLoading(true);
        try {
            const res = await fetch(`${apiBaseUrl}/api/physiotherapy`);
            const data = await res.json();
            if (res.ok && data.success) {
                setDoctors(data.data);
            }
        } catch (error) {
            console.error('Error fetching admin physiotherapy doctors:', error);
            setStatusMessage({ type: 'error', text: 'ডেটা লোড করতে ব্যর্থ হয়েছে' });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDoctors();
    }, []);

    const handleToggleApprove = async (id, currentStatus) => {
        try {
            const res = await fetch(`${apiBaseUrl}/api/physiotherapy/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ isApproved: !currentStatus }),
            });
            const data = await res.json();
            if (res.ok && data.success) {
                setStatusMessage({ type: 'success', text: `স্ট্যাটাস সফলভাবে ${!currentStatus ? 'অনুমোদিত' : 'স্থগিত'} করা হয়েছে` });
                fetchDoctors();
            }
        } catch (error) {
            setStatusMessage({ type: 'error', text: 'অপারেশন ব্যর্থ হয়েছে' });
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('আপনি কি নিশ্চিত যে এই ফিজিওথেরাপিস্ট এন্ট্রিটি মুছে ফেলতে চান?')) return;
        try {
            const res = await fetch(`${apiBaseUrl}/api/physiotherapy/${id}`, {
                method: 'DELETE',
            });
            const data = await res.json();
            if (res.ok && data.success) {
                setStatusMessage({ type: 'success', text: 'এন্ট্রি সফলভাবে মুছে ফেলা হয়েছে' });
                fetchDoctors();
            }
        } catch (error) {
            setStatusMessage({ type: 'error', text: 'ডিলিট করতে সমস্যা হয়েছে' });
        }
    };

    const filteredDoctors = doctors.filter((doc) => {
        const q = searchTerm.toLowerCase();
        return (
            (doc.name && doc.name.toLowerCase().includes(q)) ||
            (doc.speciality && doc.speciality.toLowerCase().includes(q)) ||
            (doc.chamber && doc.chamber.toLowerCase().includes(q)) ||
            (doc.upazila && doc.upazila.toLowerCase().includes(q))
        );
    });

    return (
        <div className="p-6 space-y-6">
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                <div className="flex items-center gap-3">
                    <div className="p-3 bg-cyan-50 rounded-2xl border border-cyan-100">
                        <FiActivity className="w-6 h-6 text-cyan-600" />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold text-slate-900">ফিজিওথেরাপি অ্যাডমিন ম্যানেজমেন্ট</h1>
                        <p className="text-xs text-slate-500 mt-0.5">ফিজিওথেরাপিস্ট ও রিহ্যাবিলিটেশন সেন্টারের তালিকা ও অনুমোদন কন্ট্রোল</p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={fetchDoctors}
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
                        নতুন ফিজিওথেরাপিস্ট যোগ করুন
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
                        placeholder="ফিজিওথেরাপিস্টের নাম, চেম্বার/সেন্টার বা উপজেলা সার্চ করুন..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 text-sm"
                    />
                </div>
            </div>

            {/* Doctors Data Table */}
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                {loading ? (
                    <div className="p-12 text-center text-slate-500">লোড হচ্ছে...</div>
                ) : filteredDoctors.length === 0 ? (
                    <div className="p-12 text-center text-slate-500">কোন ফিজিওথেরাপিস্টের ডেটা পাওয়া যায়নি।</div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm text-slate-700">
                            <thead className="bg-slate-50 text-xs font-semibold text-slate-500 uppercase border-b border-slate-100">
                                <tr>
                                    <th className="px-6 py-4">চিকিৎসকের নাম ও ডিগ্রি</th>
                                    <th className="px-6 py-4">বিশেষজ্ঞতা ও কর্মস্থল</th>
                                    <th className="px-6 py-4">চেম্বার/সেন্টার ও উপজেলা</th>
                                    <th className="px-6 py-4">ফোন ও ফি</th>
                                    <th className="px-6 py-4 text-center">স্ট্যাটাস</th>
                                    <th className="px-6 py-4 text-right">অ্যাকশন</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {filteredDoctors.map((doc) => (
                                    <tr key={doc._id || doc.id} className="hover:bg-slate-50/80 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <img
                                                    src={doc.image || doc.photo || 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=400'}
                                                    alt={doc.name}
                                                    className="w-10 h-10 rounded-xl object-cover border border-slate-200 shrink-0"
                                                />
                                                <div>
                                                    <p className="font-bold text-slate-900">{doc.name}</p>
                                                    <p className="text-xs text-slate-500">{doc.degree || doc.degrees}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="font-semibold text-cyan-700">{doc.speciality || doc.serviceType}</p>
                                            <p className="text-xs text-slate-500">{doc.workplace || doc.hospitalAffiliation}</p>
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="font-medium text-slate-800">{doc.chamber || doc.address}</p>
                                            <p className="text-xs text-slate-500">{doc.upazila}</p>
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="font-medium text-slate-800">{doc.phone}</p>
                                            <p className="text-xs text-cyan-700 font-semibold">{doc.fee ? doc.fee : `৳${doc.visitingFee}`}</p>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span
                                                className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${
                                                    doc.isApproved ? 'bg-cyan-50 text-cyan-700 border border-cyan-200' : 'bg-amber-50 text-amber-700 border border-amber-200'
                                                }`}
                                            >
                                                {doc.isApproved ? 'অনুমোদিত' : 'অপেক্ষমাণ'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    onClick={() => handleToggleApprove(doc._id || doc.id, doc.isApproved)}
                                                    className={`p-2 rounded-xl transition-colors ${
                                                        doc.isApproved ? 'bg-amber-50 hover:bg-amber-100 text-amber-700' : 'bg-cyan-50 hover:bg-cyan-100 text-cyan-700'
                                                    }`}
                                                    title={doc.isApproved ? 'অনুমোদন বাতিল করুন' : 'অনুমোদন করুন'}
                                                >
                                                    {doc.isApproved ? <FiXCircle className="w-4 h-4" /> : <FiCheckCircle className="w-4 h-4" />}
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(doc._id || doc.id)}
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

            <PhysiotherapyFormModal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmitSuccess={fetchDoctors}
            />
        </div>
    );
}
