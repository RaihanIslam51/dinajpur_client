'use client';
import React from 'react';
import { 
    FiX, FiPhone, FiMapPin, FiClock, FiDollarSign, 
    FiAward, FiCheckCircle, FiShield, FiActivity, FiUserCheck, FiCompass
} from 'react-icons/fi';

export default function OrthopedicsDetailModal({ specialist, onClose }) {
    if (!specialist) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto animate-fadeIn">
            <div className="relative w-full max-w-2xl bg-slate-900 border border-amber-800/50 rounded-3xl shadow-2xl overflow-hidden my-8 text-slate-100">
                {/* Header background gradient */}
                <div className="relative bg-gradient-to-r from-amber-950 via-orange-950 to-slate-900 p-6 border-b border-amber-800/40">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 text-slate-400 hover:text-white bg-slate-900/60 p-2 rounded-full border border-slate-700/50 transition-all hover:rotate-90"
                    >
                        <FiX className="text-xl" />
                    </button>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                        <img
                            src={specialist.photo || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80'}
                            alt={specialist.name}
                            className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-2 border-amber-500/40 bg-slate-950 flex-shrink-0 shadow-lg"
                        />
                        <div>
                            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-amber-950 text-amber-300 border border-amber-800/60 mb-2">
                                {specialist.serviceType || 'অর্থোপেডিক & ট্রমা সার্জন'}
                            </span>
                            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                                {specialist.name}
                            </h2>
                            <p className="text-xs sm:text-sm text-amber-300 mt-1 font-medium">
                                {specialist.degrees}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Body Content */}
                <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto scrollbar-thin scrollbar-thumb-slate-800">
                    {/* Hospital Affiliation & Experience */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {specialist.hospitalAffiliation && (
                            <div className="bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800/80">
                                <span className="text-xs text-slate-400 block mb-1">বর্তমান কর্মস্থল / পদবী:</span>
                                <p className="text-xs sm:text-sm font-semibold text-slate-200">{specialist.hospitalAffiliation}</p>
                            </div>
                        )}
                        <div className="bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800/80 flex items-center justify-between">
                            <div>
                                <span className="text-xs text-slate-400 block">অভিজ্ঞতা:</span>
                                <p className="text-sm font-bold text-amber-400">{specialist.experienceYears || 0} বছর+</p>
                            </div>
                            <FiAward className="text-2xl text-amber-400 opacity-80" />
                        </div>
                    </div>

                    {/* Description */}
                    {specialist.description && (
                        <div className="bg-slate-950/40 p-4 rounded-2xl border border-slate-800/60">
                            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                                <FiUserCheck className="text-amber-400" /> সারসংক্ষেপ:
                            </h4>
                            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                                {specialist.description}
                            </p>
                        </div>
                    )}

                    {/* Chamber, Time & Fee */}
                    <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800 space-y-3">
                        <div className="flex items-start text-xs sm:text-sm">
                            <FiMapPin className="text-amber-400 text-base mr-2.5 mt-0.5 flex-shrink-0" />
                            <div>
                                <span className="font-semibold text-slate-300">চেম্বারের ঠিকানা:</span>
                                <p className="text-slate-400 mt-0.5">{specialist.address}, {specialist.upazila}, {specialist.district}</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-800/60">
                            <div className="flex items-center text-xs sm:text-sm">
                                <FiClock className="text-amber-400 text-base mr-2 flex-shrink-0" />
                                <div>
                                    <span className="text-slate-400">রোগী দেখার সময়:</span>
                                    <p className="font-semibold text-slate-200">{specialist.chamberTime}</p>
                                </div>
                            </div>

                            <div className="flex items-center text-xs sm:text-sm">
                                <FiDollarSign className="text-amber-400 text-base mr-2 flex-shrink-0" />
                                <div>
                                    <span className="text-slate-400">পরামর্শ/ভিজিটিং ফি:</span>
                                    <p className="font-bold text-amber-400">৳{specialist.visitingFee}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Specialties */}
                    {specialist.specialties && specialist.specialties.length > 0 && (
                        <div>
                            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                                <FiCompass className="text-amber-400" /> অর্থোপেডিক সেবাসমূহ:
                            </h4>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {specialist.specialties.map((spec, index) => (
                                    <div key={index} className="flex items-center text-xs bg-slate-950/70 p-2.5 rounded-xl border border-slate-800 text-slate-200">
                                        <FiCheckCircle className="text-amber-400 mr-2 flex-shrink-0" />
                                        <span>{spec}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer Call Action */}
                <div className="p-4 bg-slate-950 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <div>
                        <span className="text-xs text-slate-400 block">সিরিয়াল ও তথ্যের জন্য কল:</span>
                        <span className="text-sm font-bold text-amber-400">{specialist.phone}</span>
                    </div>

                    <div className="flex items-center gap-2 w-full sm:w-auto">
                        <a
                            href={`tel:${specialist.phone}`}
                            className="flex-1 sm:flex-none inline-flex items-center justify-center bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white font-semibold text-xs py-2.5 px-5 rounded-xl shadow-lg shadow-amber-950 transition-all"
                        >
                            <FiPhone className="mr-2 text-sm" /> সরাসরি কল করুন
                        </a>
                        <button
                            onClick={onClose}
                            className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs py-2.5 px-4 rounded-xl border border-slate-700/60 transition-colors"
                        >
                            বন্ধ করুন
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
