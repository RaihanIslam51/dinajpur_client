'use client';
import React from 'react';
import Badge from '../../../components/common/Badge';

export const BusServiceDetailModal = ({ item, onClose }) => {
    if (!item) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-black/40 backdrop-blur-xs animate-fadeIn overflow-y-auto">
            <div className="bg-white border border-brand-border rounded-xl w-full max-w-3xl p-6 sm:p-8 shadow-xl my-8 animate-slideUp">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-brand-border pb-4 mb-5">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <Badge variant="teal">{item.serviceType}</Badge>
                            <span className="text-xs text-brand-muted">{item.availability || 'প্রতিদিন সচল'}</span>
                        </div>
                        <h3 className="text-xl sm:text-2xl font-bold text-brand-black">{item.name}</h3>
                        <p className="text-xs text-brand-muted">📍 কাউন্টার: {item.address}, {item.location}</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-brand-muted hover:text-brand-black text-2xl font-bold px-2"
                    >
                        ✕
                    </button>
                </div>

                {/* Route Banner Box */}
                <div className="bg-gray-50 border border-brand-border rounded-lg p-4 mb-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
                    <div>
                        <span className="text-xs text-brand-muted block">বাসের রুট:</span>
                        <span className="text-base font-extrabold text-brand-black">{item.route}</span>
                        <span className="text-xs text-brand-muted block mt-0.5">{item.startPoint} ➔ {item.endPoint}</span>
                    </div>
                    <div className="bg-white border border-brand-teal p-3 rounded-md text-center w-full sm:w-auto">
                        <span className="text-xs text-brand-muted block">টিকিট ভাড়া:</span>
                        <span className="text-xl font-extrabold text-brand-teal">৳{item.fare || 0}</span>
                        {item.rent > 0 && <span className="text-[11px] text-brand-muted block">রিজার্ভ: ৳{item.rent}</span>}
                    </div>
                </div>

                {/* Schedules & Intermediate Stops */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                    {/* Timings */}
                    <div className="bg-white border border-brand-border rounded-lg p-4">
                        <h4 className="font-bold text-sm text-brand-black mb-3">⏰ ছাড়ার সময়সূচী (Timings)</h4>
                        {Array.isArray(item.schedule) && item.schedule.length > 0 ? (
                            <div className="flex flex-wrap gap-2">
                                {item.schedule.map((t, i) => (
                                    <span key={i} className="bg-brand-teal text-white text-xs font-bold px-3 py-1 rounded">
                                        {t}
                                    </span>
                                ))}
                            </div>
                        ) : (
                            <p className="text-xs text-brand-muted">সময়সূচীর নির্দিষ্ট তালিকা নেই।</p>
                        )}
                    </div>

                    {/* Intermediate Stops */}
                    <div className="bg-white border border-brand-border rounded-lg p-4">
                        <h4 className="font-bold text-sm text-brand-black mb-3">🚏 মধ্যবর্তী স্টপেজসমূহ (Stops)</h4>
                        {Array.isArray(item.stops) && item.stops.length > 0 ? (
                            <div className="flex flex-wrap gap-1.5">
                                {item.stops.map((s, i) => (
                                    <span key={i} className="bg-gray-100 border border-brand-border text-brand-black text-xs px-2.5 py-1 rounded-full">
                                        • {s}
                                    </span>
                                ))}
                            </div>
                        ) : (
                            <p className="text-xs text-brand-muted">ডাইরেক্ট রুট (কোনো স্টপেজ নেই)।</p>
                        )}
                    </div>
                </div>

                {/* Additional Specs */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 bg-gray-50 border border-brand-border rounded-lg p-4 mb-6 text-xs text-brand-black">
                    <div><span className="text-brand-muted block">যানবাহনের মডেল:</span> <span className="font-bold">{item.vehicleType || 'N/A'}</span></div>
                    <div><span className="text-brand-muted block">উপলব্ধতা:</span> <span>{item.availability || 'প্রতিদিন সচল'}</span></div>
                    <div><span className="text-brand-muted block">স্ট্যাটাস:</span> <span className="font-bold text-brand-teal">{item.status}</span></div>
                </div>

                {/* Description */}
                {item.description && (
                    <div className="mb-6">
                        <h4 className="font-bold text-sm mb-1 text-brand-black">বিবরণ & সার্ভিস সহায়িকা</h4>
                        <p className="text-xs sm:text-sm text-brand-muted whitespace-pre-line leading-relaxed">
                            {item.description}
                        </p>
                    </div>
                )}

                {/* Contact & Booking Call */}
                <div className="border-t border-brand-border pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 bg-gray-50 p-4 rounded-lg">
                    <div>
                        <span className="text-xs text-brand-muted block">কাউন্টার ফোন নম্বর:</span>
                        <span className="text-sm font-bold text-brand-black">{item.phone}</span>
                    </div>
                    <div className="flex items-center gap-3 w-full sm:w-auto">
                        <a
                            href={`tel:${item.phone}`}
                            className="flex-1 sm:flex-none text-center px-6 py-2.5 bg-brand-teal text-white font-bold text-sm rounded-md hover:bg-[#0c6b6a] transition-colors"
                        >
                            📞 টিকিটের জন্য ফোন করুন: {item.phone}
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BusServiceDetailModal;
