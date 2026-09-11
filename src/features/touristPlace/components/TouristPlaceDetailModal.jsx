'use client';
import React from 'react';
import Badge from '../../../components/common/Badge';

export const TouristPlaceDetailModal = ({ spot, onClose }) => {
    if (!spot) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-black/40 backdrop-blur-xs animate-fadeIn overflow-y-auto">
            <div className="bg-white border border-brand-border rounded-xl w-full max-w-3xl p-6 sm:p-8 shadow-xl my-8 animate-slideUp">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-brand-border pb-4 mb-5">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <h3 className="text-2xl font-bold text-brand-black">{spot.name}</h3>
                            {spot.isVerified && <Badge variant="teal">✅ Verified</Badge>}
                        </div>
                        <p className="text-xs text-brand-muted">📍 {spot.address}, {spot.area}</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-brand-muted hover:text-brand-black text-2xl font-bold px-2"
                    >
                        ✕
                    </button>
                </div>

                {/* Cover & Gallery Images */}
                <div className="space-y-4 mb-6">
                    <img
                        src={spot.coverImage || spot.images?.[0] || 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800'}
                        alt={spot.name}
                        className="w-full h-64 object-cover rounded-lg border border-brand-border"
                    />

                    {Array.isArray(spot.images) && spot.images.length > 1 && (
                        <div className="flex gap-2 overflow-x-auto pb-2">
                            {spot.images.map((img, i) => (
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

                {/* Grid Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-gray-50 border border-brand-border rounded-lg p-4 mb-6 text-xs text-brand-black">
                    <div><span className="text-brand-muted font-medium">ক্যাটাগরি:</span> <span className="font-bold text-brand-teal">{spot.category}</span></div>
                    <div><span className="text-brand-muted font-medium">প্রবেশ ফি:</span> <span className="font-bold text-brand-black">{Number(spot.entryFee) > 0 ? `৳${spot.entryFee}` : 'ফ্রি প্রবেশ'}</span></div>
                    <div><span className="text-brand-muted font-medium">খোলা ও বন্ধের সময়:</span> <span>{spot.openingTime || '09:00 AM'} - {spot.closingTime || '05:00 PM'}</span></div>
                    <div><span className="text-brand-muted font-medium">উপযুক্ত সময়:</span> <span>{spot.bestTimeToVisit || 'সারা বছর'}</span></div>
                    <div><span className="text-brand-muted font-medium">যোগাযোগ:</span> <span className="font-bold text-brand-teal">{spot.contactNumber || 'তথ্য নেই'}</span></div>
                    <div><span className="text-brand-muted font-medium">অবস্থান/কোঅর্ডিনেট:</span> <span>{spot.location || spot.area}</span></div>
                </div>

                {/* Description & Route Info */}
                <div className="space-y-4 mb-6 text-sm text-brand-black leading-relaxed">
                    <div>
                        <h4 className="font-bold text-base mb-1 text-brand-black">বিবরণ</h4>
                        <p className="text-brand-muted text-xs sm:text-sm whitespace-pre-line">
                            {spot.description || spot.shortDescription || 'কোনো বিবরণ তথ্য নেই।'}
                        </p>
                    </div>

                    {spot.howToGo && (
                        <div>
                            <h4 className="font-bold text-sm mb-1 text-brand-black">🚗 যাতায়াত মাধ্যম (কীভাবে যাবেন)</h4>
                            <p className="text-brand-muted text-xs whitespace-pre-line">{spot.howToGo}</p>
                        </div>
                    )}
                </div>

                {/* Facilities & Nearby Places */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-brand-border pt-4 text-xs">
                    {Array.isArray(spot.facilities) && spot.facilities.length > 0 && (
                        <div>
                            <h5 className="font-bold mb-2 text-brand-black">সুযোগ-সুবিধাসমূহ:</h5>
                            <div className="flex flex-wrap gap-1.5">
                                {spot.facilities.map((f, i) => (
                                    <span key={i} className="bg-white border border-brand-teal text-brand-teal px-2 py-0.5 rounded-full">
                                        ✓ {f}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {Array.isArray(spot.nearbyPlaces) && spot.nearbyPlaces.length > 0 && (
                        <div>
                            <h5 className="font-bold mb-2 text-brand-black">আশেপাশের দর্শনীয় স্থান:</h5>
                            <div className="flex flex-wrap gap-1.5">
                                {spot.nearbyPlaces.map((n, i) => (
                                    <span key={i} className="bg-gray-100 border border-brand-border text-brand-black px-2 py-0.5 rounded-full">
                                        📍 {n}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TouristPlaceDetailModal;
