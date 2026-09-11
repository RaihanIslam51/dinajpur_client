'use client';
import React, { useState, useEffect } from 'react';

const getTypeDetails = (type) => {
    switch (type) {
        case 'urgent':
            return {
                label: 'জরুরি নোটিশ',
                badgeBg: 'bg-red-600 text-white',
                border: 'border-red-200',
                cardBg: 'bg-red-50/50',
                text: 'text-red-700'
            };
        case 'warning':
            return {
                label: 'সতর্কতা বার্তা',
                badgeBg: 'bg-amber-500 text-white',
                border: 'border-amber-200',
                cardBg: 'bg-amber-50/50',
                text: 'text-amber-800'
            };
        case 'update':
            return {
                label: 'পোর্টাল আপডেট',
                badgeBg: 'bg-blue-600 text-white',
                border: 'border-blue-200',
                cardBg: 'bg-blue-50/50',
                text: 'text-blue-800'
            };
        case 'info':
        default:
            return {
                label: 'সাধারণ তথ্য',
                badgeBg: 'bg-[#0E7C7B] text-white',
                border: 'border-teal-200',
                cardBg: 'bg-teal-50/50',
                text: 'text-[#0E7C7B]'
            };
    }
};

export default function AdminNotificationsPage() {
    const [notifications, setNotifications] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [toastMessage, setToastMessage] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    // Form State
    const [formData, setFormData] = useState({
        title: '',
        message: '',
        type: 'info',
        targetLink: '',
        createdBy: 'দিনাজপুর স্মার্ট সিটি এডমিন'
    });

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    const fetchNotifications = async () => {
        setIsLoading(true);
        try {
            const res = await fetch(`${apiBaseUrl}/api/notifications`);
            if (res.ok) {
                const data = await res.json();
                if (data.success && Array.isArray(data.data)) {
                    setNotifications(data.data);
                    setIsLoading(false);
                    return;
                }
            }
        } catch (err) {
            console.error('Failed to fetch from API:', err);
        }
        // Fallback sample
        setNotifications([
            {
                id: 'notif_1001',
                title: 'বিশেষ পরিবেশ ও বর্জ্য ব্যবস্থাপনা নির্দেশনা',
                message: 'পৌরসভার ১ ও ২ নং ওয়ার্ডে আগামীকাল পরিচ্ছন্নতা অভিযান ও বর্জ্য অপসারণ কার্যক্রম পরিচালিত হবে। নির্দিষ্ট স্থানে ময়লা ফেলার অনুরোধ করা হচ্ছে।',
                type: 'info',
                targetLink: '/municipal-services',
                createdBy: 'দিনাজপুর পৌরসভা',
                createdAt: new Date(Date.now() - 15 * 60000).toISOString()
            },
            {
                id: 'notif_1002',
                title: 'জরুরি আবহাওয়া ও কালবৈশাখী ঝড়ের সতর্কতা',
                message: 'দিনাজপুর জেলা জুড়ে আজ সন্ধ্যায় কালবৈশাখী ঝড় ও ভারী বৃষ্টির সম্ভাবনা রয়েছে। সম্মানিত নাগরিকদের নিরাপদ আশ্রয়ে থাকার পরামর্শ দেওয়া হচ্ছে।',
                type: 'urgent',
                targetLink: '',
                createdBy: 'জেলা প্রশাসন দিনাজপুর',
                createdAt: new Date(Date.now() - 2 * 3600000).toISOString()
            }
        ]);
        setIsLoading(false);
    };

    useEffect(() => {
        fetchNotifications();
    }, []);

    const showToast = (msg, isError = false) => {
        setToastMessage({ text: msg, isError });
        setTimeout(() => setToastMessage(null), 4000);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.title.trim() || !formData.message.trim()) {
            showToast('দয়া করে নোটিফিকেশনের শিরোনাম ও বার্তা উভয়ই লিখুন', true);
            return;
        }

        setIsSubmitting(true);
        try {
            const res = await fetch(`${apiBaseUrl}/api/notifications`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            const data = await res.json();
            if (data.success) {
                showToast('নোটিফিকেশন সফলভাবে প্রচার (Broadcast) করা হয়েছে!');
                setFormData({
                    title: '',
                    message: '',
                    type: 'info',
                    targetLink: '',
                    createdBy: 'দিনাজপুর স্মার্ট সিটি এডমিন'
                });
                fetchNotifications();
            } else {
                showToast(data.message || 'নোটিফিকেশন পাঠাতে ব্যর্থ হয়েছে', true);
            }
        } catch (err) {
            console.error(err);
            // Local push fallback
            const newItem = {
                id: 'notif_' + Date.now(),
                ...formData,
                createdAt: new Date().toISOString()
            };
            setNotifications([newItem, ...notifications]);
            showToast('নোটিফিকেশন সফলভাবে যুক্ত করা হয়েছে!');
            setFormData({
                title: '',
                message: '',
                type: 'info',
                targetLink: '',
                createdBy: 'দিনাজপুর স্মার্ট সিটি এডমিন'
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('আপনি কি নিশ্চিত যে এই নোটিফিকেশনটি মুছে ফেলতে চান?')) return;

        try {
            const res = await fetch(`${apiBaseUrl}/api/notifications/${id}`, {
                method: 'DELETE'
            });
            const data = await res.json();
            if (data.success) {
                showToast('নোটিফিকেশন ডিলিট করা হয়েছে');
            }
        } catch (err) {
            console.error(err);
        }
        setNotifications(notifications.filter(n => (n.id || n._id) !== id));
    };

    const filteredNotifications = notifications.filter(n =>
        n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        n.message.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="p-4 sm:p-8 max-w-7xl mx-auto space-y-8">
            {/* Toast Notification Alert */}
            {toastMessage && (
                <div className={`fixed top-6 right-6 z-50 px-5 py-3.5 rounded-xl shadow-2xl text-white font-bold flex items-center space-x-3 transition-all animate-bounce ${
                    toastMessage.isError ? 'bg-red-600' : 'bg-[#0E7C7B]'
                }`}>
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{toastMessage.text}</span>
                </div>
            )}

            {/* Header Title */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200/80 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <div className="flex items-center space-x-3 mb-2">
                        <div className="p-3 bg-teal-50 text-[#0E7C7B] rounded-xl border border-teal-200">
                            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                            </svg>
                        </div>
                        <div>
                            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#111111]">
                                নোটিফিকেশন ব্রডকাস্ট সেন্টার
                            </h1>
                            <p className="text-sm text-gray-500 font-medium mt-0.5">
                                এখান থেকে নাগরিকদের কাছে তাৎক্ষণিক ঘোষণা, জরুরি নোটিশ ও আপডেট পাঠাতে পারবেন।
                            </p>
                        </div>
                    </div>
                </div>

                {/* Quick Stats Badges */}
                <div className="flex items-center gap-3">
                    <div className="px-4 py-3 bg-teal-50 border border-teal-200 rounded-xl text-center min-w-[100px]">
                        <span className="text-2xl font-black text-[#0E7C7B] block">{notifications.length}</span>
                        <span className="text-xs font-bold text-gray-600">মোট প্রেরিত</span>
                    </div>
                    <div className="px-4 py-3 bg-red-50 border border-red-200 rounded-xl text-center min-w-[100px]">
                        <span className="text-2xl font-black text-red-600 block">
                            {notifications.filter(n => n.type === 'urgent').length}
                        </span>
                        <span className="text-xs font-bold text-gray-600">জরুরি নোটিশ</span>
                    </div>
                </div>
            </div>

            {/* Main Form & Preview Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Form Column */}
                <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-gray-200/80 shadow-xs space-y-6">
                    <div className="border-b border-gray-100 pb-4 flex items-center space-x-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#0E7C7B]"></span>
                        <h2 className="text-xl font-bold text-[#111111]">নতুন নোটিফিকেশন তৈরি করুন</h2>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Title */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1.5">
                                নোটিফিকেশনের শিরোনাম <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                placeholder="উদাহরণ: বিশেষ স্বাস্থ্য ক্যাম্পাইন / আবহাওয়া সতর্কতা"
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] outline-none text-sm font-medium transition-all"
                                required
                            />
                        </div>

                        {/* Category Type */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">
                                নোটিফিকেশনের ধরন (Type) <span className="text-red-500">*</span>
                            </label>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                {[
                                    { id: 'info', label: 'সাধারণ তথ্য', color: 'teal' },
                                    { id: 'urgent', label: 'জরুরি নোটিশ', color: 'red' },
                                    { id: 'warning', label: 'সতর্কতা বার্তা', color: 'amber' },
                                    { id: 'update', label: 'পোর্টাল আপডেট', color: 'blue' },
                                ].map((typeItem) => (
                                    <button
                                        key={typeItem.id}
                                        type="button"
                                        onClick={() => setFormData({ ...formData, type: typeItem.id })}
                                        className={`p-3 rounded-xl border text-xs font-extrabold text-center transition-all ${
                                            formData.type === typeItem.id
                                                ? 'bg-[#0E7C7B] text-white border-[#0E7C7B] shadow-sm ring-2 ring-[#0E7C7B]/30'
                                                : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                                        }`}
                                    >
                                        {typeItem.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Message */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1.5">
                                বিস্তারিত বার্তা <span className="text-red-500">*</span>
                            </label>
                            <textarea
                                rows={4}
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                placeholder="নাগরিকদের উদ্দেশ্য বিস্তারিত বিষয় এখানে সুস্পষ্টভাবে লিখুন..."
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] outline-none text-sm font-medium transition-all"
                                required
                            ></textarea>
                        </div>

                        {/* Target Link & Sender Name */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1.5">
                                    অ্যাকশন লিঙ্ক (ঐচ্ছিক)
                                </label>
                                <input
                                    type="text"
                                    value={formData.targetLink}
                                    onChange={(e) => setFormData({ ...formData, targetLink: e.target.value })}
                                    placeholder="e.g. /complaint, /hospitals"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] outline-none text-sm font-medium transition-all"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1.5">
                                    প্রেরকের নাম
                                </label>
                                <input
                                    type="text"
                                    value={formData.createdBy}
                                    onChange={(e) => setFormData({ ...formData, createdBy: e.target.value })}
                                    placeholder="e.g. জেলা প্রশাসন, পৌরসভা"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] outline-none text-sm font-medium transition-all"
                                />
                            </div>
                        </div>

                        {/* Submit Button */}
                        <div className="pt-2">
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full py-3.5 px-6 rounded-xl bg-[#0E7C7B] hover:bg-[#0A5C5B] text-white font-extrabold text-base shadow-md hover:shadow-lg transition-all flex items-center justify-center space-x-2"
                            >
                                {isSubmitting ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                        <span>প্রচার করা হচ্ছে...</span>
                                    </>
                                ) : (
                                    <>
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                        </svg>
                                        <span>নোটিফিকেশন প্রচার করুন (Publish Now)</span>
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </div>

                {/* Live Card Preview Column */}
                <div className="lg:col-span-5 space-y-6">
                    <div className="bg-white p-6 rounded-2xl border border-gray-200/80 shadow-xs">
                        <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-4">
                            <h3 className="text-base font-bold text-[#111111] flex items-center space-x-2">
                                <span className="w-2 h-2 rounded-full bg-[#0E7C7B] animate-pulse"></span>
                                <span>লাইভ প্রিভিউ (Live Preview)</span>
                            </h3>
                            <span className="text-xs text-gray-400 font-semibold">নেভিগেশন বারে যেভাবে দেখাবে</span>
                        </div>

                        {/* Mock Card Preview Container */}
                        <div className="bg-gray-50 p-4 rounded-xl border border-dashed border-gray-300">
                            {(() => {
                                const details = getTypeDetails(formData.type);
                                return (
                                    <div className={`p-4 rounded-xl border ${details.border} ${details.cardBg} bg-white shadow-xs space-y-2`}>
                                        <div className="flex items-center justify-between">
                                            <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-extrabold ${details.badgeBg}`}>
                                                {details.label}
                                            </span>
                                            <span className="text-[11px] text-gray-400 font-semibold">এইমাত্র</span>
                                        </div>

                                        <h4 className="font-bold text-sm text-[#111111]">
                                            {formData.title.trim() || 'নোটিফিকেশনের শিরোনাম দেখাবে'}
                                        </h4>

                                        <p className="text-xs text-gray-600 leading-relaxed">
                                            {formData.message.trim() || 'এখানে বিস্তারিত বার্তা প্রদর্শন করবে...'}
                                        </p>

                                        {formData.targetLink && (
                                            <div className="text-xs font-bold text-[#0E7C7B]">
                                                লিঙ্ক: {formData.targetLink} →
                                            </div>
                                        )}

                                        <p className="text-[10px] text-gray-400 font-medium pt-1">
                                            প্রেরক: {formData.createdBy || 'দিনাজপুর এডমিন'}
                                        </p>
                                    </div>
                                );
                            })()}
                        </div>
                    </div>
                </div>
            </div>

            {/* Published Notifications List */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200/80 shadow-xs space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-4">
                    <div>
                        <h2 className="text-xl font-bold text-[#111111]">প্রেরিত নোটিফিকেশন তালিকা ({filteredNotifications.length})</h2>
                        <p className="text-xs text-gray-500 font-medium">পূর্বে প্রকাশিত সকল নোটিফিকেশন পরিচালন করুন</p>
                    </div>

                    {/* Search Bar */}
                    <div className="w-full sm:w-72">
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="খুঁজুন (শিরোনাম বা বার্তা)..."
                            className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E7C7B] outline-none text-xs font-medium"
                        />
                    </div>
                </div>

                {isLoading ? (
                    <div className="p-12 text-center text-gray-400">
                        <div className="w-8 h-8 border-3 border-[#0E7C7B] border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
                        <p className="text-sm font-semibold">নোটিফিকেশন লোড করা হচ্ছে...</p>
                    </div>
                ) : filteredNotifications.length === 0 ? (
                    <div className="p-12 text-center text-gray-400">
                        <p className="text-base font-bold text-gray-600 mb-1">কোনো নোটিফিকেশন পাওয়া যায়নি</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {filteredNotifications.map((item) => {
                            const id = item.id || item._id;
                            const details = getTypeDetails(item.type);

                            return (
                                <div
                                    key={id}
                                    className={`p-5 rounded-2xl border ${details.border} bg-white shadow-2xs hover:shadow-md transition-all flex flex-col justify-between relative group`}
                                >
                                    <div>
                                        <div className="flex items-center justify-between mb-3">
                                            <span className={`px-2.5 py-1 rounded-md text-[10px] font-extrabold ${details.badgeBg}`}>
                                                {details.label}
                                            </span>
                                            <button
                                                onClick={() => handleDelete(id)}
                                                className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                title="মুছে ফেলুন"
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                </svg>
                                            </button>
                                        </div>

                                        <h4 className="font-extrabold text-sm text-[#111111] mb-2 leading-snug">
                                            {item.title}
                                        </h4>

                                        <p className="text-xs text-gray-600 leading-relaxed mb-3">
                                            {item.message}
                                        </p>
                                    </div>

                                    <div className="border-t border-gray-100 pt-3 flex items-center justify-between text-[11px] text-gray-400 font-medium">
                                        <span>প্রেরক: {item.createdBy || 'এডমিন'}</span>
                                        <span>{new Date(item.createdAt).toLocaleDateString('bn-BD')}</span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}
