'use client';
import React from 'react';
import Badge from '../../../components/common/Badge';

export const HouseRentalDetailModal = ({ item, onClose }) => {
    if (!item) return null;

    const title = item.title || item.houseType || 'বাসা ভাড়া';
    const rentVal = Number(item.rent !== undefined ? item.rent : item.rentAmount) || 0;
    const serviceVal = Number(item.serviceCharge) || 0;
    const advanceVal = Number(item.advanceAmount !== undefined ? item.advanceAmount : item.advanceDeposit) || 0;
    const propType = item.propertyType || item.houseType || 'বাসা ভাড়া';
    const beds = item.bedrooms || 2;
    const baths = item.bathrooms || 1;
    const balc = item.balcony || 1;
    const sqft = item.size || item.sizeArea || 1000;
    const flr = item.floor || item.floorNumber || '২য় তলা';
    const totFlr = item.totalFloors || '৪ তলা';
    const furn = item.furnished || item.furnishingStatus || 'Unfurnished';
    const contactP = item.contactPhone || item.phone || '01700-000000';
    const contactN = item.contactName || item.ownerName || 'বাড়িওয়ালা';

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-black/40 backdrop-blur-xs animate-fadeIn overflow-y-auto">
            <div className="bg-white border border-brand-border rounded-xl w-full max-w-3xl p-6 sm:p-8 shadow-xl my-8 animate-slideUp">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-brand-border pb-4 mb-5">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <Badge variant="teal">{propType}</Badge>
                            <span className="text-xs text-brand-muted">উপলব্ধ: {item.availableFrom || 'আজ থেকে'}</span>
                        </div>
                        <h3 className="text-xl sm:text-2xl font-bold text-brand-black">{title}</h3>
                        <p className="text-xs text-brand-muted">📍 {item.address || item.location}, {item.area || 'দিনাজপুর'}</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-brand-muted hover:text-brand-black text-2xl font-bold px-2"
                    >
                        ✕
                    </button>
                </div>

                {/* Images */}
                <div className="space-y-4 mb-6">
                    <img
                        src={item.images?.[0] || 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800'}
                        alt={title}
                        className="w-full h-64 object-cover rounded-lg border border-brand-border"
                    />

                    {Array.isArray(item.images) && item.images.length > 1 && (
                        <div className="flex gap-2 overflow-x-auto pb-2">
                            {item.images.map((img, i) => (
                                <img
                                    key={i}
                                    src={img}
                                    alt={`Gallery ${i}`}
                                    className="w-24 h-16 object-cover rounded border border-brand-border flex-shrink-0"
                                />
                            ))}
                        </div>
                    )}
                </div>

                {/* Price & Financial Breakdown */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-gray-50 border border-brand-border rounded-lg p-4 mb-6 text-center">
                    <div>
                        <span className="text-xs text-brand-muted block">মাসিক ভাড়া</span>
                        <span className="text-xl font-extrabold text-brand-teal">৳{rentVal.toLocaleString('bn-BD')}</span>
                    </div>
                    <div>
                        <span className="text-xs text-brand-muted block">সার্ভিস চার্জ</span>
                        <span className="text-base font-bold text-brand-black">৳{serviceVal.toLocaleString('bn-BD')}</span>
                    </div>
                    <div>
                        <span className="text-xs text-brand-muted block">অগ্রিম জামানত</span>
                        <span className="text-base font-bold text-brand-black">৳{advanceVal.toLocaleString('bn-BD')}</span>
                    </div>
                </div>

                {/* Property Specifications Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white border border-brand-border rounded-lg p-4 mb-6 text-xs text-brand-black">
                    <div><span className="text-brand-muted block">বেডরুম:</span> <span className="font-bold text-brand-teal">{beds} টি</span></div>
                    <div><span className="text-brand-muted block">বাথরুম:</span> <span className="font-bold text-brand-teal">{baths} টি</span></div>
                    <div><span className="text-brand-muted block">বারান্দা:</span> <span>{balc} টি</span></div>
                    <div><span className="text-brand-muted block">আয়তন:</span> <span>{sqft} sqft</span></div>
                    <div><span className="text-brand-muted block">তলা:</span> <span>{flr} ({totFlr})</span></div>
                    <div><span className="text-brand-muted block">ফার্নিচার:</span> <span>{furn}</span></div>
                    <div><span className="text-brand-muted block">গ্যাস:</span> <span>{item.gas || 'সুবিধা আছে'}</span></div>
                    <div><span className="text-brand-muted block">পানি:</span> <span>{item.water || '২৪ ঘণ্টা'}</span></div>
                    <div><span className="text-brand-muted block">বিদ্যুৎ:</span> <span>{item.electricity || 'ডিজিটাল মিটার'}</span></div>
                    <div><span className="text-brand-muted block">পার্কিং:</span> <span>{item.parking || 'সুবিধা আছে'}</span></div>
                </div>

                {/* Description */}
                <div className="mb-6">
                    <h4 className="font-bold text-sm mb-1 text-brand-black">বিবরণ</h4>
                    <p className="text-xs sm:text-sm text-brand-muted whitespace-pre-line leading-relaxed">
                        {item.description || 'বাসা সংক্রান্ত বিস্তারিত বিবরণ দেওয়া হয়নি।'}
                    </p>
                </div>

                {/* Contact Box */}
                <div className="border-t border-brand-border pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 bg-gray-50 p-4 rounded-lg">
                    <div>
                        <span className="text-xs text-brand-muted block">মালিক / যোগাযোগকারী:</span>
                        <span className="text-sm font-bold text-brand-black">{contactN}</span>
                    </div>
                    <div className="flex items-center gap-3 w-full sm:w-auto">
                        <a
                            href={`tel:${contactP}`}
                            className="flex-1 sm:flex-none text-center px-5 py-2.5 bg-brand-teal text-white font-bold text-sm rounded-md hover:bg-[#0c6b6a] transition-colors"
                        >
                            📞 কল করুন: {contactP}
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HouseRentalDetailModal;
