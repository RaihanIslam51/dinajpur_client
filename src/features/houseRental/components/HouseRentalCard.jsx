'use client';
import React from 'react';
import Card from '../../../components/common/Card';
import Badge from '../../../components/common/Badge';

export const HouseRentalCard = ({ item, onSelect }) => {
    const title = item.title || item.houseType || 'বাসা ভাড়া';
    const rentVal = Number(item.rent !== undefined ? item.rent : item.rentAmount) || 0;
    const rentText = `৳${rentVal.toLocaleString('bn-BD')}`;
    const propertyType = item.propertyType || item.houseType || 'বাসা ভাড়া';
    const beds = item.bedrooms || 2;
    const baths = item.bathrooms || 1;
    const sqft = item.size || item.sizeArea || 1000;
    const avail = item.availableFrom || 'খালি আছে';
    const furn = item.furnished || item.furnishingStatus || 'Unfurnished';

    return (
        <Card className="hover:border-brand-teal transition-all flex flex-col justify-between h-full group">
            <div>
                {/* Photo & Rent Badge */}
                <div className="relative h-48 -mx-5 -mt-5 mb-4 overflow-hidden rounded-t-lg bg-gray-100 border-b border-brand-border">
                    <img
                        src={item.images?.[0] || 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800'}
                        alt={title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 right-3 flex gap-2">
                        <Badge variant="teal">{propertyType}</Badge>
                    </div>
                    <div className="absolute bottom-3 left-3 bg-brand-teal text-white px-3 py-1 rounded-md font-bold text-sm shadow-xs">
                        {rentText} <span className="text-[11px] font-normal">/ মাস</span>
                    </div>
                </div>

                {/* Title & Address */}
                <h4 className="text-base font-bold text-brand-black mb-1 group-hover:text-brand-teal transition-colors line-clamp-2">
                    {title}
                </h4>
                <p className="text-xs text-brand-muted mb-3">📍 {item.address || item.location || 'দিনাজপুর'}, {item.area || 'দিনাজপুর সদর'}</p>

                {/* Key Specs Row (Bed, Bath, Sqft) */}
                <div className="grid grid-cols-3 gap-2 bg-gray-50 border border-brand-border rounded-md p-2.5 text-center text-xs text-brand-black mb-4">
                    <div>
                        <span className="block font-bold text-brand-teal">{beds} Bed</span>
                        <span className="text-[10px] text-brand-muted">বেডরুম</span>
                    </div>
                    <div>
                        <span className="block font-bold text-brand-teal">{baths} Bath</span>
                        <span className="text-[10px] text-brand-muted">বাথরুম</span>
                    </div>
                    <div>
                        <span className="block font-bold text-brand-black">{sqft} sqft</span>
                        <span className="text-[10px] text-brand-muted">আয়তন</span>
                    </div>
                </div>

                {/* Additional Badges (Available & Furnished) */}
                <div className="flex flex-wrap gap-1.5 mb-4 text-[11px]">
                    <span className="bg-white border border-brand-teal text-brand-teal px-2 py-0.5 rounded-full font-medium">
                        🗓️ {avail}
                    </span>
                    <span className="bg-gray-100 border border-brand-border text-brand-muted px-2 py-0.5 rounded-full">
                        🛋️ {furn}
                    </span>
                </div>
            </div>

            {/* Action */}
            <button
                onClick={() => onSelect && onSelect(item)}
                className="w-full py-2 px-4 bg-white text-brand-teal border border-brand-teal rounded-md text-xs font-semibold hover:bg-gray-50 transition-colors"
            >
                বাসা ভাড়ার বিবরণ ও যোগাযোগ →
            </button>
        </Card>
    );
};

export default HouseRentalCard;
