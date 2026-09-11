'use client';
import React from 'react';
import Badge from '../../../components/common/Badge';

export const HospitalDetailModal = ({ item, onClose }) => {
    if (!item) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-black/40 backdrop-blur-xs animate-fadeIn overflow-y-auto">
            <div className="bg-white border border-brand-border rounded-xl w-full max-w-4xl p-6 sm:p-8 shadow-xl my-8 animate-slideUp">
                {/* Header Banner */}
                <div className="relative h-48 -mx-6 sm:-mx-8 -mt-6 sm:-mt-8 mb-6 overflow-hidden rounded-t-xl bg-gray-900">
                    <img
                        src={item.coverImage || item.logo || 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=1000&auto=format&fit=crop&q=80'}
                        alt={item.name}
                        className="w-full h-full object-cover opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                    
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 text-white bg-black/50 hover:bg-black/80 w-8 h-8 rounded-full flex items-center justify-center font-bold"
                    >
                        ✕
                    </button>

                    <div className="absolute bottom-4 left-6 right-6 text-white flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3">
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <Badge variant="teal">{item.hospitalType}</Badge>
                                {item.isVerified && <span className="bg-white/20 text-white text-[10px] px-2 py-0.5 rounded">✓ Verified Smart City</span>}
                            </div>
                            <h2 className="text-xl sm:text-2xl font-bold">{item.name}</h2>
                            <p className="text-xs text-gray-300">📍 {item.address}, {item.area}</p>
                        </div>
                        <div className="bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-lg text-right border border-white/20">
                            <span className="text-xs text-gray-300 block">মোট শয্যা / বেড:</span>
                            <span className="text-lg font-extrabold text-teal-300">🛏 {item.bedCount || 50}+</span>
                        </div>
                    </div>
                </div>

                {/* Grid Info: Emergency Badges, Timings, Hotline */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                    <div className="bg-gray-50 border border-brand-border p-3.5 rounded-lg text-xs">
                        <span className="text-brand-muted block mb-1">সময়সূচী & ডিউটি:</span>
                        <span className="font-bold text-brand-black block">খোলার সময়: {item.openingTime}</span>
                        <span className="font-semibold text-brand-muted block">বন্ধের সময়: {item.closingTime}</span>
                    </div>

                    <div className="bg-gray-50 border border-brand-border p-3.5 rounded-lg text-xs">
                        <span className="text-brand-muted block mb-1">জরুরি যোগাযোগ:</span>
                        <span className="font-bold text-brand-teal block">📞 {item.phone}</span>
                        {item.emergencyPhone && <span className="font-bold text-red-600 block">🚑 {item.emergencyPhone}</span>}
                    </div>

                    <div className="bg-gray-50 border border-brand-border p-3.5 rounded-lg text-xs">
                        <span className="text-brand-muted block mb-1">ডিজিটাল সেবা:</span>
                        {item.email && <span className="block truncate">✉️ {item.email}</span>}
                        {item.website ? (
                            <a href={item.website} target="_blank" rel="noreferrer" className="text-brand-teal font-semibold hover:underline block truncate">
                                🌐 {item.website}
                            </a>
                        ) : (
                            <span className="text-brand-muted block">🌐 ওয়েবসাইট দেওয়া নেই</span>
                        )}
                    </div>
                </div>

                {/* Emergency Services Pill Box */}
                <div className="bg-teal-50/50 border border-teal-200 rounded-lg p-4 mb-6">
                    <h4 className="font-bold text-sm text-brand-black mb-2">🏥 জরুরি আইসিইউ ও অ্যাম্বুলেন্স সেবা</h4>
                    <div className="flex flex-wrap gap-2 text-xs">
                        <span className={`px-3 py-1 rounded-full font-bold ${item.emergencyAvailable ? 'bg-red-100 text-red-700 border border-red-300' : 'bg-gray-100 text-gray-400'}`}>
                            {item.emergencyAvailable ? '✓ ২৪/৭ জরুরি বিভাগ সক্রিয়' : '✕ জরুরি বিভাগ নেই'}
                        </span>
                        <span className={`px-3 py-1 rounded-full font-bold ${item.icuAvailable ? 'bg-teal-100 text-brand-teal border border-teal-300' : 'bg-gray-100 text-gray-400'}`}>
                            {item.icuAvailable ? '✓ আইসিইউ (ICU) আছে' : '✕ আইসিইউ নেই'}
                        </span>
                        <span className={`px-3 py-1 rounded-full font-bold ${item.ccuAvailable ? 'bg-blue-100 text-blue-700 border border-blue-300' : 'bg-gray-100 text-gray-400'}`}>
                            {item.ccuAvailable ? '✓ সিসিইউ (CCU) সেবা' : '✕ সিসিইউ নেই'}
                        </span>
                        <span className={`px-3 py-1 rounded-full font-bold ${item.ambulanceAvailable ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' : 'bg-gray-100 text-gray-400'}`}>
                            {item.ambulanceAvailable ? '✓ অ্যাম্বুলেন্স সেবা আছে' : '✕ অ্যাম্বুলেন্স নেই'}
                        </span>
                    </div>
                </div>

                {/* Departments & Facilities */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                    {/* Departments */}
                    <div className="bg-white border border-brand-border rounded-lg p-4">
                        <h4 className="font-bold text-sm text-brand-black mb-3">🩺 চিকিৎসা বিভাগসমূহ (Departments)</h4>
                        {Array.isArray(item.departments) && item.departments.length > 0 ? (
                            <div className="flex flex-wrap gap-1.5">
                                {item.departments.map((d, i) => (
                                    <span key={i} className="bg-gray-100 border border-brand-border text-brand-black text-xs px-2.5 py-1 rounded">
                                        • {d}
                                    </span>
                                ))}
                            </div>
                        ) : (
                            <p className="text-xs text-brand-muted">বিভাগের তালিকা দেওয়া নেই।</p>
                        )}
                    </div>

                    {/* Facilities */}
                    <div className="bg-white border border-brand-border rounded-lg p-4">
                        <h4 className="font-bold text-sm text-brand-black mb-3">🛠 সুযোগ-সুবিধাসমূহ (Facilities)</h4>
                        {Array.isArray(item.facilities) && item.facilities.length > 0 ? (
                            <div className="flex flex-wrap gap-1.5">
                                {item.facilities.map((f, i) => (
                                    <span key={i} className="bg-teal-50 border border-teal-200 text-brand-teal text-xs font-medium px-2.5 py-1 rounded">
                                        ✓ {f}
                                    </span>
                                ))}
                            </div>
                        ) : (
                            <p className="text-xs text-brand-muted">সুযোগ সুবিধার তথ্য দেওয়া নেই।</p>
                        )}
                    </div>
                </div>

                {/* Doctors List */}
                {Array.isArray(item.doctors) && item.doctors.length > 0 && (
                    <div className="mb-6 bg-gray-50 border border-brand-border rounded-lg p-4">
                        <h4 className="font-bold text-sm text-brand-black mb-2">👨‍⚕️ কর্মরত প্রখ্যাত চিকিৎসকবৃন্দ</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                            {item.doctors.map((doc, idx) => (
                                <div key={idx} className="bg-white border border-brand-border p-2 rounded flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-brand-teal"></span>
                                    <span className="font-medium text-brand-black">{doc}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Description */}
                {item.description && (
                    <div className="mb-6">
                        <h4 className="font-bold text-sm mb-1 text-brand-black">হাসপাতালের বিবরণ ও সেবা সহায়িকা</h4>
                        <p className="text-xs sm:text-sm text-brand-muted whitespace-pre-line leading-relaxed">
                            {item.description}
                        </p>
                    </div>
                )}

                {/* Contact Action Footer */}
                <div className="border-t border-brand-border pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 bg-gray-50 p-4 rounded-lg">
                    <div>
                        <span className="text-xs text-brand-muted block">জরুরি হেল্পলাইন নম্বর:</span>
                        <span className="text-base font-bold text-brand-black">{item.phone}</span>
                    </div>
                    <div className="flex gap-2 w-full sm:w-auto">
                        <a
                            href={`tel:${item.phone}`}
                            className="flex-1 sm:flex-none text-center px-6 py-2.5 bg-brand-teal text-white font-bold text-sm rounded-md hover:bg-[#0c6b6a] transition-colors"
                        >
                            📞 ফোন করুন ({item.phone})
                        </a>
                        {item.emergencyPhone && (
                            <a
                                href={`tel:${item.emergencyPhone}`}
                                className="flex-1 sm:flex-none text-center px-6 py-2.5 bg-red-600 text-white font-bold text-sm rounded-md hover:bg-red-700 transition-colors"
                            >
                                🚑 জরুরি হটলাইন
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HospitalDetailModal;
