'use client';
import React from 'react';
import Card from '../../../components/common/Card';
import Badge from '../../../components/common/Badge';

export const HospitalCard = ({ item, onSelect }) => {
    return (
        <Card className="hover:border-brand-teal transition-all flex flex-col justify-between h-full group">
            <div>
                {/* Cover / Image Header */}
                <div className="relative h-44 -mx-5 -mt-5 mb-4 overflow-hidden rounded-t-xl bg-gray-100">
                    <img
                        src={item.coverImage || item.logo || 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=600&auto=format&fit=crop&q=80'}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                    
                    {/* Floating Badges */}
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1">
                        <Badge variant="teal">{item.hospitalType}</Badge>
                        {item.isVerified && <Badge variant="outline">✓ Verified</Badge>}
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 text-white">
                        <span className="text-[11px] font-medium text-gray-200 block">📍 {item.area || 'দিনাজপুর'}</span>
                        <h4 className="text-base font-bold line-clamp-1 group-hover:text-teal-300 transition-colors">
                            {item.name}
                        </h4>
                    </div>
                </div>

                {/* Badges for Emergency, ICU, Bed count */}
                <div className="flex flex-wrap items-center gap-1.5 mb-3 text-[11px]">
                    {item.emergencyAvailable && (
                        <span className="bg-red-50 text-red-700 border border-red-200 px-2 py-0.5 rounded-full font-bold">
                            🚑 24/7 Emergency
                        </span>
                    )}
                    {item.icuAvailable && (
                        <span className="bg-teal-50 text-brand-teal border border-teal-200 px-2 py-0.5 rounded-full font-bold">
                            🏥 ICU Available
                        </span>
                    )}
                    {item.ccuAvailable && (
                        <span className="bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded-full font-bold">
                            🫀 CCU
                        </span>
                    )}
                    <span className="bg-gray-100 text-brand-black border border-brand-border px-2 py-0.5 rounded-full font-medium ml-auto">
                        🛏 {item.bedCount || 50}+ শয্যা
                    </span>
                </div>

                {/* Departments Tag Pills */}
                {Array.isArray(item.departments) && item.departments.length > 0 && (
                    <div className="mb-3">
                        <span className="text-[11px] text-brand-muted block mb-1">বিভাগসমূহ:</span>
                        <div className="flex flex-wrap gap-1">
                            {item.departments.slice(0, 3).map((dept, idx) => (
                                <span key={idx} className="bg-white border border-brand-border text-brand-black text-[10px] px-2 py-0.5 rounded">
                                    {dept}
                                </span>
                            ))}
                            {item.departments.length > 3 && (
                                <span className="text-[10px] text-brand-muted px-1">+{item.departments.length - 3}</span>
                            )}
                        </div>
                    </div>
                )}

                {/* Contact info */}
                <div className="text-xs space-y-1 text-brand-black mb-4">
                    <p className="line-clamp-1">🏠 <span className="text-brand-muted">{item.address}</span></p>
                    <p>📞 হেল্পলাইন: <span className="font-bold text-brand-teal">{item.phone}</span></p>
                </div>
            </div>

            {/* Action Button */}
            <button
                onClick={() => onSelect && onSelect(item)}
                className="w-full py-2 px-4 bg-white text-brand-teal border border-brand-teal rounded-md text-xs font-semibold hover:bg-gray-50 transition-colors"
            >
                বিস্তারিত সেবা ও ডাক্তারদের তালিকা →
            </button>
        </Card>
    );
};

export default HospitalCard;
