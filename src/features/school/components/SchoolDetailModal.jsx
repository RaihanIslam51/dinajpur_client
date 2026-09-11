'use client';
import React from 'react';
import { 
    FiX, FiPhone, FiMapPin, FiGlobe, FiMail, 
    FiCalendar, FiUser, FiExternalLink, FiNavigation
} from 'react-icons/fi';

export default function SchoolDetailModal({ isOpen, onClose, school }) {
    if (!isOpen || !school) return null;

    const mapUrl = school.latitude && school.longitude 
        ? `https://www.google.com/maps/search/?api=1&query=${school.latitude},${school.longitude}`
        : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(school.name + ' ' + school.address)}`;

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6">
            <div 
                className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-indigo-100 transform transition-all"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Hero Cover Header */}
                <div className="relative h-44 sm:h-52 bg-slate-900">
                    <img 
                        src={school.cover_image || 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80'} 
                        alt={school.name}
                        className="w-full h-full object-cover opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                    
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 bg-slate-900/60 hover:bg-slate-900/90 text-white p-2 rounded-full backdrop-blur-md transition-colors z-10"
                    >
                        <FiX className="w-5 h-5" />
                    </button>

                    {/* Logo & Title Overlay */}
                    <div className="absolute bottom-4 left-6 right-6 flex items-end space-x-4">
                        <img 
                            src={school.logo || 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=300&q=80'} 
                            alt={school.name}
                            className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-3 border-white shadow-xl bg-white flex-shrink-0"
                        />
                        <div className="min-w-0 flex-1 text-white space-y-1">
                            <div className="flex items-center space-x-2">
                                <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/80 text-white text-[10px] font-black tracking-wider uppercase backdrop-blur-md">
                                    {school.subcategory || 'স্কুল'}
                                </span>
                                {school.established_year && (
                                    <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-white text-[10px] font-bold backdrop-blur-md flex items-center space-x-1">
                                        <FiCalendar className="w-3 h-3" />
                                        <span>স্থাপিত: {school.established_year}</span>
                                    </span>
                                )}
                            </div>
                            <h2 className="text-base sm:text-xl font-black text-white truncate drop-shadow-md">
                                {school.name}
                            </h2>
                        </div>
                    </div>
                </div>

                {/* Modal Body */}
                <div className="p-6 space-y-5 max-h-[60vh] overflow-y-auto text-xs">
                    
                    {/* Headmaster / Principal Info */}
                    {school.head_name && (
                        <div className="bg-indigo-50/60 p-4 rounded-2xl border border-indigo-100 flex items-start space-x-3">
                            <div className="p-2.5 bg-indigo-600 text-white rounded-xl shadow-xs">
                                <FiUser className="w-5 h-5" />
                            </div>
                            <div>
                                <span className="text-[11px] font-bold text-indigo-900 uppercase tracking-wider">
                                    {school.head_title || 'প্রধান শিক্ষক'}:
                                </span>
                                <h4 className="text-sm font-black text-gray-900 mt-0.5">
                                    {school.head_name}
                                </h4>
                            </div>
                        </div>
                    )}

                    {/* Address & Map Action */}
                    <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 space-y-2">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2 text-indigo-900 font-bold">
                                <FiMapPin className="w-4 h-4 text-indigo-700" />
                                <span>প্রতিষ্ঠানের ঠিকানা:</span>
                            </div>
                            
                            <a
                                href={mapUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center space-x-1.5 text-xs font-bold text-indigo-700 hover:text-indigo-900 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-xl border border-indigo-200 transition-colors"
                            >
                                <FiNavigation className="w-3.5 h-3.5" />
                                <span>ম্যাপে অবস্থান দেখুন</span>
                            </a>
                        </div>
                        <p className="text-gray-800 font-bold leading-relaxed pl-6">
                            {school.address} ({school.upazila || 'দিনাজপুর সদর'})
                        </p>
                    </div>

                    {/* Contact & Digital Links */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="bg-gray-50 p-3.5 rounded-2xl border border-gray-100 space-y-1">
                            <div className="flex items-center space-x-2 text-gray-500 font-bold">
                                <FiPhone className="w-4 h-4 text-indigo-700" />
                                <span>যোগাযোগ নম্বর:</span>
                            </div>
                            <p className="text-gray-900 font-black pl-6 text-sm">
                                {school.contact_number}
                            </p>
                        </div>

                        {school.email && (
                            <div className="bg-gray-50 p-3.5 rounded-2xl border border-gray-100 space-y-1">
                                <div className="flex items-center space-x-2 text-gray-500 font-bold">
                                    <FiMail className="w-4 h-4 text-indigo-700" />
                                    <span>ইমেইল:</span>
                                </div>
                                <p className="text-indigo-900 font-bold pl-6 truncate">
                                    {school.email}
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Website Button Link */}
                    {school.website && (
                        <div className="bg-gray-50 p-3.5 rounded-2xl border border-gray-100 flex items-center justify-between">
                            <div className="flex items-center space-x-2 text-gray-700 font-bold">
                                <FiGlobe className="w-4 h-4 text-indigo-700" />
                                <span>অফিসিয়াল ওয়েবসাইট:</span>
                            </div>
                            <a
                                href={school.website.startsWith('http') ? school.website : `https://${school.website}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center space-x-1.5 text-xs font-extrabold text-white bg-slate-950 hover:bg-indigo-950 px-3.5 py-1.5 rounded-xl transition-all shadow-xs"
                            >
                                <span>ওয়েবসাইট ভিজিট করুন</span>
                                <FiExternalLink className="w-3.5 h-3.5" />
                            </a>
                        </div>
                    )}

                    {/* Description */}
                    {school.description && (
                        <div className="space-y-1">
                            <h4 className="font-extrabold text-gray-900 uppercase tracking-wider text-[11px]">বিস্তারিত বিবরণ:</h4>
                            <p className="text-gray-600 font-medium leading-relaxed bg-gray-50 p-3.5 rounded-2xl border border-gray-100">
                                {school.description}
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
                        href={`tel:${school.contact_number}`}
                        className="px-6 py-2.5 rounded-xl bg-slate-950 hover:bg-indigo-950 text-white font-extrabold flex items-center space-x-2 shadow-md transition-colors"
                    >
                        <FiPhone className="w-4 h-4" />
                        <span>সরাসরি কল করুন ({school.contact_number})</span>
                    </a>
                </div>
            </div>
        </div>
    );
}
