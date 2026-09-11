'use client';
import React from 'react';
import { 
    FiX, FiPhone, FiMapPin, FiClock, FiCheckCircle, 
    FiAward, FiDollarSign, FiShield, FiHeart
} from 'react-icons/fi';

export default function EndocrinologyDetailModal({ isOpen, onClose, doctor }) {
    if (!isOpen || !doctor) return null;

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
            <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-emerald-100 transform transition-all">
                
                {/* Modal Header Banner */}
                <div className="bg-gradient-to-r from-emerald-950 via-teal-950 to-slate-900 text-white p-6 relative">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full transition-colors"
                        title="বন্ধ করুন"
                    >
                        <FiX className="w-5 h-5" />
                    </button>

                    <div className="flex items-start space-x-4">
                        <img 
                            src={doctor.photo || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80'} 
                            alt={doctor.name}
                            className="w-20 h-20 rounded-2xl object-cover border-2 border-emerald-300 shadow-md flex-shrink-0"
                        />
                        <div className="space-y-1 pr-6">
                            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 text-[11px] font-bold">
                                {doctor.serviceType || 'ডায়াবেটিস, থাইরয়েড & হরমোন специалист'}
                            </span>
                            <h2 className="text-xl font-black text-white leading-snug">
                                {doctor.name}
                            </h2>
                            {doctor.degrees && (
                                <p className="text-xs text-emerald-200 font-semibold">
                                    {doctor.degrees}
                                </p>
                            )}
                            <p className="text-xs text-teal-100/90 font-medium flex items-center space-x-1 pt-1">
                                <FiMapPin className="w-3.5 h-3.5 text-emerald-300 flex-shrink-0" />
                                <span>{doctor.upazila}, {doctor.district}</span>
                            </p>
                        </div>
                    </div>
                </div>

                {/* Modal Body */}
                <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
                    
                    {/* Hospital / Clinic Affiliation */}
                    {doctor.hospitalAffiliation && (
                        <div className="bg-emerald-50/60 p-4 rounded-2xl border border-emerald-100/80 flex items-start space-x-3">
                            <FiAward className="w-5 h-5 text-emerald-700 flex-shrink-0 mt-0.5" />
                            <div>
                                <h4 className="text-xs font-extrabold text-emerald-950 uppercase tracking-wider">কর্মস্থল / হাসপাতাল পদবী</h4>
                                <p className="text-xs font-bold text-gray-800 mt-0.5 leading-relaxed">{doctor.hospitalAffiliation}</p>
                            </div>
                        </div>
                    )}

                    {/* Visiting Fee & Timing Stats Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="bg-teal-50/70 p-4 rounded-2xl border border-teal-100 flex items-center space-x-3">
                            <div className="w-10 h-10 rounded-xl bg-teal-100 text-teal-800 flex items-center justify-center font-black">
                                <FiDollarSign className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-[11px] font-bold text-gray-500">ভিজিটিং ফি</p>
                                <p className="text-sm font-black text-emerald-950">
                                    {doctor.visitingFee ? `৳${doctor.visitingFee}` : 'আলোচনা সাপেক্ষে'}
                                </p>
                            </div>
                        </div>

                        <div className="bg-emerald-50/70 p-4 rounded-2xl border border-emerald-100 flex items-center space-x-3">
                            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-black">
                                <FiClock className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-[11px] font-bold text-gray-500">রোগী দেখার সময়সূচী</p>
                                <p className="text-xs font-extrabold text-emerald-950 leading-snug">
                                    {doctor.chamberTime || 'বিকাল ৪:০০ - রাত ৮:৩০'}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Specialties Badges */}
                    {doctor.specialties && doctor.specialties.length > 0 && (
                        <div className="space-y-2">
                            <h4 className="text-xs font-extrabold text-gray-700 uppercase tracking-wider flex items-center space-x-1.5">
                                <FiShield className="text-emerald-700 w-4 h-4" />
                                <span>বিশেষ সেবা ও ডায়াবেটিস-হরমোন চিকিৎসাসমূহ:</span>
                            </h4>
                            <div className="flex flex-wrap gap-2">
                                {doctor.specialties.map((item, idx) => (
                                    <span 
                                        key={idx}
                                        className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-900 border border-emerald-200/80 text-xs font-bold flex items-center space-x-1.5"
                                    >
                                        <FiCheckCircle className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                                        <span>{item}</span>
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Full Address */}
                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 space-y-1">
                        <h4 className="text-xs font-extrabold text-slate-700 uppercase tracking-wider flex items-center space-x-1.5">
                            <FiMapPin className="text-slate-600 w-4 h-4" />
                            <span>চেম্বার / ডায়াবেটিস সেন্টারের পূর্ণাঙ্গ ঠিকানা</span>
                        </h4>
                        <p className="text-xs font-bold text-slate-800 leading-relaxed pl-5">
                            {doctor.address}
                        </p>
                    </div>

                    {/* Description */}
                    {doctor.description && (
                        <div className="space-y-1">
                            <h4 className="text-xs font-extrabold text-gray-700 uppercase tracking-wider">ডাক্তার / সেন্টার পরিচিতি</h4>
                            <p className="text-xs text-gray-600 font-medium leading-relaxed bg-gray-50 p-3.5 rounded-2xl border border-gray-100">
                                {doctor.description}
                            </p>
                        </div>
                    )}

                    {/* Work Samples / Chamber Photos */}
                    {doctor.workSampleImages && doctor.workSampleImages.length > 0 && (
                        <div className="space-y-2">
                            <h4 className="text-xs font-extrabold text-gray-700 uppercase tracking-wider">চেম্বার / সেন্টার গ্যালারি</h4>
                            <div className="grid grid-cols-2 gap-3">
                                {doctor.workSampleImages.map((img, i) => (
                                    <img 
                                        key={i} 
                                        src={img} 
                                        alt="Chamber"
                                        className="w-full h-28 rounded-2xl object-cover border border-gray-200"
                                    />
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Modal Footer CTA */}
                <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between gap-3">
                    <button
                        onClick={onClose}
                        className="px-5 py-2.5 rounded-xl text-xs font-bold text-gray-600 hover:bg-gray-200 transition-colors"
                    >
                        বন্ধ করুন
                    </button>

                    <a
                        href={`tel:${doctor.phone}`}
                        className="flex-1 max-w-xs py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-950 to-teal-900 hover:from-slate-900 hover:to-emerald-950 text-white text-xs font-extrabold flex items-center justify-center space-x-2 shadow-lg shadow-emerald-950/20 transition-all transform active:scale-95"
                    >
                        <FiPhone className="w-4 h-4" />
                        <span>সিরিয়াল বা তথ্যের জন্য কল করুন ({doctor.phone})</span>
                    </a>
                </div>
            </div>
        </div>
    );
}
