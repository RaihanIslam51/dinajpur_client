'use client';
import React from 'react';

export const MarketRateCard = ({ item, onSelect }) => {
    const currentPrice = Number(item.price) || 0;
    const prevPrice = Number(item.previousPrice) || currentPrice;
    const diff = currentPrice - prevPrice;

    // Price change badge with justified red (#DC2626) and green (#16A34A) color exception
    let priceBadge = null;
    if (diff < 0) {
        priceBadge = (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-red-50 text-[#DC2626] border border-red-200 shadow-2xs">
                ৳{Math.abs(diff)} হ্রাস
            </span>
        );
    } else if (diff > 0) {
        priceBadge = (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-[#16A34A] border border-emerald-200 shadow-2xs">
                ৳{diff} বৃদ্ধি
            </span>
        );
    } else {
        priceBadge = (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-gray-50 text-[#6B7280] border border-gray-200">
                অপরিবর্তিত
            </span>
        );
    }

    return (
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-4 sm:p-5 flex flex-col justify-between h-full hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group">
            <div>
                {/* Image Container with Consistent 4:3 Aspect Ratio */}
                <div className="relative aspect-[4/3] w-full -mt-1 -mx-0 mb-3.5 overflow-hidden rounded-lg bg-gray-50 border-b border-[#E5E7EB]">
                    <img
                        src={item.image || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400'}
                        alt={item.productName}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {/* Consistent Category Badge Top-Right */}
                    <div className="absolute top-2.5 right-2.5">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-white/95 backdrop-blur-xs text-[#0E7C7B] border border-[#0E7C7B]/30 shadow-xs">
                            {item.category}
                        </span>
                    </div>
                </div>

                {/* Primary Info: Item Name & Price */}
                <div className="flex justify-between items-start gap-2 mb-3">
                    <div className="min-w-0 flex-1">
                        <h4 className="text-[16px] font-semibold text-[#111111] leading-snug truncate">
                            {item.productName}
                        </h4>
                        <p className="text-xs text-[#6B7280] mt-0.5 font-medium truncate">
                             {item.marketName} ({item.marketLocation || 'দিনাজপুর'})
                        </p>
                    </div>

                    {/* Dominant Price Highlight */}
                    <div className="text-right shrink-0">
                        <div className="text-[22px] font-bold text-[#0E7C7B] leading-tight">
                            ৳{currentPrice}
                            <span className="text-xs font-normal text-[#6B7280] ml-1">/ {item.unit || 'কেজি'}</span>
                        </div>
                        <div className="mt-1 flex justify-end">{priceBadge}</div>
                    </div>
                </div>
            </div>

            {/* Neat Action Button for Details Modal */}
            <div className="border-t border-[#E5E7EB] pt-3 mt-3 flex items-center justify-between">
                <span className="text-[11px] text-[#6B7280]">
                    {item.priceDate ? new Date(item.priceDate).toLocaleDateString('bn-BD') : 'আজ'}
                </span>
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
};

export default MarketRateCard;
