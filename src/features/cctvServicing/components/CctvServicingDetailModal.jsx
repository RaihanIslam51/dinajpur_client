'use client';
import React from 'react';
import { FiX, FiPhone, FiMapPin, FiCheckCircle, FiXCircle, FiBriefcase, FiDollarSign } from 'react-icons/fi';

export default function CctvServicingDetailModal({ isOpen, onClose, mistri }) {
    if (!isOpen || !mistri) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
            <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-100 my-8">
                
                {/* Modal Header */}
                <div className="relative bg-gradient-to-r from-teal-800 to-[#0E7C7B] p-6 text-white rounded-t-3xl">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors"
                    >
                        <FiX className="w-5 h-5" />
                    </button>

                    <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-5 pt-2">
                        <img
                            src={mistri.photo || 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=600&q=80'}
                            alt={mistri.name}
                            className="w-24 h-24 rounded-2xl object-cover border-2 border-white/60 shadow-lg"
                        />
                        <div className="text-center sm:text-left space-y-1">
                            <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-white text-[11px] font-extrabold backdrop-blur-md inline-block">
                                📹 সিসিটিভি ক্যামেরা ইনস্টলেশন & সিকিউরিটি টেকনিশিয়ান
                            </span>
                            <h2 className="text-xl sm:text-2xl font-black text-white">{mistri.name}</h2>
                            <p className="text-xs text-white/80 font-medium">
                                {mistri.experienceYears} বছরের এইচডি/আইপি সিসিটিভি, ডিভিআর/এনভিআর কনফিগারেশন, মেমরি ওয়াইফাই ক্যামেরা ও নেটওয়ার্ক লাইভ ভিউ অভিজ্ঞতা
                            </p>
                        </div>
                    </div>
                </div>

                {/* Modal Body */}
                <div className="p-6 space-y-6">
                    
                    {/* Status & Wage Banner */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="p-4 rounded-2xl bg-teal-50/80 border border-teal-200/80 flex items-center space-x-3">
                            <FiDollarSign className="w-5 h-5 text-teal-700 flex-shrink-0" />
                            <div>
                                <p className="text-[11px] font-bold text-teal-600">সার্ভিস ফি / ক্যামেরা ফিটিং চার্জ</p>
                                <p className="text-sm font-extrabold text-teal-900">
                                    {mistri.dailyWage ? `৳${mistri.dailyWage} (আলোচনা সাপেক্ষে)` : 'আলোচনা সাপেক্ষে'}
                                </p>
                            </div>
                        </div>

                        <div className="p-4 rounded-2xl bg-teal-50/80 border border-teal-200/80 flex items-center space-x-3">
                            {mistri.isAvailable ? (
                                <>
                                    <FiCheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                                    <div>
                                        <p className="text-[11px] font-bold text-emerald-600">কাজের অবস্থা</p>
                                        <p className="text-sm font-extrabold text-emerald-900">কাজের জন্য উপলব্ধ (Available)</p>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <FiXCircle className="w-5 h-5 text-amber-600 flex-shrink-0" />
                                    <div>
                                        <p className="text-[11px] font-bold text-amber-600">কাজের অবস্থা</p>
                                        <p className="text-sm font-extrabold text-amber-900">বর্তমানে ব্যস্ত (Busy)</p>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Specialties */}
                    <div>
                        <h4 className="text-xs font-black text-gray-500 uppercase tracking-wider mb-2 flex items-center space-x-1">
                            <FiBriefcase className="w-4 h-4 text-[#0E7C7B]" />
                            <span>বিশেষজ্ঞতা ও সিসিটিভি কাজের ধরন</span>
                        </h4>
                        <div className="flex flex-wrap gap-2">
                            {mistri.specialties && mistri.specialties.map((spec, idx) => (
                                <span key={idx} className="px-3 py-1 rounded-xl bg-gray-100 text-gray-800 text-xs font-extrabold border border-gray-200">
                                    {spec}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Address & Contact */}
                    <div className="space-y-2 text-xs font-semibold text-gray-700 bg-gray-50 p-4 rounded-2xl border border-gray-200/80">
                        <div className="flex items-center space-x-2">
                            <FiMapPin className="text-[#0E7C7B] w-4 h-4 flex-shrink-0" />
                            <span><strong>ঠিকানা / শোরুম:</strong> {mistri.address || `${mistri.upazila}, ${mistri.district}`}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <FiPhone className="text-[#0E7C7B] w-4 h-4 flex-shrink-0" />
                            <span><strong>মোবাইল:</strong> {mistri.phone} {mistri.alternatePhone ? `| ${mistri.alternatePhone}` : ''}</span>
                        </div>
                    </div>

                    {/* Description */}
                    {mistri.description && (
                        <div>
                            <h4 className="text-xs font-black text-gray-500 uppercase tracking-wider mb-1">বিস্তারিত বিবরণ</h4>
                            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium bg-gray-50/50 p-3.5 rounded-2xl border border-gray-100">
                                {mistri.description}
                            </p>
                        </div>
                    )}

                    {/* Work Sample Images */}
                    {mistri.workSampleImages && mistri.workSampleImages.length > 0 && (
                        <div>
                            <h4 className="text-xs font-black text-gray-500 uppercase tracking-wider mb-2">পূর্বের ক্যামেরা ফিটিং ও সিসিটিভি ওয়্যারিংয়ের ছবি</h4>
                            <div className="grid grid-cols-2 gap-3">
                                {mistri.workSampleImages.map((imgUrl, i) => (
                                    <div key={i} className="h-36 rounded-2xl overflow-hidden bg-gray-100 border border-gray-200">
                                        <img src={imgUrl} alt={`Sample ${i}`} className="w-full h-full object-cover" />
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Call CTA Button */}
                    <div className="pt-2">
                        <a
                            href={`tel:${mistri.phone}`}
                            className="w-full py-3.5 px-4 rounded-2xl bg-[#0E7C7B] hover:bg-[#0A5C5B] text-white font-extrabold text-sm flex items-center justify-center space-x-2 shadow-md hover:shadow-lg transition-all"
                        >
                            <FiPhone className="w-4 h-4" />
                            <span>সরাসরি কল করুন ({mistri.phone})</span>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
