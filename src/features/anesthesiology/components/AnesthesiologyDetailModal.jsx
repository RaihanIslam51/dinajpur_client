'use client';
import React from 'react';
import { 
    FiX, FiMapPin, FiPhone, FiCheckCircle, FiClock, 
    FiAward, FiDollarSign, FiInfo, FiActivity, FiShield
} from 'react-icons/fi';

export default function AnesthesiologyDetailModal({ isOpen, onClose, doctor }) {
    if (!isOpen || !doctor) return null;

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-fade-in">
            <div 
                className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-indigo-100 transform transition-all animate-scale-up"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header Banner */}
                <div className="bg-gradient-to-r from-slate-950 via-indigo-950 to-violet-900 text-white p-6 relative">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full transition-colors backdrop-blur-md"
                    >
                        <FiX className="w-5 h-5" />
                    </button>
                    
                    <div className="flex items-center space-x-4">
                        <img 
                            src={doctor.photo || doctor.image || 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=600&q=80'} 
                            alt={doctor.name}
                            className="w-20 h-20 rounded-2xl object-cover border-2 border-indigo-200 shadow-md flex-shrink-0"
                        />
                        <div className="space-y-1">
                            <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-200 text-xs font-bold border border-indigo-400/30 inline-block">
                                {doctor.experienceYears ? `${doctor.experienceYears} বছরের অভিজ্ঞতা` : doctor.experience || 'অভিজ্ঞ অ্যানেস্থেসিওলজিস্ট'}
                            </span>
                            <h2 className="text-xl font-black text-white leading-snug">
                                {doctor.name}
                            </h2>
                            {(doctor.degrees || doctor.degree) && (
                                <p className="text-xs text-indigo-100/90 font-medium">
                                    {doctor.degrees || doctor.degree}
                                </p>
                            )}
                            <p className="text-xs text-indigo-300 font-extrabold">
                                {doctor.serviceType || doctor.speciality || 'অ্যানেস্থেসিওলজি ও ক্রিটিক্যাল কেয়ার'}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Body Content */}
                <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
                    
                    {/* Hospital / Clinic Affiliation */}
                    {(doctor.hospitalAffiliation || doctor.workplace) && (
                        <div className="bg-indigo-50/60 p-3.5 rounded-2xl border border-indigo-100 flex items-start space-x-3">
                            <FiAward className="w-5 h-5 text-indigo-800 mt-0.5 flex-shrink-0" />
                            <div>
                                <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider">কর্মস্থল / হাসপাতাল</h4>
                                <p className="text-xs font-bold text-gray-800">{doctor.hospitalAffiliation || doctor.workplace}</p>
                            </div>
                        </div>
                    )}

                    {/* Quick Specs Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <div className="bg-gray-50 p-3.5 rounded-2xl border border-gray-100 flex items-center space-x-3">
                            <FiClock className="w-4 h-4 text-indigo-800 flex-shrink-0" />
                            <div>
                                <span className="text-gray-400 font-bold block text-[10px]">ওটি/রোগী দেখার সময়</span>
                                <span className="font-extrabold text-gray-800">{doctor.chamberTime || doctor.visitingHours || 'জরুরি অন-কল'}</span>
                            </div>
                        </div>

                        <div className="bg-gray-50 p-3.5 rounded-2xl border border-gray-100 flex items-center space-x-3">
                            <FiDollarSign className="w-4 h-4 text-indigo-800 flex-shrink-0" />
                            <div>
                                <span className="text-gray-400 font-bold block text-[10px]">অ্যানেস্থেসিয়া / কনসালটেশন ফি</span>
                                <span className="font-extrabold text-indigo-950">
                                    {doctor.visitingFee ? `৳${doctor.visitingFee}` : doctor.fee || 'আলোচনা সাপেক্ষে'}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Address & Upazila */}
                    <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 space-y-1">
                        <div className="flex items-center space-x-2 text-indigo-800 text-xs font-bold">
                            <FiMapPin className="w-4 h-4 flex-shrink-0" />
                            <span>চেম্বার / হাসপাতালের ঠিকানা</span>
                        </div>
                        <p className="text-xs font-semibold text-gray-700 pl-6">
                            {doctor.address || doctor.chamber}, {doctor.upazila || 'দিনাজপুর সদর'}
                        </p>
                    </div>

                    {/* Specialties list */}
                    {((doctor.specialties && doctor.specialties.length > 0) || (doctor.services && doctor.services.length > 0)) && (
                        <div className="space-y-2">
                            <h4 className="text-xs font-extrabold text-gray-800 flex items-center space-x-1.5">
                                <FiActivity className="w-4 h-4 text-indigo-800" />
                                <span>বিশেষায়িত অ্যানেস্থেসিয়া ও আইসিইউ সেবাসমূহ:</span>
                            </h4>
                            <div className="flex flex-wrap gap-2">
                                {(doctor.specialties || doctor.services).map((spec, index) => (
                                    <span 
                                        key={index}
                                        className="px-3 py-1.5 rounded-xl bg-indigo-50 text-indigo-900 text-xs font-extrabold border border-indigo-200/80 flex items-center space-x-1"
                                    >
                                        <FiCheckCircle className="w-3.5 h-3.5 text-indigo-700 flex-shrink-0" />
                                        <span>{spec}</span>
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Description */}
                    {doctor.description && (
                        <div className="bg-indigo-50/40 p-4 rounded-2xl border border-indigo-100 space-y-1">
                            <h4 className="text-xs font-bold text-gray-500 flex items-center space-x-1">
                                <FiInfo className="w-3.5 h-3.5 text-indigo-800" />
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
                        href={`tel:${doctor.phone || doctor.serialPhone}`}
                        className="inline-flex items-center space-x-2 px-6 py-2.5 rounded-xl bg-slate-950 hover:bg-indigo-950 text-white text-xs font-extrabold shadow-md hover:shadow-lg transition-all"
                    >
                        <FiPhone className="w-4 h-4" />
                        <span>সরাসরি কল করুন ({doctor.phone || doctor.serialPhone})</span>
                    </a>
                </div>
            </div>
        </div>
    );
}
