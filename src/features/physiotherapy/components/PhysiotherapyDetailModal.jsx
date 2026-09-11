'use client';
import React from 'react';
import { 
    FiX, FiPhone, FiMapPin, FiClock, FiDollarSign, 
    FiCheckCircle, FiAward, FiBriefcase, FiActivity
} from 'react-icons/fi';

export default function PhysiotherapyDetailModal({ isOpen, onClose, doctor }) {
    if (!isOpen || !doctor) return null;

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6">
            <div 
                className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-cyan-100 transform transition-all"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Modal Header */}
                <div className="bg-gradient-to-r from-slate-950 via-cyan-950 to-blue-900 text-white p-6 relative">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full transition-colors"
                    >
                        <FiX className="w-5 h-5" />
                    </button>
                    
                    <div className="flex items-center space-x-4">
                        <img 
                            src={doctor.photo || doctor.image || 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=600&q=80'} 
                            alt={doctor.name}
                            className="w-20 h-20 rounded-2xl object-cover border-2 border-cyan-200 shadow-md flex-shrink-0"
                        />
                        <div className="space-y-1 min-w-0 flex-1">
                            <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-200 text-[10px] font-black border border-cyan-400/30">
                                {doctor.experienceYears ? `${doctor.experienceYears} বছর অভিজ্ঞতা` : doctor.experience || 'অভিজ্ঞ ফিজিওথেরাপিস্ট'}
                            </span>
                            <h2 className="text-lg font-black text-white truncate">{doctor.name}</h2>
                            <p className="text-xs text-cyan-100 font-medium truncate">{doctor.degrees || doctor.degree}</p>
                            <p className="text-xs text-blue-300 font-extrabold truncate">{doctor.serviceType || doctor.speciality}</p>
                        </div>
                    </div>
                </div>

                {/* Modal Body */}
                <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto text-xs">
                    
                    {/* Workplace & Affiliation */}
                    {(doctor.hospitalAffiliation || doctor.workplace) && (
                        <div className="bg-cyan-50/50 p-3.5 rounded-2xl border border-cyan-100/80 flex items-start space-x-3">
                            <FiBriefcase className="w-4 h-4 text-cyan-800 flex-shrink-0 mt-0.5" />
                            <div>
                                <h4 className="font-extrabold text-cyan-950">বর্তমান কর্মস্থল ও পদবী:</h4>
                                <p className="text-gray-700 font-medium leading-relaxed mt-0.5">
                                    {doctor.hospitalAffiliation || doctor.workplace}
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Visiting Info Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="bg-gray-50 p-3.5 rounded-2xl border border-gray-100 space-y-1">
                            <div className="flex items-center space-x-2 text-cyan-800 font-bold">
                                <FiClock className="w-4 h-4" />
                                <span>চেম্বার সময়সূচী</span>
                            </div>
                            <p className="text-gray-800 font-extrabold pl-6">
                                {doctor.chamberTime || doctor.visitingHours || 'যোগাযোগ সাপেক্ষে'}
                            </p>
                        </div>

                        <div className="bg-gray-50 p-3.5 rounded-2xl border border-gray-100 space-y-1">
                            <div className="flex items-center space-x-2 text-cyan-800 font-bold">
                                <FiDollarSign className="w-4 h-4" />
                                <span>পরামর্শ / সেশন ফি</span>
                            </div>
                            <p className="text-cyan-950 font-black pl-6">
                                {doctor.visitingFee ? `৳${doctor.visitingFee}` : doctor.fee || 'আলোচনা সাপেক্ষে'}
                            </p>
                        </div>
                    </div>

                    {/* Chamber Address */}
                    <div className="bg-gray-50 p-3.5 rounded-2xl border border-gray-100 space-y-1">
                        <div className="flex items-center space-x-2 text-cyan-800 font-bold">
                            <FiMapPin className="w-4 h-4" />
                            <span>চেম্বার / ফিজিওথেরাপি সেন্টারের ঠিকানা</span>
                        </div>
                        <p className="text-gray-800 font-bold pl-6 leading-relaxed">
                            {doctor.address || doctor.chamber} ({doctor.upazila || 'দিনাজপুর সদর'})
                        </p>
                    </div>

                    {/* Specialities list */}
                    {(doctor.specialties || doctor.services) && (
                        <div className="space-y-2">
                            <h4 className="font-extrabold text-gray-900 uppercase tracking-wider text-[11px] flex items-center space-x-1.5">
                                <FiActivity className="w-4 h-4 text-cyan-700" />
                                <span>বিশেষায়িত থেরাপি সেবাসমূহ:</span>
                            </h4>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {(doctor.specialties || doctor.services || []).map((spec, i) => (
                                    <div key={i} className="flex items-center space-x-2 bg-slate-50 p-2.5 rounded-xl border border-slate-200/80">
                                        <FiCheckCircle className="w-3.5 h-3.5 text-cyan-700 flex-shrink-0" />
                                        <span className="font-bold text-gray-800 text-xs">{spec}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Description */}
                    {doctor.description && (
                        <div className="space-y-1">
                            <h4 className="font-extrabold text-gray-900 uppercase tracking-wider text-[11px]">বিস্তারিত তথ্য:</h4>
                            <p className="text-gray-600 font-medium leading-relaxed bg-gray-50 p-3.5 rounded-2xl border border-gray-100">
                                {doctor.description}
                            </p>
                        </div>
                    )}
                </div>

                {/* Modal Footer Actions */}
                <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between gap-3">
                    <button
                        onClick={onClose}
                        className="px-5 py-2.5 rounded-xl bg-white hover:bg-gray-100 text-gray-700 font-bold border border-gray-200 transition-colors"
                    >
                        বন্ধ করুন
                    </button>

                    <a
                        href={`tel:${doctor.phone || doctor.serialPhone}`}
                        className="px-6 py-2.5 rounded-xl bg-slate-950 hover:bg-cyan-950 text-white font-extrabold flex items-center space-x-2 shadow-md transition-colors"
                    >
                        <FiPhone className="w-4 h-4" />
                        <span>সরাসরি কল করুন ({doctor.phone || doctor.serialPhone})</span>
                    </a>
                </div>
            </div>
        </div>
    );
}
