'use client';
import React from 'react';
import { FiPhone, FiMapPin, FiBriefcase, FiCheckCircle, FiXCircle, FiDollarSign } from 'react-icons/fi';

export default function RajMistriDetailModal({ isOpen, onClose, mistri }) {
    if (!isOpen || !mistri) return null;

    return (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-2xl relative animate-fadeIn">
                
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-700 bg-gray-100 rounded-full transition-colors z-10"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                {/* Profile Header */}
                <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6 pt-2">
                    <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden bg-gray-100 border-2 border-[#0E7C7B]/20 flex-shrink-0 shadow-md">
                        <img
                            src={mistri.photo || 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&w=600&q=80'}
                            alt={mistri.name}
                            className="w-full h-full object-cover"
                        />
                    </div>

                    <div className="flex-1 text-center sm:text-left space-y-2">
                        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                            {mistri.isAvailable ? (
                                <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
                                    <FiCheckCircle className="w-3.5 h-3.5" />
                                    <span>কাজে উপলব্ধ (Available)</span>
                                </span>
                            ) : (
                                <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 text-xs font-bold border border-amber-200">
                                    <FiXCircle className="w-3.5 h-3.5" />
                                    <span>বর্তমানে ব্যস্ত</span>
                                </span>
                            )}

                            <span className="px-2.5 py-0.5 rounded-full bg-teal-50 text-[#0E7C7B] text-xs font-extrabold border border-teal-200">
                                {mistri.experienceYears} বছর অভিজ্ঞতা
                            </span>
                        </div>

                        <h2 className="text-xl sm:text-2xl font-black text-[#111111]">
                            {mistri.name}
                        </h2>

                        <p className="text-xs sm:text-sm text-gray-500 flex items-center justify-center sm:justify-start space-x-1 font-medium">
                            <FiMapPin className="text-[#0E7C7B]" />
                            <span>{mistri.address || `${mistri.upazila}, ${mistri.district}`}</span>
                        </p>
                    </div>
                </div>

                {/* Contact Actions Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <a
                        href={`tel:${mistri.phone}`}
                        className="py-3 px-4 rounded-xl bg-[#0E7C7B] hover:bg-[#0A5C5B] text-white font-extrabold text-sm flex items-center justify-center space-x-2 shadow-md hover:shadow-lg transition-all"
                    >
                        <FiPhone className="w-4 h-4" />
                        <span>কল করুন: {mistri.phone}</span>
                    </a>

                    {mistri.alternatePhone ? (
                        <a
                            href={`tel:${mistri.alternatePhone}`}
                            className="py-3 px-4 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-sm flex items-center justify-center space-x-2 transition-all border border-gray-200"
                        >
                            <FiPhone className="w-4 h-4 text-gray-500" />
                            <span>বিকল্প নম্বর: {mistri.alternatePhone}</span>
                        </a>
                    ) : (
                        <div className="py-3 px-4 rounded-xl bg-teal-50/60 border border-teal-100 text-[#0E7C7B] font-bold text-xs flex items-center justify-center space-x-1">
                            <FiDollarSign className="w-4 h-4" />
                            <span>দৈনিক মজুরি: {mistri.dailyWage ? `৳${mistri.dailyWage}` : 'আলোচনা সাপেক্ষে'}</span>
                        </div>
                    )}
                </div>

                {/* Specialties List */}
                <div className="space-y-2">
                    <span className="text-xs font-extrabold text-gray-500 uppercase tracking-wider block">
                        দক্ষতা ও সার্ভিসসমূহ:
                    </span>
                    <div className="flex flex-wrap gap-2">
                        {mistri.specialties && mistri.specialties.map((spec, i) => (
                            <span key={i} className="px-3 py-1 rounded-xl bg-teal-50 text-[#0E7C7B] font-extrabold text-xs border border-teal-200">
                                ✓ {spec}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Description / Bio */}
                {mistri.description && (
                    <div className="space-y-1.5 border-t border-gray-100 pt-4">
                        <span className="text-xs font-extrabold text-gray-500 uppercase tracking-wider block">
                            অভিজ্ঞতার সংক্ষিপ্ত বিবরণ:
                        </span>
                        <p className="text-xs sm:text-sm text-gray-700 leading-relaxed bg-gray-50 p-4 rounded-2xl border border-gray-200/80">
                            {mistri.description}
                        </p>
                    </div>
                )}

                {/* Work Sample Photos Gallery */}
                {mistri.workSampleImages && mistri.workSampleImages.length > 0 && (
                    <div className="space-y-3 border-t border-gray-100 pt-4">
                        <span className="text-xs font-extrabold text-gray-500 uppercase tracking-wider block">
                            কাজের নমুনা ছবিসমূহ ({mistri.workSampleImages.length}):
                        </span>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                            {mistri.workSampleImages.map((imgUrl, i) => (
                                <div key={i} className="aspect-[4/3] rounded-xl overflow-hidden bg-gray-100 border border-gray-200 shadow-2xs">
                                    <img
                                        src={imgUrl}
                                        alt={`Work Sample ${i+1}`}
                                        className="w-full h-full object-cover hover:scale-105 transition-transform"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Modal Footer */}
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400 font-medium">
                    <span>দিনাজপুর স্মার্ট সিটি মিস্ত্রি ডিরেক্টরি</span>
                    <button
                        onClick={onClose}
                        className="px-4 py-2 rounded-xl bg-gray-100 text-gray-700 hover:bg-gray-200 font-bold transition-colors"
                    >
                        বন্ধ করুন
                    </button>
                </div>
            </div>
        </div>
    );
}
