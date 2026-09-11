'use client';

import React, { useState } from 'react';
import { 
    FiX, FiPhone, FiMapPin, FiHome, FiCheckCircle, FiShield, 
    FiDollarSign, FiMaximize2, FiCompass, FiNavigation, FiFileText, FiUser 
} from 'react-icons/fi';

export const PropertyDetailModal = ({ isOpen, onClose, item }) => {
    const [selectedImageIndex, setSelectedImageIndex] = useState(0);

    if (!isOpen || !item) return null;

    const images = Array.isArray(item.images) && item.images.length > 0
        ? item.images
        : ['https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80'];

    const googleMapUrl = item.location?.latitude && item.location?.longitude
        ? `https://maps.google.com/maps?q=${item.location.latitude},${item.location.longitude}&z=15&output=embed`
        : null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
            <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden border border-slate-200">
                {/* Header Banner with Price */}
                <div className="bg-[#0E7C7B] text-white p-6 relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-2 flex-wrap mb-1">
                            <span className="bg-white/20 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full">
                                {item.propertyType}
                            </span>
                            <span className="bg-emerald-400 text-slate-900 text-xs font-extrabold px-3 py-1 rounded-full">
                                {item.listingType}
                            </span>
                            {item.isVerified && (
                                <span className="bg-white/20 backdrop-blur-md text-white text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1">
                                    <FiShield className="text-emerald-300" /> ভেরিফাইড
                                </span>
                            )}
                        </div>
                        <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug">{item.title}</h2>
                        <p className="text-emerald-100 text-sm mt-1 flex items-center gap-1.5">
                            <FiMapPin className="text-emerald-200" /> {item.address}
                        </p>
                    </div>

                    <div className="text-left sm:text-right flex-shrink-0">
                        <div className="text-2xl sm:text-3xl font-extrabold text-white">{item.price}</div>
                        {item.pricePerUnit && (
                            <div className="text-emerald-100 text-xs font-semibold mt-0.5">{item.pricePerUnit}</div>
                        )}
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
                    {/* Main Image & Thumbnails Gallery */}
                    <div className="space-y-2">
                        <div className="w-full h-64 sm:h-80 rounded-2xl overflow-hidden bg-slate-900 relative shadow-md">
                            <img 
                                src={images[selectedImageIndex]} 
                                alt={item.title} 
                                className="w-full h-full object-cover"
                            />
                        </div>
                        {images.length > 1 && (
                            <div className="flex gap-2 overflow-x-auto pb-1">
                                {images.map((img, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setSelectedImageIndex(idx)}
                                        className={`w-20 h-16 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all ${
                                            selectedImageIndex === idx ? 'border-[#0E7C7B] scale-105' : 'border-transparent opacity-70'
                                        }`}
                                    >
                                        <img src={img} alt={`Thumb ${idx}`} className="w-full h-full object-cover" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Quick Specs Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        <div className="bg-white p-3.5 rounded-2xl border border-slate-200 text-center">
                            <FiMaximize2 className="text-[#0E7C7B] text-xl mx-auto mb-1" />
                            <span className="text-[11px] text-slate-400 font-bold uppercase block">আয়তন / সাইজ</span>
                            <span className="text-sm font-bold text-slate-800">{item.size}</span>
                        </div>

                        <div className="bg-white p-3.5 rounded-2xl border border-slate-200 text-center">
                            <FiHome className="text-[#0E7C7B] text-xl mx-auto mb-1" />
                            <span className="text-[11px] text-slate-400 font-bold uppercase block">বেড / বাথ</span>
                            <span className="text-sm font-bold text-slate-800">{item.bedrooms || 0} বেড • {item.bathrooms || 0} বাথ</span>
                        </div>

                        <div className="bg-white p-3.5 rounded-2xl border border-slate-200 text-center">
                            <FiCompass className="text-[#0E7C7B] text-xl mx-auto mb-1" />
                            <span className="text-[11px] text-slate-400 font-bold uppercase block">দিক / ফেসিং</span>
                            <span className="text-sm font-bold text-slate-800">{item.facing || 'N/A'}</span>
                        </div>

                        <div className="bg-white p-3.5 rounded-2xl border border-slate-200 text-center">
                            <FiFileText className="text-[#0E7C7B] text-xl mx-auto mb-1" />
                            <span className="text-[11px] text-slate-400 font-bold uppercase block">জমির শ্রেণি / ফ্লোর</span>
                            <span className="text-sm font-bold text-slate-800">{item.floor || item.landType || 'N/A'}</span>
                        </div>
                    </div>

                    {/* Additional Property Meta */}
                    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                        <div>
                            <span className="text-slate-400 font-bold block mb-0.5">সামনের রাস্তা</span>
                            <span className="font-semibold text-slate-800 text-sm">{item.roadWidth || 'সাধারণ রাস্তা'}</span>
                        </div>
                        <div>
                            <span className="text-slate-400 font-bold block mb-0.5">গ্যারেজ পার্কিং</span>
                            <span className="font-semibold text-slate-800 text-sm">{item.parking ? 'উপলব্ধ (Available)' : 'নেই'}</span>
                        </div>
                        <div>
                            <span className="text-slate-400 font-bold block mb-0.5">কাগজপত্র ও খতিয়ান</span>
                            <span className={`font-bold text-sm ${item.documentsAvailable ? 'text-emerald-600' : 'text-slate-600'}`}>
                                {item.documentsAvailable ? '✓ সম্পূর্ণ প্রস্তুত ও নিষ্কণ্টক' : 'যাচাই সাপেক্ষ'}
                            </span>
                        </div>
                    </div>

                    {/* Owner & Agent Contacts Bar */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {item.ownerPhone ? (
                            <a 
                                href={`tel:${item.ownerPhone}`} 
                                className="bg-emerald-600 hover:bg-emerald-700 text-white p-4 rounded-2xl flex items-center justify-between font-bold shadow-md transition-colors text-sm"
                            >
                                <div className="flex items-center gap-3">
                                    <FiUser className="text-xl" />
                                    <div>
                                        <div className="text-xs text-emerald-100 font-normal">মালিকের সাথে কথা বলুন</div>
                                        <div>{item.ownerName || 'মালিক'}</div>
                                    </div>
                                </div>
                                <span className="bg-white/20 px-3 py-1.5 rounded-xl text-xs flex items-center gap-1.5">
                                    <FiPhone /> {item.ownerPhone}
                                </span>
                            </a>
                        ) : null}

                        {item.agentPhone ? (
                            <a 
                                href={`tel:${item.agentPhone}`} 
                                className="bg-slate-900 hover:bg-black text-white p-4 rounded-2xl flex items-center justify-between font-bold shadow-md transition-colors text-sm"
                            >
                                <div className="flex items-center gap-3">
                                    <FiUser className="text-xl" />
                                    <div>
                                        <div className="text-xs text-slate-300 font-normal">এজেন্ট / প্রতিনিধি</div>
                                        <div>{item.agentName || 'প্রপার্টি এজেন্ট'}</div>
                                    </div>
                                </div>
                                <span className="bg-white/20 px-3 py-1.5 rounded-xl text-xs flex items-center gap-1.5">
                                    <FiPhone /> {item.agentPhone}
                                </span>
                            </a>
                        ) : null}
                    </div>

                    {/* Utilities Checklist */}
                    {Array.isArray(item.utilities) && item.utilities.length > 0 && (
                        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">ইউটিলিটি ও সুবিধা (Utilities & Amenities)</h3>
                            <div className="flex flex-wrap gap-2">
                                {item.utilities.map((utility, idx) => (
                                    <span key={idx} className="bg-emerald-50 text-[#0E7C7B] border border-emerald-200 px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5">
                                        <FiCheckCircle className="text-emerald-600" /> {utility}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Description */}
                    {item.description && (
                        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">বিস্তারিত বিবরণ</h3>
                            <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">{item.description}</p>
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
                                    title={`Location map for ${item.title}`}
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

export default PropertyDetailModal;
