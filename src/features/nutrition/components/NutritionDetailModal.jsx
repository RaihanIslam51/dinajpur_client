'use client';
import React from 'react';
import { 
    FiX, FiPhone, FiMapPin, FiClock, FiDollarSign, 
    FiCheckCircle, FiAward, FiHeart, FiActivity, FiShield 
} from 'react-icons/fi';

export default function NutritionDetailModal({ isOpen, onClose, doctor }) {
    if (!isOpen || !doctor) return null;

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div 
                className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-emerald-100 animate-in fade-in zoom-in duration-200"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header Banner */}
                <div className="relative bg-gradient-to-r from-emerald-950 via-teal-950 to-slate-900 p-6 text-white">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                        aria-label="Close modal"
                    >
                        <FiX className="w-5 h-5" />
                    </button>

                    <div className="flex items-start space-x-4">
                        <img 
                            src={doctor.photo || 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80'} 
                            alt={doctor.name}
                            className="w-20 h-20 rounded-2xl object-cover border-2 border-emerald-200 shadow-md flex-shrink-0"
                        />
                        <div className="space-y-1 text-left">
                            <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-200 text-xs font-bold border border-emerald-400/30">
                                {doctor.experienceYears} বছর অভিজ্ঞতা
                            </span>
                            <h2 className="text-xl font-black text-white">{doctor.name}</h2>
                            <p className="text-xs text-emerald-100/90 font-medium">{doctor.degrees}</p>
                            <p className="text-xs font-extrabold text-emerald-300">{doctor.serviceType}</p>
                        </div>
                    </div>
                </div>

                {/* Content Body */}
                <div className="p-6 space-y-5 text-left max-h-[70vh] overflow-y-auto">
                    
                    {/* Hospital / Clinic Affiliation */}
                    {doctor.hospitalAffiliation && (
                        <div className="bg-emerald-50/60 p-3.5 rounded-2xl border border-emerald-100 flex items-start space-x-3">
                            <FiAward className="w-5 h-5 text-emerald-700 flex-shrink-0 mt-0.5" />
                            <div>
                                <h4 className="text-xs font-black text-emerald-950 uppercase tracking-wider">বর্তমান কর্মস্থল / পদবী</h4>
                                <p className="text-xs font-bold text-gray-800">{doctor.hospitalAffiliation}</p>
                            </div>
                        </div>
                    )}

                    {/* Specialties */}
                    <div className="space-y-2">
                        <h4 className="text-xs font-black text-gray-500 uppercase tracking-wider flex items-center space-x-1.5">
                            <FiActivity className="text-emerald-700" />
                            <span>বিশেষ পুষ্টি সেবা ও ডায়েট চার্ট:</span>
                        </h4>
                        <div className="grid grid-cols-1 gap-2">
                            {doctor.specialties && doctor.specialties.map((spec, i) => (
                                <div key={i} className="flex items-center space-x-2 text-xs font-bold text-gray-700 bg-gray-50 p-2.5 rounded-xl border border-gray-100">
                                    <FiCheckCircle className="w-4 h-4 text-emerald-800 flex-shrink-0" />
                                    <span>{spec}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Chamber Details Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                        <div className="bg-gray-50 p-3.5 rounded-2xl border border-gray-100 space-y-1">
                            <span className="text-[10px] font-black text-gray-400 uppercase tracking-wider flex items-center space-x-1">
                                <FiClock className="text-emerald-700" />
                                <span>চেম্বার সময়সূচী</span>
                            </span>
                            <p className="text-xs font-bold text-gray-800">{doctor.chamberTime}</p>
                        </div>

                        <div className="bg-gray-50 p-3.5 rounded-2xl border border-gray-100 space-y-1">
                            <span className="text-[10px] font-black text-gray-400 uppercase tracking-wider flex items-center space-x-1">
                                <FiDollarSign className="text-emerald-700" />
                                <span>পরামর্শ ফি</span>
                            </span>
                            <p className="text-xs font-extrabold text-emerald-950">
                                {doctor.visitingFee ? `৳${doctor.visitingFee}` : 'আলোচনা সাপেক্ষে'}
                            </p>
                        </div>
                    </div>

                    {/* Address & Upazila */}
                    <div className="bg-gray-50 p-3.5 rounded-2xl border border-gray-100 space-y-1">
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-wider flex items-center space-x-1">
                            <FiMapPin className="text-emerald-700" />
                            <span>চেম্বার ঠিকানা</span>
                        </span>
                        <p className="text-xs font-bold text-gray-800">{doctor.address}</p>
                        <p className="text-[11px] font-extrabold text-emerald-900">{doctor.upazila}, {doctor.district}</p>
                    </div>

                    {/* Description */}
                    {doctor.description && (
                        <div className="space-y-1 pt-1">
                            <h4 className="text-xs font-black text-gray-500 uppercase tracking-wider">বিস্তারিত বিবরণ</h4>
                            <p className="text-xs text-gray-600 font-medium leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">
                                {doctor.description}
                            </p>
                        </div>
                    )}
                </div>

                {/* Footer Action */}
                <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
                    <span className="text-xs text-gray-500 font-bold">সিরিয়ালের জন্য সরাসরি কল করুন</span>
                    <a
                        href={`tel:${doctor.phone}`}
                        className="inline-flex items-center space-x-2 bg-emerald-950 hover:bg-slate-900 text-white px-5 py-2.5 rounded-xl text-xs font-extrabold shadow-md transition-all"
                    >
                        <FiPhone className="w-4 h-4" />
                        <span>{doctor.phone}</span>
                    </a>
                </div>
            </div>
        </div>
    );
}
