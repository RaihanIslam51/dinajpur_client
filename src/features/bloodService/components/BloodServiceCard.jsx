'use client';
import React from 'react';
import Card from '../../../components/common/Card';
import Badge from '../../../components/common/Badge';

export const BloodServiceCard = ({ item, onSelect }) => {
    return (
        <Card className="hover:border-brand-teal transition-all flex flex-col justify-between h-full group">
            <div>
                {/* Header & Blood Group Badge */}
                <div className="flex justify-between items-start gap-2 mb-3">
                    <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5 mb-1">
                            <Badge variant="teal">{item.serviceType || 'স্বেচ্ছাসেবক ডোনার'}</Badge>
                            {item.isVerified && (
                                <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] px-1.5 py-0.2 rounded font-bold">
                                    ✓ Verified
                                </span>
                            )}
                        </div>
                        <h4 className="text-lg font-bold text-brand-black group-hover:text-brand-teal transition-colors line-clamp-1">
                            {item.name}
                        </h4>
                        <p className="text-xs text-brand-muted line-clamp-1">📍 {item.address || item.area || 'দিনাজপুর'}</p>
                    </div>

                    {/* Blood Group Circle */}
                    <div className="w-14 h-14 rounded-full bg-red-600 text-white flex flex-col items-center justify-center font-extrabold shadow-md flex-shrink-0 group-hover:scale-105 transition-transform">
                        <span className="text-lg leading-none">{item.bloodGroup}</span>
                        <span className="text-[9px] uppercase tracking-tighter opacity-90 font-medium">Group</span>
                    </div>
                </div>

                {/* Status & Availability Info Box */}
                <div className="bg-gray-50 border border-brand-border rounded-md p-3 mb-4 text-xs space-y-1.5">
                    {item.availableForEmergency && (
                        <div className="flex items-center gap-1 text-red-600 font-bold text-[11px]">
                            <span>🚑 ২৪/৭ জরুরি প্রয়োজনে প্রস্তুত</span>
                        </div>
                    )}
                    <p className="text-brand-black line-clamp-1">
                        ⏱️ উপলব্ধতা: <span className="text-brand-muted">{item.availability}</span>
                    </p>
                    {item.lastDonationDate && (
                        <p className="text-brand-black text-[11px]">
                            📅 শেষ রক্তদান: <span className="font-semibold text-brand-teal">{item.lastDonationDate}</span>
                        </p>
                    )}
                    {item.hospital && (
                        <p className="text-brand-black text-[11px] line-clamp-1">
                            🏥 নিকটস্থ হাসপাতাল: <span className="text-brand-muted">{item.hospital}</span>
                        </p>
                    )}
                </div>

                {/* Primary Phone contact */}
                <div className="text-xs mb-4">
                    <span className="text-brand-muted block text-[11px]">যোগাযোগ নম্বর:</span>
                    <span className="font-extrabold text-brand-teal text-base">{item.contactNumber}</span>
                </div>
            </div>

            {/* Action Call Button */}
            <div className="flex gap-2">
                <a
                    href={`tel:${item.contactNumber}`}
                    className="flex-1 py-2 px-3 bg-brand-teal text-white rounded-md text-xs font-bold text-center hover:bg-[#0c6b6a] transition-colors"
                >
                    📞 রক্ত চাইতে ফোন করুন
                </a>
                <button
                    onClick={() => onSelect && onSelect(item)}
                    className="py-2 px-3 border border-brand-teal text-brand-teal rounded-md text-xs font-semibold hover:bg-gray-50 transition-colors"
                >
                    বিস্তারিত →
                </button>
            </div>
        </Card>
    );
};

export default BloodServiceCard;
