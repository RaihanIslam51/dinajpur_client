'use client';

import React from 'react';
import { 
    FiX, FiPhone, FiMail, FiGlobe, FiMapPin, FiClock, 
    FiTruck, FiCheckCircle, FiXCircle, FiDollarSign, FiShield, FiExternalLink, FiNavigation 
} from 'react-icons/fi';

export const CourierServiceDetailModal = ({ isOpen, onClose, item }) => {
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
                        <div className="w-16 h-16 rounded-2xl bg-white p-2 shadow-lg flex items-center justify-center flex-shrink-0 overflow-hidden">
                            {item.logo ? (
                                <img src={item.logo} alt={item.companyName} className="w-full h-full object-contain rounded-xl" />
                            ) : (
                                <FiTruck className="text-3xl text-[#0E7C7B]" />
                            )}
                        </div>
                        <div>
                            <div className="flex items-center gap-2 flex-wrap">
                                <h2 className="text-2xl font-bold text-white">{item.companyName}</h2>
                                {item.isVerified && (
                                    <span className="bg-white/20 backdrop-blur-md text-white text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1">
                                        <FiShield className="text-emerald-300" /> ভেরিফাইড
                                    </span>
                                )}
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
                    {/* Action Bar & Quick Contact */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <a 
                            href={`tel:${item.phone}`} 
                            className="bg-emerald-600 hover:bg-emerald-700 text-white p-3.5 rounded-2xl flex items-center justify-center gap-2.5 font-bold shadow-md transition-colors text-sm"
                        >
                            <FiPhone className="text-lg" /> কল করুন ({item.phone})
                        </a>

                        {item.trackingUrl ? (
                            <a 
                                href={item.trackingUrl} 
                                target="_blank" 
                                rel="noreferrer" 
                                className="bg-[#0E7C7B] hover:bg-[#0b6362] text-white p-3.5 rounded-2xl flex items-center justify-center gap-2.5 font-bold shadow-md transition-colors text-sm"
                            >
                                <FiExternalLink className="text-lg" /> পার্সেল ট্র্যাক করুন
                            </a>
                        ) : (
                            <div className="bg-slate-200 text-slate-600 p-3.5 rounded-2xl flex items-center justify-center gap-2 font-semibold text-sm">
                                <FiClock className="text-lg" /> সময়: {item.estimatedDeliveryTime}
                            </div>
                        )}

                        {item.website ? (
                            <a 
                                href={item.website} 
                                target="_blank" 
                                rel="noreferrer" 
                                className="bg-slate-900 hover:bg-black text-white p-3.5 rounded-2xl flex items-center justify-center gap-2.5 font-bold shadow-md transition-colors text-sm"
                            >
                                <FiGlobe className="text-lg" /> ওয়েবসাইট দেখুন
                            </a>
                        ) : (
                            <div className="bg-slate-200 text-slate-600 p-3.5 rounded-2xl flex items-center justify-center gap-2 font-semibold text-sm">
                                <FiClock className="text-lg" /> অফিস: {item.officeHours}
                            </div>
                        )}
                    </div>

                    {/* Features Badges */}
                    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">সুবিধাসমূহ (Key Features)</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <div className={`p-3 rounded-xl border flex items-center gap-3 ${item.cashOnDelivery ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-slate-50 border-slate-200 text-slate-400'}`}>
                                {item.cashOnDelivery ? <FiCheckCircle className="text-emerald-600 text-xl" /> : <FiXCircle className="text-slate-400 text-xl" />}
                                <div>
                                    <div className="text-xs font-semibold">ক্যাশ অন ডেলিভারি (COD)</div>
                                    <div className="text-[11px] opacity-75">{item.cashOnDelivery ? 'উপলব্ধ' : 'অনুপলব্ধ'}</div>
                                </div>
                            </div>

                            <div className={`p-3 rounded-xl border flex items-center gap-3 ${item.trackingAvailable ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-slate-50 border-slate-200 text-slate-400'}`}>
                                {item.trackingAvailable ? <FiCheckCircle className="text-emerald-600 text-xl" /> : <FiXCircle className="text-slate-400 text-xl" />}
                                <div>
                                    <div className="text-xs font-semibold">অনলাইন ট্র্যাকিং</div>
                                    <div className="text-[11px] opacity-75">{item.trackingAvailable ? 'উপলব্ধ' : 'অনুপলব্ধ'}</div>
                                </div>
                            </div>

                            <div className={`p-3 rounded-xl border flex items-center gap-3 ${item.pickupService ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-slate-50 border-slate-200 text-slate-400'}`}>
                                {item.pickupService ? <FiCheckCircle className="text-emerald-600 text-xl" /> : <FiXCircle className="text-slate-400 text-xl" />}
                                <div>
                                    <div className="text-xs font-semibold">ডোরস্টেপ পিকআপ</div>
                                    <div className="text-[11px] opacity-75">{item.pickupService ? 'উপলব্ধ' : 'অনুপলব্ধ'}</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Delivery Charge Table */}
                    {Array.isArray(item.deliveryCharge) && item.deliveryCharge.length > 0 && (
                        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                                <FiDollarSign className="text-[#0E7C7B]" /> ডেলিভারি চার্জ তালিকা (Delivery Rate Card)
                            </h3>
                            <div className="divide-y divide-slate-100">
                                {item.deliveryCharge.map((charge, idx) => (
                                    <div key={idx} className="py-2.5 flex items-center justify-between text-sm">
                                        <span className="text-slate-700 font-medium">{charge.areaType}</span>
                                        <span className="font-bold text-[#0E7C7B] bg-emerald-50 px-3 py-1 rounded-full text-xs border border-emerald-200">
                                            {charge.charge}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Delivery Types & Service Areas Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Service Areas */}
                        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">সার্ভিস কভারেজ এলাকা</h3>
                            <div className="flex flex-wrap gap-2">
                                {Array.isArray(item.serviceAreas) && item.serviceAreas.map((area, idx) => (
                                    <span key={idx} className="bg-slate-100 text-slate-700 px-3 py-1 rounded-lg text-xs font-semibold">
                                        {area}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Delivery Types */}
                        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">প্রদত্ত সেবাসমূহ (Delivery Types)</h3>
                            <div className="flex flex-wrap gap-2">
                                {Array.isArray(item.deliveryTypes) && item.deliveryTypes.map((type, idx) => (
                                    <span key={idx} className="bg-emerald-50 text-[#0E7C7B] border border-emerald-200 px-3 py-1 rounded-lg text-xs font-semibold flex items-center gap-1">
                                        <FiTruck className="text-xs" /> {type}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Description */}
                    {item.description && (
                        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">কোম্পানি বিবরণ</h3>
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
                                    title={`Location map for ${item.companyName}`}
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

export default CourierServiceDetailModal;
