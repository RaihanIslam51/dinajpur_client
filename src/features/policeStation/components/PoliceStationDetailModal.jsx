'use client';
import React from 'react';
import Badge from '../../../components/common/Badge';

export const PoliceStationDetailModal = ({ item, onClose }) => {
    if (!item) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-black/40 backdrop-blur-xs animate-fadeIn overflow-y-auto">
            <div className="bg-white border border-brand-border rounded-xl w-full max-w-3xl p-6 sm:p-8 shadow-xl my-8 animate-slideUp">
                {/* Header */}
                <div className="flex items-start justify-between border-b border-brand-border pb-4 mb-5">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <Badge variant="teal">👮 {item.policeStationType}</Badge>
                            {item.onlineGD && <span className="bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded font-bold">💻 অনলাইন জিডি সুবিধা</span>}
                        </div>
                        <h2 className="text-xl sm:text-2xl font-bold text-brand-black">{item.name}</h2>
                        <p className="text-xs text-brand-muted">📍 {item.address}, {item.area}</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-brand-muted hover:text-brand-black text-2xl font-bold px-2"
                    >
                        ✕
                    </button>
                </div>

                {/* Emergency Banner */}
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div>
                        <span className="text-xs text-red-600 font-bold block">জাতীয় জরুরি পুলিশি সেবা:</span>
                        <span className="text-lg font-extrabold text-brand-black">📞 ৯৯৯ (জরুরি হেল্পলাইন) / {item.emergencyNumber}</span>
                        <span className="text-xs text-brand-muted block mt-0.5">অফিস সময়: {item.officeHours || '২৪ ঘণ্টা সার্ভিস'}</span>
                    </div>
                    <a
                        href={`tel:${item.emergencyNumber || '999'}`}
                        className="w-full sm:w-auto px-6 py-2.5 bg-red-600 text-white font-bold text-xs rounded-md text-center hover:bg-red-700 transition-colors"
                    >
                        🚑 জরুরি কল করুন (999)
                    </a>
                </div>

                {/* OC Info Card */}
                <div className="bg-teal-50/50 border border-teal-200 rounded-lg p-4 mb-6">
                    <h4 className="font-bold text-sm text-brand-black mb-2">👮‍♂️ ভারপ্রাপ্ত কর্মকর্তা (ওসি) এর তথ্য</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <div><span className="text-brand-muted block">ওসি স্যারের নাম:</span> <span className="font-bold text-brand-black">{item.ocName || 'N/A'}</span></div>
                        <div><span className="text-brand-muted block">ওসি স্যারের মোবাইল:</span> <span className="font-bold text-brand-teal">{item.ocPhone || item.phone}</span></div>
                        <div><span className="text-brand-muted block">ডিউটি কন্ট্রোল রুম:</span> <span className="font-bold text-brand-black">{item.phone}</span></div>
                        <div><span className="text-brand-muted block">অফিসিয়াল ইমেইল:</span> <span>{item.email || 'N/A'}</span></div>
                    </div>
                </div>

                {/* Service Areas & Complaint Methods */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                    {/* Areas */}
                    <div className="bg-white border border-brand-border rounded-lg p-4">
                        <h4 className="font-bold text-sm text-brand-black mb-3">📍 আওতাধীন সেবার এলাকা/ইউনিয়ন</h4>
                        {Array.isArray(item.serviceAreas) && item.serviceAreas.length > 0 ? (
                            <div className="flex flex-wrap gap-1.5">
                                {item.serviceAreas.map((a, i) => (
                                    <span key={i} className="bg-gray-100 border border-brand-border text-brand-black text-xs px-2.5 py-1 rounded">
                                        • {a}
                                    </span>
                                ))}
                            </div>
                        ) : (
                            <p className="text-xs text-brand-muted">এলাকার তালিকা দেওয়া নেই।</p>
                        )}
                    </div>

                    {/* Complaint Methods */}
                    <div className="bg-white border border-brand-border rounded-lg p-4">
                        <h4 className="font-bold text-sm text-brand-black mb-3">📝 অভিযোগ দেওয়ার উপায়সমূহ</h4>
                        {Array.isArray(item.complaintMethods) && item.complaintMethods.length > 0 ? (
                            <div className="flex flex-wrap gap-1.5">
                                {item.complaintMethods.map((cm, i) => (
                                    <span key={i} className="bg-teal-50 border border-teal-200 text-brand-teal text-xs font-medium px-2.5 py-1 rounded">
                                        ✓ {cm}
                                    </span>
                                ))}
                            </div>
                        ) : (
                            <p className="text-xs text-brand-muted">অভিযোগের পদ্ধতি দেওয়া নেই।</p>
                        )}
                    </div>
                </div>

                {/* Description */}
                {item.description && (
                    <div className="mb-6">
                        <h4 className="font-bold text-sm mb-1 text-brand-black">থানার বিবরণ ও নির্দেশনা</h4>
                        <p className="text-xs sm:text-sm text-brand-muted whitespace-pre-line leading-relaxed">
                            {item.description}
                        </p>
                    </div>
                )}

                {/* Footer Actions */}
                <div className="border-t border-brand-border pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 bg-gray-50 p-4 rounded-lg">
                    <div>
                        <span className="text-xs text-brand-muted block">থানার কন্ট্রোল রুম ফোন:</span>
                        <span className="text-base font-bold text-brand-black">{item.phone}</span>
                    </div>
                    <div className="flex gap-2 w-full sm:w-auto">
                        <a
                            href={`tel:${item.phone}`}
                            className="flex-1 sm:flex-none text-center px-6 py-2.5 bg-brand-teal text-white font-bold text-sm rounded-md hover:bg-[#0c6b6a] transition-colors"
                        >
                            📞 থানায় ফোন করুন ({item.phone})
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PoliceStationDetailModal;
