'use client';
import React from 'react';
import { 
    FiX, FiMapPin, FiPhone, FiCheckCircle, FiClock, 
    FiAward, FiDollarSign, FiInfo, FiActivity, FiCpu
} from 'react-icons/fi';

export default function NeurologyDetailModal({ isOpen, onClose, doctor }) {
    if (!isOpen || !doctor) return null;

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-fade-in">
            <div 
                className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-purple-100 transform transition-all animate-scale-up"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header Banner */}
                <div className="bg-gradient-to-r from-indigo-950 via-purple-950 to-slate-900 text-white p-6 relative">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full transition-colors backdrop-blur-md"
                    >
                        <FiX className="w-5 h-5" />
                    </button>
                    
                    <div className="flex items-center space-x-4">
                        <img 
                            src={doctor.photo || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80'} 
                            alt={doctor.name}
                            className="w-20 h-20 rounded-2xl object-cover border-2 border-purple-200 shadow-md flex-shrink-0"
                        />
                        <div className="space-y-1">
                            <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-200 text-xs font-bold border border-purple-400/30 inline-block">
                                {doctor.experienceYears ? `${doctor.experienceYears} বছরের অভিজ্ঞতা` : 'স্নায়ুরোগ বিশেষজ্ঞ'}
                            </span>
                            <h2 className="text-xl font-black text-white leading-snug">
                                {doctor.name}
                            </h2>
                            {doctor.degrees && (
                                <p className="text-xs text-purple-100/90 font-medium">
                                    {doctor.degrees}
                                </p>
                            )}
                            <p className="text-xs text-purple-300 font-extrabold">
                                {doctor.serviceType}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Body Content */}
                <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
                    
                    {/* Hospital / Clinic Affiliation */}
                    {doctor.hospitalAffiliation && (
                        <div className="bg-purple-50/60 p-3.5 rounded-2xl border border-purple-100 flex items-start space-x-3">
                            <FiAward className="w-5 h-5 text-purple-800 mt-0.5 flex-shrink-0" />
                            <div>
                                <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider">কর্মস্থল / পদবী</h4>
                                <p className="text-xs font-bold text-gray-800">{doctor.hospitalAffiliation}</p>
                            </div>
                        </div>
                    )}

                    {/* Quick Specs Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <div className="bg-gray-50 p-3.5 rounded-2xl border border-gray-100 flex items-center space-x-3">
                            <FiClock className="w-4 h-4 text-purple-800 flex-shrink-0" />
                            <div>
                                <span className="text-gray-400 font-bold block text-[10px]">চেম্বার সময়সূচী</span>
                                <span className="font-extrabold text-gray-800">{doctor.chamberTime || 'যোগাযোগ সাপেক্ষে'}</span>
                            </div>
                        </div>

                        <div className="bg-gray-50 p-3.5 rounded-2xl border border-gray-100 flex items-center space-x-3">
                            <FiDollarSign className="w-4 h-4 text-purple-800 flex-shrink-0" />
                            <div>
                                <span className="text-gray-400 font-bold block text-[10px]">ভিজিটিং ফি</span>
                                <span className="font-extrabold text-purple-950">
                                    {doctor.visitingFee ? `৳${doctor.visitingFee}` : 'আলোচনা সাপেক্ষে'}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Address & Upazila */}
                    <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 space-y-1">
                        <div className="flex items-center space-x-2 text-purple-800 text-xs font-bold">
                            <FiMapPin className="w-4 h-4 flex-shrink-0" />
                            <span>চেম্বার ও টেস্ট ল্যাবের ঠিকানা</span>
                        </div>
                        <p className="text-xs font-semibold text-gray-700 pl-6">
                            {doctor.address}, {doctor.upazila}, {doctor.district}
                        </p>
                    </div>

                    {/* Specialties list */}
                    {doctor.specialties && doctor.specialties.length > 0 && (
                        <div className="space-y-2">
                            <h4 className="text-xs font-extrabold text-gray-800 flex items-center space-x-1.5">
                                <FiActivity className="w-4 h-4 text-purple-800" />
                                <span>বিশেষায়িত নিউরোলজি ও ব্রেইন-স্পাইন সেবাসমূহ:</span>
                            </h4>
                            <div className="flex flex-wrap gap-2">
                                {doctor.specialties.map((spec, index) => (
                                    <span 
                                        key={index}
                                        className="px-3 py-1.5 rounded-xl bg-purple-50 text-purple-900 text-xs font-extrabold border border-purple-200/80 flex items-center space-x-1"
                                    >
                                        <FiCheckCircle className="w-3.5 h-3.5 text-purple-700 flex-shrink-0" />
                                        <span>{spec}</span>
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Description */}
                    {doctor.description && (
                        <div className="bg-purple-50/40 p-4 rounded-2xl border border-purple-100 space-y-1">
                            <h4 className="text-xs font-bold text-gray-500 flex items-center space-x-1">
                                <FiInfo className="w-3.5 h-3.5 text-purple-800" />
                                <span>বিস্তারিত পরিচিতি</span>
                            </h4>
                            <p className="text-xs text-gray-700 leading-relaxed font-medium">
                                {doctor.description}
                            </p>
                        </div>
                    )}
                </div>

                {/* Modal Footer / Action Button */}
                <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
                    <button
                        onClick={onClose}
                        className="px-5 py-2.5 rounded-xl bg-gray-200 hover:bg-gray-300 text-gray-700 text-xs font-bold transition-colors"
                    >
                        বন্ধ করুন
                    </button>

                    <a
                        href={`tel:${doctor.phone}`}
                        className="inline-flex items-center space-x-2 px-6 py-2.5 rounded-xl bg-purple-950 hover:bg-slate-900 text-white text-xs font-extrabold shadow-md hover:shadow-lg transition-all"
                    >
                        <FiPhone className="w-4 h-4" />
                        <span>সরাসরি কল করুন ({doctor.phone})</span>
                    </a>
                </div>
            </div>
        </div>
    );
}
