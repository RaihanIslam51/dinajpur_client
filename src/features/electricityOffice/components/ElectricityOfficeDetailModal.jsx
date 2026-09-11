'use client';

import React from 'react';
import { 
    FiX, FiPhone, FiMail, FiGlobe, FiMapPin, FiClock, 
    FiZap, FiCheckCircle, FiAlertTriangle, FiNavigation, FiPhoneCall 
} from 'react-icons/fi';

export const ElectricityOfficeDetailModal = ({ isOpen, onClose, item }) => {
    if (!isOpen || !item) return null;

    const googleMapUrl = item.location?.latitude && item.location?.longitude
        ? `https://maps.google.com/maps?q=${item.location.latitude},${item.location.longitude}&z=15&output=embed`
        : null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
            <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden border border-slate-200">
                {/* Header Banner */}
                <div className="bg-[#0E7C7B] text-white p-6 relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-2xl bg-amber-400/20 backdrop-blur-md p-3 flex items-center justify-center flex-shrink-0 text-3xl border border-amber-300/40">
                            <FiZap className="text-amber-300 text-3xl" />
                        </div>
                        <div>
                            <div className="flex items-center gap-2 flex-wrap">
                                <h2 className="text-2xl font-bold text-white">{item.name || item.title}</h2>
                                <span className="bg-white/20 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full">
                                    {item.officeType}
                                </span>
                            </div>
                            <p className="text-emerald-100 text-sm mt-1 flex items-center gap-1.5">
                                <FiMapPin className="text-emerald-200" /> {item.address}
                            </p>
                        </div>
                    </div>

                    <button 
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 text-white/80 hover:text-white hover:bg-white/20 rounded-full transition-colors"
                    >
                        <FiX className="text-xl" />
                    </button>
                </div>

                {/* Body Content */}
                <div className="p-6 overflow-y-auto space-y-6 flex-1 bg-slate-50/50">
                    {/* Emergency & Hotline Action Buttons */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {item.emergencyNumber ? (
                            <a 
                                href={`tel:${item.emergencyNumber}`} 
                                className="bg-amber-500 hover:bg-amber-600 text-slate-900 p-4 rounded-2xl flex items-center justify-center gap-2.5 font-bold shadow-md transition-colors text-sm"
                            >
                                <FiAlertTriangle className="text-xl text-slate-900" /> জরুরি বিদ্যুৎ সেবা ({item.emergencyNumber})
                            </a>
                        ) : null}

                        {item.complaintNumber ? (
                            <a 
                                href={`tel:${item.complaintNumber}`} 
                                className="bg-red-600 hover:bg-red-700 text-white p-4 rounded-2xl flex items-center justify-center gap-2.5 font-bold shadow-md transition-colors text-sm"
                            >
                                <FiPhoneCall className="text-xl" /> অভিযোগ কেন্দ্র ({item.complaintNumber})
                            </a>
                        ) : null}

                        {item.phone ? (
                            <a 
                                href={`tel:${item.phone}`} 
                                className="bg-[#0E7C7B] hover:bg-[#0b6362] text-white p-4 rounded-2xl flex items-center justify-center gap-2.5 font-bold shadow-md transition-colors text-sm"
                            >
                                <FiPhone className="text-xl" /> অফিস ফোন ({item.phone})
                            </a>
                        ) : null}
                    </div>

                    {/* Quick Overview Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-3">
                            <div className="p-3 bg-emerald-50 rounded-xl text-[#0E7C7B]">
                                <FiClock className="text-xl" />
                            </div>
                            <div>
                                <span className="text-xs text-slate-400 font-bold uppercase block">অফিস সময়</span>
                                <span className="text-sm font-bold text-slate-800">{item.officeHours}</span>
                            </div>
                        </div>

                        {item.website && (
                            <a 
                                href={item.website} 
                                target="_blank" 
                                rel="noreferrer" 
                                className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-3 hover:border-[#0E7C7B] transition-colors"
                            >
                                <div className="p-3 bg-blue-50 rounded-xl text-blue-600">
                                    <FiGlobe className="text-xl" />
                                </div>
                                <div>
                                    <span className="text-xs text-slate-400 font-bold uppercase block">অফিসিয়াল ওয়েবসাইট</span>
                                    <span className="text-sm font-bold text-slate-800 truncate block max-w-[200px]">{item.website}</span>
                                </div>
                            </a>
                        )}
                    </div>

                    {/* Offered Services */}
                    {Array.isArray(item.services) && item.services.length > 0 && (
                        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">প্রদত্ত সেবাসমূহ (Offered Services)</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {item.services.map((service, idx) => (
                                    <div key={idx} className="flex items-center gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-xs font-semibold text-slate-700">
                                        <FiCheckCircle className="text-emerald-600 text-sm flex-shrink-0" />
                                        <span>{service}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Service Coverage Areas */}
                    {Array.isArray(item.serviceAreas) && item.serviceAreas.length > 0 && (
                        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">সেবা প্রদানকৃত এলাকা (Coverage Areas)</h3>
                            <div className="flex flex-wrap gap-2">
                                {item.serviceAreas.map((area, idx) => (
                                    <span key={idx} className="bg-slate-100 text-slate-700 border border-slate-200 px-3 py-1 rounded-xl text-xs font-semibold">
                                        {area}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Description */}
                    {item.description && (
                        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">অফিস বিবরণ</h3>
                            <p className="text-slate-600 text-sm leading-relaxed">{item.description}</p>
                        </div>
                    )}

                    {/* Google Maps Location */}
                    {googleMapUrl && (
                        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                                <FiNavigation className="text-[#0E7C7B]" /> ম্যাপ লোকেশন (Google Maps)
                            </h3>
                            <div className="w-full h-56 rounded-xl overflow-hidden border border-slate-200">
                                <iframe
                                    title={`Location map for ${item.name}`}
                                    src={googleMapUrl}
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    loading="lazy"
                                />
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ElectricityOfficeDetailModal;
