'use client';
import React from 'react';
import Card from '../../../components/common/Card';
import Badge from '../../../components/common/Badge';

export const PoliceStationCard = ({ item, onSelect }) => {
    return (
        <Card className="hover:border-brand-teal transition-all flex flex-col justify-between h-full group">
            <div>
                {/* Header & Type Badge */}
                <div className="flex justify-between items-start gap-2 mb-3">
                    <div>
                        <div className="flex flex-wrap items-center gap-1.5 mb-1">
                            <Badge variant="teal">👮 {item.policeStationType}</Badge>
                            {item.onlineGD && (
                                <span className="bg-blue-50 text-blue-700 border border-blue-200 text-[10px] px-1.5 py-0.2 rounded font-bold">
                                    💻 Online GD
                                </span>
                            )}
                        </div>
                        <h4 className="text-lg font-bold text-brand-black group-hover:text-brand-teal transition-colors line-clamp-1 mt-0.5">
                            {item.name}
                        </h4>
                        <p className="text-xs text-brand-muted line-clamp-1">📍 {item.address || item.area || 'দিনাজপুর'}</p>
                    </div>
                </div>

                {/* OC Info Box */}
                <div className="bg-gray-50 border border-brand-border rounded-md p-3 mb-4 text-xs space-y-1.5">
                    {item.ocName && (
                        <p className="font-semibold text-brand-black line-clamp-1">
                            👮‍♂️ কর্মকর্তা: <span className="font-normal text-brand-muted">{item.ocName}</span>
                        </p>
                    )}
                    {item.ocPhone && (
                        <p className="text-brand-black">
                            📱 ওসি মোবাইল: <span className="font-bold text-brand-teal">{item.ocPhone}</span>
                        </p>
                    )}
                    <p className="text-brand-black">
                        📞 কন্ট্রোল রুম/ডিউটি: <span className="font-bold text-brand-black">{item.phone}</span>
                    </p>
                    <p className="text-[11px] text-brand-muted">
                        ⏰ সময়সূচী: {item.officeHours || '২৪ ঘণ্টা খোলা'}
                    </p>
                </div>

                {/* Service Areas tag list */}
                {Array.isArray(item.serviceAreas) && item.serviceAreas.length > 0 && (
                    <div className="mb-4">
                        <span className="text-[11px] text-brand-muted block mb-1">আওতাধীন এলাকা:</span>
                        <div className="flex flex-wrap gap-1">
                            {item.serviceAreas.slice(0, 3).map((area, idx) => (
                                <span key={idx} className="bg-white border border-brand-border text-brand-black text-[10px] px-2 py-0.5 rounded">
                                    {area}
                                </span>
                            ))}
                            {item.serviceAreas.length > 3 && (
                                <span className="text-[10px] text-brand-muted px-1">+{item.serviceAreas.length - 3}</span>
                            )}
                        </div>
                    </div>
                )}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
                <a
                    href={`tel:${item.emergencyNumber || '999'}`}
                    className="flex-1 py-2 px-3 bg-red-600 text-white rounded-md text-xs font-bold text-center hover:bg-red-700 transition-colors"
                >
                    🚑 জরুরি ৯৯৯ কল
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

export default PoliceStationCard;
