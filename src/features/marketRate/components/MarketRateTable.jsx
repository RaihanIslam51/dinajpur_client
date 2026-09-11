'use client';
import React from 'react';

export const MarketRateTable = ({ data = [], onSelect }) => {
    if (!data || data.length === 0) return null;

    return (
        <div className="space-y-3">
            {data.map((item, idx) => {
                const currentPrice = Number(item.price) || 0;
                const prevPrice = Number(item.previousPrice) || currentPrice;
                const diff = currentPrice - prevPrice;

                let priceBadge = null;
                if (diff < 0) {
                    priceBadge = (
                        <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-red-50 text-[#DC2626] border border-red-200">
                            📉 ৳{Math.abs(diff)} হ্রাস
                        </span>
                    );
                } else if (diff > 0) {
                    priceBadge = (
                        <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-[#16A34A] border border-emerald-200">
                            📈 ৳{diff} বৃদ্ধি
                        </span>
                    );
                } else {
                    priceBadge = (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-gray-50 text-[#6B7280] border border-gray-200">
                            অপরিবর্তিত
                        </span>
                    );
                }

                return (
                    <div
                        key={item._id || idx}
                        className="bg-white border border-[#E5E7EB] rounded-xl p-3 sm:p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group"
                    >
                        {/* Left: Thumbnail & Item Details */}
                        <div className="flex items-center space-x-3 sm:space-x-4 min-w-0 flex-1">
                            <img
                                src={item.image || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=200'}
                                alt={item.productName}
                                className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg object-cover border border-[#E5E7EB] shrink-0"
                            />
                            <div className="min-w-0">
                                <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                                    <h4 className="text-[16px] font-semibold text-[#111111] truncate">
                                        {item.productName}
                                    </h4>
                                    <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-teal-50 text-[#0E7C7B] border border-[#0E7C7B]/20 shrink-0">
                                        {item.category}
                                    </span>
                                </div>
                                <p className="text-xs text-[#6B7280] mt-0.5 truncate">
                                    📍 {item.marketName} ({item.marketLocation || 'দিনাজপুর'})
                                </p>
                                <div className="mt-1 flex items-center space-x-2">
                                    <span className="text-lg font-bold text-[#0E7C7B]">৳{currentPrice}</span>
                                    <span className="text-xs text-[#6B7280]">/ {item.unit || 'কেজি'}</span>
                                    {priceBadge}
                                </div>
                            </div>
                        </div>

                        {/* Right: Condensed Range, Market & Action Button */}
                        <div className="sm:text-right shrink-0 border-t sm:border-t-0 border-[#E5E7EB] pt-2 sm:pt-0 w-full sm:w-auto flex sm:flex-col items-center sm:items-end justify-between sm:justify-center text-xs text-[#6B7280] gap-2">
                            <div>
                                <span className="text-[#6B7280]">রেঞ্জ: </span>
                                <span className="font-semibold text-[#111111]">৳{item.minimumPrice || currentPrice} - ৳{item.maximumPrice || currentPrice}</span>
                            </div>
                            <button
                                onClick={() => onSelect && onSelect(item)}
                                className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-teal-50 hover:bg-[#0E7C7B] text-[#0E7C7B] hover:text-white border border-[#0E7C7B]/20 text-xs font-bold transition-all shadow-2xs"
                            >
                                <span>বিস্তারিত দেখুন</span>
                                <span>→</span>
                            </button>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default MarketRateTable;
