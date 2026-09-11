'use client';
import React, { useState, useEffect } from 'react';
import MarketRateCard from '../components/MarketRateCard';
import MarketRateTable from '../components/MarketRateTable';
import MarketRateFormModal from '../components/MarketRateFormModal';
import MarketRateDetailModal from '../components/MarketRateDetailModal';
import Loader from '../../../components/common/Loader';

const categories = ['সকল', 'চাল ও শস্য', 'শাকসবজি ও মশলা', 'তেল ও চর্বি', 'মাংস ও ডিম', 'মাছ ও জলজ'];

export const MarketRatePage = () => {
    const [rates, setRates] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeCategory, setActiveCategory] = useState('সকল');
    const [searchQuery, setSearchQuery] = useState('');
    const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'table'
    const [isModalOpen, setIsModalOpen] = useState(false);
    
    // Details Modal State
    const [selectedDetailItem, setSelectedDetailItem] = useState(null);
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

    const handleOpenDetail = (item) => {
        setSelectedDetailItem(item);
        setIsDetailModalOpen(true);
    };

    const fetchRates = async () => {
        setLoading(true);
        try {
            let apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
            if (typeof window !== 'undefined') {
                const isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
                if (!isLocalhost && apiBase.includes('localhost')) {
                    apiBase = 'https://dinajpur2.vercel.app';
                }
            }

            let data = null;
            try {
                const res = await fetch(`${apiBase.replace(/\/+$/, '')}/api/market-rates`);
                if (res.ok) {
                    data = await res.json();
                }
            } catch (primaryErr) {
                console.warn('Primary fetch failed, attempting Vercel production backend fallback...', primaryErr);
            }

            if (!data || !data.success || !data.data || data.data.length === 0) {
                try {
                    const fallbackRes = await fetch('https://dinajpur2.vercel.app/api/market-rates');
                    if (fallbackRes.ok) {
                        data = await fallbackRes.json();
                    }
                } catch (fallbackErr) {
                    console.error('Fallback fetch failed:', fallbackErr);
                }
            }

            if (data && data.success) {
                setRates(data.data || []);
            }
        } catch (err) {
            console.error('Failed to fetch market rates:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRates();
    }, []);

    // Filtering logic
    const filteredRates = rates.filter(item => {
        const matchesCategory = activeCategory === 'সকল' || item.category === activeCategory;
        const matchesSearch = !searchQuery || 
            (item.productName && item.productName.toLowerCase().includes(searchQuery.toLowerCase())) ||
            (item.marketName && item.marketName.toLowerCase().includes(searchQuery.toLowerCase()));
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="space-y-6 container mx-auto pb-12 px-4 sm:px-6 relative min-h-screen">
            {/* Header Banner */}
            <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-2xs">
                {/* <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 text-[#0E7C7B] text-xs font-bold border border-[#0E7C7B]/20 mb-2">
                        <span>📊</span>
                        <span>দিনাজপুর জেলা নিত্যপণ্য দর</span>
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-[#111111] tracking-tight">
                        আজকের বাজার দর
                    </h1>
                    <p className="text-xs sm:text-sm text-[#6B7280] mt-1">
                        দিনাজপুরের বিভিন্ন কাঁচাবাজার ও আড়তের প্রতিদিনের হালনাগাদ খুচরা মূল্য তালিকা
                    </p>
                </div> */}
            </div>

            {/* Filter & Search Bar */}
            <div className="bg-white border border-[#E5E7EB] rounded-xl p-4 flex flex-col md:flex-row items-center justify-between gap-4 shadow-2xs">
                {/* Category Pills (Horizontal Scroll on Mobile) */}
                <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none flex-nowrap">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all border shrink-0 ${
                                activeCategory === cat
                                    ? 'bg-[#0E7C7B] text-white border-[#0E7C7B] shadow-xs'
                                    : 'bg-white text-[#111111] border-[#E5E7EB] hover:border-[#0E7C7B]'
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Right Actions: Search + View Mode Toggle */}
                <div className="flex items-center gap-3 w-full md:w-auto">
                    {/* Search Input with Clear Button */}
                    <div className="relative w-full md:w-64">
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280] text-xs">
                            
                        </div>
                        <input
                            type="text"
                            placeholder="পণ্য বা বাজার খুঁজুন..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-8 pr-7 py-2 rounded-lg border border-[#E5E7EB] bg-white text-[#111111] text-xs placeholder:text-[#6B7280] outline-none focus:border-[#0E7C7B] focus:ring-2 focus:ring-[#0E7C7B]/20 transition-all font-medium"
                        />
                        {searchQuery && (
                            <button
                                type="button"
                                onClick={() => setSearchQuery('')}
                                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#111111] text-xs font-bold"
                            >
                                ✕
                            </button>
                        )}
                    </div>

                    {/* View Mode Toggle with Filled Active State */}
                    <div className="flex items-center border border-[#E5E7EB] rounded-lg overflow-hidden bg-gray-50 p-0.5 shrink-0">
                        <button
                            onClick={() => setViewMode('grid')}
                            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${
                                viewMode === 'grid'
                                    ? 'bg-[#0E7C7B] text-white shadow-xs'
                                    : 'text-[#111111] hover:bg-white'
                            }`}
                        >
                            গ্রিড ▦
                        </button>
                        <button
                            onClick={() => setViewMode('table')}
                            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${
                                viewMode === 'table'
                                    ? 'bg-[#0E7C7B] text-white shadow-xs'
                                    : 'text-[#111111] hover:bg-white'
                            }`}
                        >
                            তালিকা ☰
                        </button>
                    </div>
                </div>
            </div>

            {/* Main Content Area */}
            {loading ? (
                <Loader message="দিনাজপুর বাজার দর লোড হচ্ছে..." />
            ) : filteredRates.length === 0 ? (
                <div className="bg-white border border-[#E5E7EB] rounded-xl p-12 text-center text-[#6B7280] space-y-3">
                    <div className="w-12 h-12 rounded-full bg-teal-50 border border-[#0E7C7B]/20 text-[#0E7C7B] flex items-center justify-center text-xl mx-auto">
                        🔍
                    </div>
                    <p className="text-base font-semibold text-[#111111]">কোনো তথ্য পাওয়া যায়নি</p>
                    <p className="text-xs text-[#6B7280] max-w-md mx-auto">
                        অনুগ্রহ করে ভিন্ন ক্যাটাগরি বা সার্চ কি-ওয়ার্ড চেষ্টা করুন।
                    </p>
                    <button
                        onClick={() => { setActiveCategory('সকল'); setSearchQuery(''); }}
                        className="inline-flex items-center space-x-1 text-xs font-bold px-4 py-2 rounded-xl bg-[#0E7C7B] text-white hover:bg-[#0b6564] transition-all shadow-xs"
                    >
                        <span>ফিল্টার রিসেট করুন</span>
                        <span>↺</span>
                    </button>
                </div>
            ) : viewMode === 'grid' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                    {filteredRates.map((item) => (
                        <MarketRateCard key={item._id || item.id} item={item} onSelect={handleOpenDetail} />
                    ))}
                </div>
            ) : (
                <MarketRateTable data={filteredRates} onSelect={handleOpenDetail} />
            )}

            {/* WhatsApp-Style Floating Action Button (FAB) for Adding Market Rate */}
            <button
                onClick={() => setIsModalOpen(true)}
                className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-40 bg-[#0E7C7B] hover:bg-[#0b6564] text-white p-4 sm:px-5 sm:py-3.5 rounded-full shadow-2xl hover:shadow-teal-900/40 hover:scale-105 active:scale-95 transition-all flex items-center gap-2.5 border-2 border-white group"
                title="নতুন বাজার দর যোগ করুন"
                aria-label="নতুন বাজার দর যোগ করুন"
            >
                <span className="text-2xl font-black leading-none group-hover:rotate-90 transition-transform duration-300">
                    ＋
                </span>
                <span className="hidden sm:inline-block text-xs sm:text-sm font-bold tracking-wide">
                    নতুন বাজার দর
                </span>
            </button>

            {/* Dedicated Form Modal */}
            <MarketRateFormModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmitSuccess={() => fetchRates()}
            />

            {/* Dedicated Details Modal */}
            <MarketRateDetailModal
                item={selectedDetailItem}
                isOpen={isDetailModalOpen}
                onClose={() => {
                    setIsDetailModalOpen(false);
                    setSelectedDetailItem(null);
                }}
            />
        </div>
    );
};

export default MarketRatePage;
