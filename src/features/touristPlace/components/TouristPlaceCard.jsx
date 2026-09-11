'use client';
import React from 'react';
import Card from '../../../components/common/Card';
import Badge from '../../../components/common/Badge';

export const TouristPlaceCard = ({ item, onSelect }) => {
    const feeText = Number(item.entryFee) > 0 ? `🎟️ ৳${item.entryFee}` : '🎁 ফ্রি প্রবেশ';

    return (
        <Card className="hover:border-brand-teal transition-all flex flex-col justify-between h-full group">
            <div>
                {/* Cover Image & Category Badges */}
                <div className="relative h-48 -mx-5 -mt-5 mb-4 overflow-hidden rounded-t-lg bg-gray-100 border-b border-brand-border">
                    <img
                        src={item.coverImage || item.images?.[0] || 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800'}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 right-3 flex gap-2">
                        {item.isVerified && <Badge variant="teal">✅ যাচাইকৃত</Badge>}
                        <Badge variant="teal">{item.category}</Badge>
                    </div>
                    <div className="absolute bottom-3 left-3 bg-white text-brand-black px-2.5 py-1 rounded text-xs font-bold shadow-xs">
                        {feeText}
                    </div>
                </div>

                {/* Spot Name & Short Description */}
                <h4 className="text-lg font-bold text-brand-black mb-1 group-hover:text-brand-teal transition-colors">
                    {item.name}
                </h4>
                <p className="text-xs text-brand-muted mb-3 line-clamp-2 leading-relaxed">
                    {item.shortDescription || item.description || 'দিনাজপুরের প্রখ্যাত ও জনপ্রিয় দর্শনীয় স্থান।'}
                </p>

                {/* Opening Hours & Location Info */}
                <div className="space-y-1.5 text-xs text-brand-black mb-4">
                    <div className="flex items-center justify-between text-brand-muted">
                        <span>⏰ সময়সূচী:</span>
                        <span className="font-semibold text-brand-black">{item.openingTime || '09:00 AM'} - {item.closingTime || '05:00 PM'}</span>
                    </div>
                    <div className="flex items-center justify-between text-brand-muted">
                        <span>📍 অবস্থান:</span>
                        <span className="font-semibold text-brand-teal">{item.area || 'দিনাজপুর'}</span>
                    </div>
                </div>

                {/* Facilities Badges */}
                {Array.isArray(item.facilities) && item.facilities.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-4">
                        {item.facilities.slice(0, 3).map((fac, idx) => (
                            <span key={idx} className="bg-gray-100 text-brand-muted border border-brand-border text-[11px] px-2 py-0.5 rounded-full">
                                {fac}
                            </span>
                        ))}
                        {item.facilities.length > 3 && (
                            <span className="text-[11px] text-brand-muted px-1">+{item.facilities.length - 3}</span>
                        )}
                    </div>
                )}
            </div>

            {/* Card Action */}
            <button
                onClick={() => onSelect && onSelect(item)}
                className="w-full mt-2 py-2 px-4 bg-white text-brand-teal border border-brand-teal rounded-md text-xs font-semibold hover:bg-gray-50 transition-colors"
            >
                বিস্তারিত বিবরণ দেখুন →
            </button>
        </Card>
    );
};

export default TouristPlaceCard;
