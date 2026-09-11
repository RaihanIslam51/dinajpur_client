'use client';
import React from 'react';
import { 
    FiX, FiPhone, FiMapPin, FiCheckCircle, 
    FiDollarSign, FiBriefcase, FiAward, FiShield, FiSmile
} from 'react-icons/fi';

export default function DecoratorDetailModal({ isOpen, onClose, mistri }) {
    if (!isOpen || !mistri) return null;

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
            <div 
                className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden border border-gray-100 flex flex-col max-h-[90vh] transition-all transform scale-100"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Modal Header Banner */}
                <div className="relative bg-gradient-to-r from-amber-950 via-orange-950 to-amber-900 text-white p-6 sm:p-8">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full backdrop-blur-md transition-colors"
                        aria-label="Close modal"
                    >
                        <FiX className="w-5 h-5" />
                    </button>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-5">
                        <img 
                            src={mistri.photo || 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80'} 
                            alt={mistri.name} 
                            className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-2 border-white/30 shadow-md flex-shrink-0"
                        />
                        <div className="space-y-1.5 min-w-0">
                            <span className="inline-block px-3 py-1 rounded-full bg-amber-500/20 backdrop-blur-md text-amber-200 text-xs font-black border border-amber-400/30">
                                {mistri.decoratorType || 'ডেকোরেটর সেবা'}
                            </span>
                            <h2 className="text-xl sm:text-2xl font-black text-white leading-tight">
                                {mistri.name}
                            </h2>
                            <p className="text-xs sm:text-sm text-amber-100/90 font-medium flex items-center space-x-1.5">
                                <FiMapPin className="text-orange-300 w-4 h-4 flex-shrink-0" />
                                <span>{mistri.address}, {mistri.upazila}, {mistri.district}</span>
                            </p>
                        </div>
                    </div>
                </div>

                {/* Modal Body Scrollable */}
                <div className="p-6 sm:p-8 space-y-6 overflow-y-auto flex-1 text-gray-800">
                    
                    {/* Key Info Badges */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        <div className="bg-amber-50/70 p-3.5 rounded-2xl border border-amber-100/80 flex items-center space-x-3">
                            <div className="w-10 h-10 rounded-xl bg-amber-600 text-white flex items-center justify-center font-bold">
                                <FiBriefcase className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-[11px] font-bold text-gray-500">অভিজ্ঞতা</p>
                                <p className="text-xs font-black text-gray-900">{mistri.experienceYears} বছর</p>
                            </div>
                        </div>

                        <div className="bg-orange-50/70 p-3.5 rounded-2xl border border-orange-100/80 flex items-center space-x-3">
                            <div className="w-10 h-10 rounded-xl bg-orange-600 text-white flex items-center justify-center font-bold">
                                <FiDollarSign className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-[11px] font-bold text-gray-500">সার্ভিস চার্জ (শুরু)</p>
                                <p className="text-xs font-black text-amber-900">{mistri.dailyWage ? `৳${mistri.dailyWage}` : 'আলোচনা সাপেক্ষে'}</p>
                            </div>
                        </div>

                        <div className="bg-yellow-50/70 p-3.5 rounded-2xl border border-yellow-100/80 flex items-center space-x-3 col-span-2 sm:col-span-1">
                            <div className="w-10 h-10 rounded-xl bg-yellow-600 text-white flex items-center justify-center font-bold">
                                <FiShield className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-[11px] font-bold text-gray-500">স্ট্যাটাস</p>
                                <p className="text-xs font-black text-yellow-900">{mistri.isAvailable !== false ? 'বুকিং চালু আছে' : 'বুকিং বন্ধ'}</p>
                            </div>
                        </div>
                    </div>

                    {/* Description */}
                    {mistri.description && (
                        <div className="space-y-2">
                            <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider">ডেকোরেশন পরিচিতি:</h3>
                            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium bg-gray-50 p-4 rounded-2xl border border-gray-100">
                                {mistri.description}
                            </p>
                        </div>
                    )}

                    {/* Specialties */}
                    {mistri.specialties && mistri.specialties.length > 0 && (
                        <div className="space-y-3">
                            <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider">বিশেষ সেবা ও ডেকোরেশন আইটেমস:</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                {mistri.specialties.map((item, idx) => (
                                    <div key={idx} className="flex items-center space-x-2.5 bg-amber-50/50 border border-amber-100 p-2.5 rounded-xl">
                                        <FiCheckCircle className="text-amber-600 w-4 h-4 flex-shrink-0" />
                                        <span className="text-xs font-bold text-gray-800">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Work Sample Images */}
                    {mistri.workSampleImages && mistri.workSampleImages.length > 0 && (
                        <div className="space-y-3">
                            <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider">ডেকোরেশন কাজের ছবি:</h3>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                {mistri.workSampleImages.map((img, index) => (
                                    <img 
                                        key={index}
                                        src={img} 
                                        alt={`Work sample ${index + 1}`} 
                                        className="w-full h-24 rounded-2xl object-cover border border-gray-200 shadow-2xs hover:scale-105 transition-transform"
                                    />
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Contact Bar */}
                    <div className="p-4 bg-amber-50/80 rounded-2xl border border-amber-200/80 flex flex-col sm:flex-row items-center justify-between gap-3">
                        <div>
                            <p className="text-xs font-bold text-gray-500">বুকিং বা আলোচনার জন্য:</p>
                            <p className="text-base font-black text-amber-950">{mistri.phone}</p>
                            {mistri.alternatePhone && (
                                <p className="text-xs font-semibold text-gray-600">বিকল্প: {mistri.alternatePhone}</p>
                            )}
                        </div>
                        <a
                            href={`tel:${mistri.phone}`}
                            className="w-full sm:w-auto px-6 py-3 bg-amber-800 hover:bg-amber-900 text-white font-extrabold text-xs rounded-xl shadow-md flex items-center justify-center space-x-2 transition-all"
                        >
                            <FiPhone className="w-4 h-4" />
                            <span>সরাসরি কল করুন</span>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
