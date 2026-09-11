'use client';

import React from 'react';
import { 
    FiX, FiAlertCircle, FiPhone, FiMapPin, FiClock, 
    FiCheckCircle, FiExternalLink, FiStar, FiZap
} from 'react-icons/fi';

export const FireServiceDetailModal = ({ isOpen, onClose, item }) => {
    if (!isOpen || !item) return null;

    const serviceAreasList = Array.isArray(item.serviceAreas) 
        ? item.serviceAreas 
        : (typeof item.serviceAreas === 'string' ? item.serviceAreas.split(',') : []);

    const name = item.name || item.stationName || 'দিনাজপুর জরুরি সেবা';
    const hotline = item.hotline || item.emergencyNumber || '৯৯৯';

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden border border-gray-200">
                {/* Header Cover Banner */}
                <div className="relative bg-[#0E7C7B] text-white p-6 shrink-0">
                    <button 
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all"
                        type="button"
                    >
                        <FiX className="text-xl" />
                    </button>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                        <div className="w-16 h-16 rounded-2xl bg-white/15 border border-white/30 flex items-center justify-center text-3xl shrink-0">
                            <FiAlertCircle />
                        </div>
                        <div className="space-y-1 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                                <h2 className="text-2xl font-extrabold text-white">{name}</h2>
                                {item.isFeatured && (
                                    <span className="bg-white text-[#0E7C7B] text-xs font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                                        <FiStar className="fill-current text-[#0E7C7B]" /> জরুরী হটলাইন
                                    </span>
                                )}
                            </div>
                            <p className="text-teal-100 font-semibold text-sm">{item.serviceType || 'জরুরি সেবা'}</p>
                            
                            <div className="flex flex-wrap items-center gap-3 text-xs text-white/90 pt-1">
                                {item.available24Hours !== false && (
                                    <span className="flex items-center gap-1 bg-white/15 px-2.5 py-1 rounded-md font-semibold">
                                        <FiClock /> ২৪ ঘণ্টা খোলা
                                    </span>
                                )}
                                <span className="flex items-center gap-1 bg-white/15 px-2.5 py-1 rounded-md">
                                    <FiZap /> রেসপন্স টাইম: {item.responseTime || '৫-১০ মিনিট'}
                                </span>
                                <span className="flex items-center gap-1 bg-white/15 px-2.5 py-1 rounded-md">
                                    <FiMapPin /> {item.area || 'দিনাজপুর'}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Content Body */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {/* Big Call Button Banner */}
                    <div className="bg-gray-50 border border-gray-200 text-[#111111] p-5 rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-4">
                        <div>
                            <span className="text-xs uppercase tracking-wider text-gray-500 font-bold block">জরুরি যোগাযোগের হটলাইন</span>
                            <span className="text-3xl font-black text-[#111111] tracking-wide block">{hotline}</span>
                        </div>
                        <a 
                            href={`tel:${hotline}`}
                            className="bg-[#0E7C7B] hover:bg-teal-700 text-white font-bold px-8 py-3.5 rounded-xl shadow-sm transition-all text-base flex items-center gap-2 shrink-0"
                        >
                            <FiPhone className="text-xl" /> এখনই কল করুন
                        </a>
                    </div>

                    {/* Contact Numbers Specs */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-4 bg-gray-50 rounded-xl border border-gray-200">
                        <div>
                            <span className="text-xs text-gray-500 block">হটলাইন নম্বর</span>
                            <span className="text-base font-bold text-[#0E7C7B] block mt-0.5">{hotline}</span>
                        </div>
                        <div>
                            <span className="text-xs text-gray-500 block">অফিস ফোন</span>
                            <span className="text-sm font-semibold text-[#111111] block mt-0.5">
                                {item.phone || item.officeNumber || 'প্রযোজ্য নয়'}
                            </span>
                        </div>
                        <div>
                            <span className="text-xs text-gray-500 block">বিকল্প ফোন নম্বর</span>
                            <span className="text-sm font-semibold text-[#111111] block mt-0.5">
                                {item.alternativePhone || 'প্রযোজ্য নয়'}
                            </span>
                        </div>
                    </div>

                    {/* Address & Area */}
                    <div className="p-4 border border-gray-200 rounded-xl bg-white space-y-2">
                        <h3 className="text-sm font-bold text-[#111111] flex items-center gap-2">
                            <FiMapPin className="text-[#0E7C7B]" /> ঠিকানা ও এলাকা
                        </h3>
                        <p className="text-sm text-gray-600">
                            {item.address ? `${item.address}, ${item.area || ''}` : (item.area || 'দিনাজপুর সদর')}
                        </p>
                    </div>

                    {/* Description */}
                    {item.description && (
                        <div className="space-y-2">
                            <h3 className="text-base font-bold text-[#111111] border-b border-gray-200 pb-1">
                                সেবার বিবরণ (Description)
                            </h3>
                            <p className="text-sm text-gray-600 whitespace-pre-line leading-relaxed">
                                {item.description}
                            </p>
                        </div>
                    )}

                    {/* Service Areas */}
                    {serviceAreasList.length > 0 && (
                        <div className="space-y-2">
                            <h3 className="text-base font-bold text-[#111111] border-b border-gray-200 pb-1">
                                কভারেজপ্রাপ্ত এলাকা (Service Areas)
                            </h3>
                            <div className="flex flex-wrap gap-2 pt-1">
                                {serviceAreasList.map((sa, idx) => (
                                    <span key={idx} className="bg-[#0E7C7B]/10 text-[#0E7C7B] border border-[#0E7C7B]/20 text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1">
                                        <FiCheckCircle className="text-xs" /> {sa.trim()}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Map Link */}
                    {item.location && (
                        <div className="pt-2">
                            <a 
                                href={item.location} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="w-full bg-[#111111] hover:bg-black text-white font-semibold py-3 rounded-xl transition-all text-sm flex items-center justify-center gap-2"
                            >
                                <FiExternalLink /> গুগল ম্যাপসে অবস্থান দেখুন
                            </a>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default FireServiceDetailModal;
