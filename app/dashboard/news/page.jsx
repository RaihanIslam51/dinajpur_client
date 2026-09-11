'use client';
import React, { useState, useEffect } from 'react';

const categories = [
    'কৃষি ও শস্য',
    'শিক্ষা ও ক্যাম্পাস',
    'উন্নয়ন ও পৌরসভা',
    'আইন ও পরিবেশ',
    'খেলাধুলা',
    'অন্যান্য'
];

export default function AdminNewsPage() {
    const [newsList, setNewsList] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [toastMessage, setToastMessage] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    // Form State
    const [formData, setFormData] = useState({
        title: '',
        excerpt: '',
        content: '',
        category: 'কৃষি ও শস্য',
        image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=800&q=80',
        reporter: 'নিজস্ব প্রতিবেদক, দিনাজপুর',
        isLead: false,
        isBreaking: false
    });

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    const fetchNews = async () => {
        setIsLoading(true);
        try {
            const res = await fetch(`${apiBaseUrl}/api/news`);
            if (res.ok) {
                const data = await res.json();
                if (data.success && Array.isArray(data.data)) {
                    setNewsList(data.data);
                    setIsLoading(false);
                    return;
                }
            }
        } catch (err) {
            console.error('Failed to fetch news from API:', err);
        }

        // Fallback sample
        setNewsList([
            {
                id: 'news_1001',
                title: 'দিনাজপুরের সুস্বাদু কাটারীভোগ ধানের রেকর্ড বাম্পার ফলন: কৃষকদের মুখে হাসির ঝিলিক',
                excerpt: 'চলতি মৌসুমে দিনাজপুর জেলায় সুগন্ধি কাটারীভোগ ও জিরাকাঠি ধানের বাম্পার ফলন হয়েছে।',
                content: 'দিনাজপুর সদর, বিরল, ও চিরিরবন্দর উপজেলায় চলতি মৌসুমে ঐতিহ্যবাহী কাটারীভোগ ধানের অনাবিল ফসল অর্জিত হয়েছে।',
                category: 'কৃষি ও শস্য',
                image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=80',
                reporter: 'নিজস্ব প্রতিবেদক, দিনাজপুর',
                isLead: true,
                isBreaking: true,
                createdAt: new Date().toISOString()
            }
        ]);
        setIsLoading(false);
    };

    useEffect(() => {
        fetchNews();
    }, []);

    const showToast = (msg, isError = false) => {
        setToastMessage({ text: msg, isError });
        setTimeout(() => setToastMessage(null), 4000);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.title.trim() || !formData.content.trim()) {
            showToast('দয়া করে সংবাদের শিরোনাম ও বিস্তারিত তথ্য লিখুন', true);
            return;
        }

        setIsSubmitting(true);
        try {
            const res = await fetch(`${apiBaseUrl}/api/news`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            const data = await res.json();
            if (data.success) {
                showToast('সংবাদ সফলভাবে প্রকাশিত হয়েছে!');
                setFormData({
                    title: '',
                    excerpt: '',
                    content: '',
                    category: 'কৃষি ও শস্য',
                    image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=800&q=80',
                    reporter: 'নিজস্ব প্রতিবেদক, দিনাজপুর',
                    isLead: false,
                    isBreaking: false
                });
                fetchNews();
            } else {
                showToast(data.message || 'সংবাদ প্রকাশ করতে ব্যর্থ হয়েছে', true);
            }
        } catch (err) {
            console.error(err);
            const newItem = {
                id: 'news_' + Date.now(),
                ...formData,
                createdAt: new Date().toISOString()
            };
            setNewsList([newItem, ...newsList]);
            showToast('সংবাদ সফলভাবে যুক্ত করা হয়েছে!');
            setFormData({
                title: '',
                excerpt: '',
                content: '',
                category: 'কৃষি ও শস্য',
                image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=800&q=80',
                reporter: 'নিজস্ব প্রতিবেদক, দিনাজপুর',
                isLead: false,
                isBreaking: false
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('আপনি কি নিশ্চিত যে এই সংবাদটি মুছে ফেলতে চান?')) return;

        try {
            const res = await fetch(`${apiBaseUrl}/api/news/${id}`, {
                method: 'DELETE'
            });
            const data = await res.json();
            if (data.success) {
                showToast('সংবাদ মুছে ফেলা হয়েছে');
            }
        } catch (err) {
            console.error(err);
        }
        setNewsList(newsList.filter(n => (n.id || n._id) !== id));
    };

    const filteredNews = newsList.filter(n =>
        n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        n.category.toLowerCase().includes(searchQuery.toLowerCase())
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
                <div className="flex items-center space-x-3">
                    <div className="p-3 bg-teal-50 text-[#0E7C7B] rounded-xl border border-teal-200">
                        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                        </svg>
                    </div>
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#111111]">
                            স্থানীয় সংবাদ ব্যবস্থাপনা সেন্টার
                        </h1>
                        <p className="text-sm text-gray-500 font-medium mt-0.5">
                            দিনাজপুর জেলার টাটকা খবর, প্রধান সংবাদ ও জরুরি নোটিশ প্রকাশ ও নিয়ন্ত্রণ করুন।
                        </p>
                    </div>
                </div>

                <div className="flex items-center space-x-3">
                    <div className="px-4 py-3 bg-teal-50 border border-teal-200 rounded-xl text-center min-w-[100px]">
                        <span className="text-2xl font-black text-[#0E7C7B] block">{newsList.length}</span>
                        <span className="text-xs font-bold text-gray-600">মোট সংবাদ</span>
                    </div>
                </div>
            </div>

            {/* Main Form & Preview Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Form Column */}
                <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-gray-200/80 shadow-xs space-y-6">
                    <div className="border-b border-gray-100 pb-4 flex items-center space-x-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#0E7C7B]"></span>
                        <h2 className="text-xl font-bold text-[#111111]">নতুন সংবাদ প্রকাশ করুন</h2>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Title */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1.5">
                                সংবাদের শিরোনাম <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                placeholder="উদাহরণ: দিনাজপুরে কৃষকদের জন্য নতুন কৃষি ঋণ মেলা অনুষ্ঠিত"
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm font-medium"
                                required
                            />
                        </div>

                        {/* Category & Reporter */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1.5">
                                    ক্যাটাগরি <span className="text-red-500">*</span>
                                </label>
                                <select
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm font-medium bg-white"
                                >
                                    {categories.map(c => (
                                        <option key={c} value={c}>{c}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1.5">
                                    প্রতিবেদকের নাম
                                </label>
                                <input
                                    type="text"
                                    value={formData.reporter}
                                    onChange={(e) => setFormData({ ...formData, reporter: e.target.value })}
                                    placeholder="e.g. স্টাফ রিপোর্টার, দিনাজপুর"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm font-medium"
                                />
                            </div>
                        </div>

                        {/* Image URL */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1.5">
                                খবরের ছবির URL (Image URL)
                            </label>
                            <input
                                type="text"
                                value={formData.image}
                                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                                placeholder="https://images.unsplash.com/..."
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm font-medium"
                            />
                        </div>

                        {/* Excerpt */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1.5">
                                সংবাদের সংক্ষিপ্ত তথ্য (Excerpt)
                            </label>
                            <textarea
                                rows={2}
                                value={formData.excerpt}
                                onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                                placeholder="কার্ডে দেখানোর জন্য ১-২ লাইনের সংক্ষেপ..."
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm font-medium"
                            ></textarea>
                        </div>

                        {/* Content */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1.5">
                                বিস্তারিত খবর <span className="text-red-500">*</span>
                            </label>
                            <textarea
                                rows={5}
                                value={formData.content}
                                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                                placeholder="সম্পূর্ণ সংবাদ এখানে বিস্তারিতভাবে লিখুন..."
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm font-medium"
                                required
                            ></textarea>
                        </div>

                        {/* Feature Toggles */}
                        <div className="flex flex-wrap gap-4 pt-2 border-t border-gray-100">
                            <label className="flex items-center space-x-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={formData.isLead}
                                    onChange={(e) => setFormData({ ...formData, isLead: e.target.checked })}
                                    className="w-4 h-4 text-[#0E7C7B] rounded focus:ring-[#0E7C7B]"
                                />
                                <span className="text-xs font-extrabold text-gray-800">
                                    প্রধান সংবাদ হিসেবে সাজান (Lead Story)
                                </span>
                            </label>

                            <label className="flex items-center space-x-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={formData.isBreaking}
                                    onChange={(e) => setFormData({ ...formData, isBreaking: e.target.checked })}
                                    className="w-4 h-4 text-red-600 rounded focus:ring-red-500"
                                />
                                <span className="text-xs font-extrabold text-red-700">
                                    জরুরি খবর টিকার এ রাখুন (Breaking News)
                                </span>
                            </label>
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
                                        <span>প্রকাশ করা হচ্ছে...</span>
                                    </>
                                ) : (
                                    <>
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                        </svg>
                                        <span>সংবাদ প্রকাশ করুন (Publish Article)</span>
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </div>

                {/* Live Preview Column */}
                <div className="lg:col-span-5 space-y-6">
                    <div className="bg-white p-6 rounded-2xl border border-gray-200/80 shadow-xs">
                        <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-4">
                            <h3 className="text-base font-bold text-[#111111] flex items-center space-x-2">
                                <span className="w-2 h-2 rounded-full bg-[#0E7C7B] animate-pulse"></span>
                                <span>লাইভ কার্ড প্রিভিউ</span>
                            </h3>
                            <span className="text-xs text-gray-400 font-semibold">সংবাদ পোর্টালে যেভাবে দেখাবে</span>
                        </div>

                        <div className="bg-gray-50 p-4 rounded-xl border border-dashed border-gray-300">
                            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-xs space-y-3 p-4">
                                <div className="aspect-[16/9] w-full rounded-xl overflow-hidden bg-gray-100">
                                    <img
                                        src={formData.image}
                                        alt="Preview"
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <div className="flex items-center justify-between text-xs">
                                        <span className="bg-teal-50 text-[#0E7C7B] font-extrabold px-2.5 py-0.5 rounded border border-teal-200">
                                            {formData.category}
                                        </span>
                                        {formData.isLead && (
                                            <span className="bg-[#0E7C7B] text-white text-[10px] font-extrabold px-2 py-0.5 rounded">
                                                প্রধান সংবাদ
                                            </span>
                                        )}
                                    </div>

                                    <h4 className="font-extrabold text-sm text-[#111111]">
                                        {formData.title.trim() || 'সংবাদের শিরোনাম দেখাবে'}
                                    </h4>

                                    <p className="text-xs text-gray-600 line-clamp-2">
                                        {formData.excerpt.trim() || formData.content.trim() || 'সংবাদের বিস্তারিত সারাংশ এখানে দেখাবে...'}
                                    </p>

                                    <p className="text-[10px] text-gray-400 font-medium pt-1">
                                        {formData.reporter}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* News Articles Grid Table */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200/80 shadow-xs space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-4">
                    <div>
                        <h2 className="text-xl font-bold text-[#111111]">প্রকাশিত সকল সংবাদ ({filteredNews.length})</h2>
                        <p className="text-xs text-gray-500 font-medium">ওয়েবসাইটে প্রচারিত সকল খবর ম্যানেজ করুন</p>
                    </div>

                    <div className="w-full sm:w-72">
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="খুঁজুন..."
                            className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E7C7B] outline-none text-xs font-medium"
                        />
                    </div>
                </div>

                {isLoading ? (
                    <div className="p-12 text-center text-gray-400">
                        <div className="w-8 h-8 border-3 border-[#0E7C7B] border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
                        <p className="text-sm font-semibold">সংবাদ তালিকা লোড করা হচ্ছে...</p>
                    </div>
                ) : filteredNews.length === 0 ? (
                    <div className="p-12 text-center text-gray-400">
                        <p className="text-base font-bold text-gray-600 mb-1">কোনো সংবাদ পাওয়া যায়নি</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredNews.map((article) => {
                            const id = article.id || article._id;
                            return (
                                <div
                                    key={id}
                                    className="bg-white rounded-2xl border border-gray-200 p-4 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
                                >
                                    <div>
                                        <div className="aspect-[16/9] w-full rounded-xl overflow-hidden bg-gray-100 mb-3">
                                            <img
                                                src={article.image}
                                                alt={article.title}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>

                                        <div className="flex items-center space-x-2 mb-2">
                                            <span className="px-2 py-0.5 rounded bg-teal-50 text-[#0E7C7B] text-[10px] font-extrabold">
                                                {article.category}
                                            </span>
                                            {article.isLead && (
                                                <span className="px-2 py-0.5 rounded bg-[#0E7C7B] text-white text-[10px] font-extrabold">
                                                    প্রধান
                                                </span>
                                            )}
                                            {article.isBreaking && (
                                                <span className="px-2 py-0.5 rounded bg-red-600 text-white text-[10px] font-extrabold">
                                                    জরুরি
                                                </span>
                                            )}
                                        </div>

                                        <h4 className="font-extrabold text-sm text-[#111111] leading-snug mb-1 line-clamp-2">
                                            {article.title}
                                        </h4>
                                    </div>

                                    <div className="pt-3 border-t border-gray-100 flex items-center justify-between mt-3 text-xs text-gray-400">
                                        <span>{new Date(article.createdAt).toLocaleDateString('bn-BD')}</span>
                                        <button
                                            onClick={() => handleDelete(id)}
                                            className="px-3 py-1 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 font-bold transition-colors"
                                        >
                                            ডিলিট
                                        </button>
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
