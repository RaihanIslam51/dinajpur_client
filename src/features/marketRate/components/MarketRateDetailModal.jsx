'use client';
import React from 'react';

export const MarketRateDetailModal = ({ item, isOpen, onClose }) => {
    if (!isOpen || !item) return null;

    const currentPrice = Number(item.price) || 0;
    const prevPrice = Number(item.previousPrice) || currentPrice;
    const diff = currentPrice - prevPrice;

    let priceBadge = null;
    if (diff < 0) {
        priceBadge = (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-red-50 text-[#DC2626] border border-red-200 shadow-2xs">
                📉 ৳{Math.abs(diff)} হ্রাস পেয়েছে
            </span>
        );
    } else if (diff > 0) {
        priceBadge = (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-[#16A34A] border border-emerald-200 shadow-2xs">
                📈 ৳{diff} বৃদ্ধি পেয়েছে
            </span>
        );
    } else {
        priceBadge = (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-gray-50 text-[#6B7280] border border-gray-200">
                অপরিবর্তিত
            </span>
        );
    }

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 overflow-y-auto animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl md:rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden border border-[#E5E7EB] my-8 animate-in zoom-in-95 duration-200">
                {/* Header Image Container */}
                <div className="relative h-56 sm:h-64 w-full bg-gray-100 border-b border-[#E5E7EB]">
                    <img
                        src={item.image || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800'}
                        alt={item.productName}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                    
                    {/* Top Close Button & Category Badge */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                        <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/95 text-[#0E7C7B] border border-[#0E7C7B]/30 shadow-md">
                            {item.category}
                        </span>
                        <button
                            onClick={onClose}
                            className="w-9 h-9 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center text-sm font-bold backdrop-blur-md transition-all shadow-md"
                        >
                            ✕
                        </button>
                    </div>

                    {/* Bottom Title on Image */}
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                        <h3 className="text-xl sm:text-2xl font-bold leading-tight drop-shadow-md">
                            {item.productName}
                        </h3>
                        <p className="text-xs text-gray-200 mt-1 font-medium">
                            একক: প্রতি {item.unit || 'কেজি'}
                        </p>
                    </div>
                </div>

                {/* Content Body */}
                <div className="p-5 sm:p-6 space-y-5">
                    {/* Dominant Price Highlight Box */}
                    <div className="bg-teal-50/60 border border-[#0E7C7B]/20 rounded-2xl p-4 flex items-center justify-between">
                        <div>
                            <span className="text-xs text-[#6B7280] font-medium block">বর্তমান বাজার দর</span>
                            <div className="text-2xl sm:text-3xl font-bold text-[#0E7C7B] mt-0.5">
                                ৳{currentPrice} <span className="text-xs font-normal text-[#6B7280]">/ {item.unit || 'কেজি'}</span>
                            </div>
                        </div>
                        <div className="text-right">
                            {priceBadge}
                            {prevPrice > 0 && prevPrice !== currentPrice && (
                                <span className="text-[11px] text-[#6B7280] block mt-1">
                                    পূর্বের দর: ৳{prevPrice}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Full Description if available */}
                    {item.description && (
                        <div>
                            <h4 className="text-xs font-bold text-[#111111] uppercase tracking-wider mb-1.5">
                                পণ্যের বিবরণ ও মান
                            </h4>
                            <p className="text-xs sm:text-sm text-[#6B7280] leading-relaxed bg-gray-50 p-3.5 rounded-xl border border-[#E5E7EB]">
                                {item.description}
                            </p>
                        </div>
                    )}

                    {/* Detailed Specifications Grid */}
                    <div className="grid grid-cols-2 gap-3 text-xs">
                        <div className="bg-gray-50 p-3 rounded-xl border border-[#E5E7EB]">
                            <span className="text-[#6B7280] block text-[11px]">মূল্য রেঞ্জ (কম - বেশি)</span>
                            <span className="font-bold text-[#111111] text-sm mt-0.5 block">
                                ৳{item.minimumPrice || currentPrice} - ৳{item.maximumPrice || currentPrice}
                            </span>
                        </div>
                        <div className="bg-gray-50 p-3 rounded-xl border border-[#E5E7EB]">
                            <span className="text-[#6B7280] block text-[11px]">বাজারের নাম</span>
                            <span className="font-bold text-[#0E7C7B] text-sm mt-0.5 block truncate" title={item.marketName}>
                                🏪 {item.marketName}
                            </span>
                        </div>
                        <div className="bg-gray-50 p-3 rounded-xl border border-[#E5E7EB]">
                            <span className="text-[#6B7280] block text-[11px]">অবস্থান / এলাকা</span>
                            <span className="font-bold text-[#111111] text-xs mt-0.5 block truncate">
                                📍 {item.marketLocation || 'দিনাজপুর সদর'}
                            </span>
                        </div>
                        <div className="bg-gray-50 p-3 rounded-xl border border-[#E5E7EB]">
                            <span className="text-[#6B7280] block text-[11px]">হালনাগাদের তারিখ</span>
                            <span className="font-bold text-[#111111] text-xs mt-0.5 block">
                                🗓️ {item.priceDate ? new Date(item.priceDate).toLocaleDateString('bn-BD') : 'আজ'}
                            </span>
                        </div>
                    </div>

                    {/* Source Footer Notice */}
                    <div className="text-center text-[11px] text-[#6B7280] pt-2 border-t border-[#E5E7EB]">
                        তথ্য সংগ্রহের উৎস: <span className="font-semibold text-[#111111]">{item.source || 'দিনাজপুর জেলা বাজার তথ্য জরিপ'}</span>
                    </div>
                </div>

                {/* Footer Action Button */}
                <div className="px-6 py-4 bg-gray-50 border-t border-[#E5E7EB] flex justify-end">
                    <button
                        onClick={onClose}
                        className="px-6 py-2.5 rounded-xl bg-[#0E7C7B] hover:bg-[#0b6564] text-white text-xs font-bold transition-all shadow-xs"
                    >
                        বন্ধ করুন
                    </button>
                </div>
            </div>
        </div>
    );
};

export default MarketRateDetailModal;
