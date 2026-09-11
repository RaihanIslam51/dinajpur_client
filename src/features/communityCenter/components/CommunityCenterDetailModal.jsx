'use client';
import React from 'react';
import { 
    FiX, FiPhone, FiMapPin, FiCheckCircle, 
    FiDollarSign, FiUsers, FiAward, FiShield, FiHome
} from 'react-icons/fi';

export default function CommunityCenterDetailModal({ isOpen, onClose, mistri }) {
    if (!isOpen || !mistri) return null;

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
            <div 
                className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden border border-gray-100 flex flex-col max-h-[90vh] transition-all transform scale-100"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Modal Header Banner */}
                <div className="relative bg-gradient-to-r from-emerald-950 via-teal-900 to-emerald-900 text-white p-6 sm:p-8">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full backdrop-blur-md transition-colors"
                        aria-label="Close modal"
                    >
                        <FiX className="w-5 h-5" />
                    </button>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-5">
                        <img 
                            src={mistri.photo || 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=600&q=80'} 
                            alt={mistri.name} 
                            className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-2 border-white/30 shadow-md flex-shrink-0"
                        />
                        <div className="space-y-1.5 min-w-0">
                            <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/20 backdrop-blur-md text-emerald-200 text-xs font-black border border-emerald-400/30">
                                {mistri.centerType || 'কমিউনিটি সেন্টার'}
                            </span>
                            <h2 className="text-xl sm:text-2xl font-black text-white leading-tight">
                                {mistri.name}
                            </h2>
                            <p className="text-xs sm:text-sm text-emerald-100/90 font-medium flex items-center space-x-1.5">
                                <FiMapPin className="text-teal-300 w-4 h-4 flex-shrink-0" />
                                <span>{mistri.address}, {mistri.upazila}, {mistri.district}</span>
                            </p>
                        </div>
                    </div>
                </div>

                {/* Modal Body Scrollable */}
                <div className="p-6 sm:p-8 space-y-6 overflow-y-auto flex-1 text-gray-800">
                    
                    {/* Key Info Badges */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        <div className="bg-emerald-50/70 p-3.5 rounded-2xl border border-emerald-100/80 flex items-center space-x-3">
                            <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold">
                                <FiUsers className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-[11px] font-bold text-gray-500">ধারণক্ষমতা</p>
                                <p className="text-xs font-black text-gray-900">{mistri.capacity ? `${mistri.capacity}+ জন` : 'N/A'}</p>
                            </div>
                        </div>

                        <div className="bg-teal-50/70 p-3.5 rounded-2xl border border-teal-100/80 flex items-center space-x-3">
                            <div className="w-10 h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center font-bold">
                                <FiDollarSign className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-[11px] font-bold text-gray-500">দৈনিক ভাড়া (শিফট)</p>
                                <p className="text-xs font-black text-[#0F766E]">{mistri.rentPerDay ? `৳${mistri.rentPerDay}` : 'আলোচনা সাপেক্ষে'}</p>
                            </div>
                        </div>

                        <div className="bg-blue-50/70 p-3.5 rounded-2xl border border-blue-100/80 flex items-center space-x-3 col-span-2 sm:col-span-1">
                            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold">
                                <FiHome className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-[11px] font-bold text-gray-500">ভেন্যু স্ট্যাটাস</p>
                                <p className="text-xs font-black text-blue-900">{mistri.isAvailable !== false ? 'বুকিং এর জন্য প্রস্তুত' : 'বুকিং বন্ধ'}</p>
                            </div>
                        </div>
                    </div>

                    {/* Description */}
                    {mistri.description && (
                        <div className="space-y-2">
                            <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider">সেন্টার বর্ণনা:</h3>
                            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium bg-gray-50 p-4 rounded-2xl border border-gray-100">
                                {mistri.description}
                            </p>
                        </div>
                    )}

                    {/* Amenities Checklist */}
                    {mistri.amenities && mistri.amenities.length > 0 && (
                        <div className="space-y-3">
                            <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider">উপলব্ধ সুবিধাসমূহ:</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                {mistri.amenities.map((item, idx) => (
                                    <div key={idx} className="flex items-center space-x-2.5 bg-emerald-50/50 border border-emerald-100 p-2.5 rounded-xl">
                                        <FiCheckCircle className="text-emerald-600 w-4 h-4 flex-shrink-0" />
                                        <span className="text-xs font-bold text-gray-800">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Gallery Preview */}
                    {mistri.galleryImages && mistri.galleryImages.length > 0 && (
                        <div className="space-y-3">
                            <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider">গ্যালারি ও ভেন্যু ছবি:</h3>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                {mistri.galleryImages.map((img, index) => (
                                    <img 
                                        key={index}
                                        src={img} 
                                        alt={`Hall view ${index + 1}`} 
                                        className="w-full h-24 rounded-2xl object-cover border border-gray-200 shadow-2xs hover:scale-105 transition-transform"
                                    />
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Contact Bar */}
                    <div className="p-4 bg-emerald-50/80 rounded-2xl border border-emerald-200/80 flex flex-col sm:flex-row items-center justify-between gap-3">
                        <div>
                            <p className="text-xs font-bold text-gray-500">বুকিং ও অনুসন্ধানের জন্য:</p>
                            <p className="text-base font-black text-emerald-950">{mistri.phone}</p>
                            {mistri.alternatePhone && (
                                <p className="text-xs font-semibold text-gray-600">বিকল্প: {mistri.alternatePhone}</p>
                            )}
                        </div>
                        <a
                            href={`tel:${mistri.phone}`}
                            className="w-full sm:w-auto px-6 py-3 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs rounded-xl shadow-md flex items-center justify-center space-x-2 transition-all"
                        >
                            <FiPhone className="w-4 h-4" />
                            <span>সরাসরি বুকিং কল করুন</span>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
