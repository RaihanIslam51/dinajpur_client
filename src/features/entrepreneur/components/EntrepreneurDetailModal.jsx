'use client';

import React from 'react';
import { 
    FiX, FiPhone, FiMail, FiGlobe, FiMapPin, FiCalendar, 
    FiUsers, FiAward, FiCheckCircle, FiShield, FiFacebook, FiNavigation, FiBriefcase 
} from 'react-icons/fi';

export const EntrepreneurDetailModal = ({ isOpen, onClose, item }) => {
    if (!isOpen || !item) return null;

    const facebookLink = typeof item.socialLinks === 'object' && item.socialLinks?.facebook
        ? item.socialLinks.facebook
        : (typeof item.socialLinks === 'string' ? item.socialLinks : null);

    const googleMapUrl = item.location?.latitude && item.location?.longitude
        ? `https://maps.google.com/maps?q=${item.location.latitude},${item.location.longitude}&z=15&output=embed`
        : null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
            <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden border border-slate-200">
                {/* Header Banner */}
                <div className="relative h-44 sm:h-52 bg-slate-900 overflow-hidden flex-shrink-0">
                    <img 
                        src={item.coverImage || 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80'} 
                        alt={item.businessName} 
                        className="w-full h-full object-cover opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>

                    <button 
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 text-white/80 hover:text-white hover:bg-black/40 rounded-full transition-colors z-10"
                    >
                        <FiX className="text-xl" />
                    </button>

                    {/* Profile Avatar Overlay */}
                    <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between gap-4">
                        <div className="flex items-end gap-4">
                            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl border-4 border-white shadow-xl overflow-hidden bg-white flex-shrink-0">
                                <img 
                                    src={item.profileImage || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80'} 
                                    alt={item.name} 
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="text-white pb-1">
                                <div className="flex items-center gap-2 flex-wrap">
                                    <h2 className="text-xl sm:text-2xl font-extrabold drop-shadow">{item.businessName}</h2>
                                    {item.isVerified && (
                                        <span className="bg-white/20 backdrop-blur-md text-emerald-300 text-xs font-semibold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                                            <FiShield /> ভেরিফাইড
                                        </span>
                                    )}
                                </div>
                                <p className="text-emerald-200 text-sm font-semibold mt-0.5">উদ্যোক্তা: {item.name}</p>
                            </div>
                        </div>

                        <span className="hidden sm:inline-block bg-[#0E7C7B] text-white text-xs font-bold px-3 py-1.5 rounded-xl shadow">
                            {item.businessCategory}
                        </span>
                    </div>
                </div>

                {/* Body Content */}
                <div className="p-6 overflow-y-auto space-y-6 flex-1 bg-slate-50/50">
                    {/* Action Bar */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <a 
                            href={`tel:${item.phone}`} 
                            className="bg-emerald-600 hover:bg-emerald-700 text-white p-3.5 rounded-2xl flex items-center justify-center gap-2.5 font-bold shadow-md transition-colors text-sm"
                        >
                            <FiPhone className="text-lg" /> কল করুন ({item.phone})
                        </a>

                        {facebookLink ? (
                            <a 
                                href={facebookLink} 
                                target="_blank" 
                                rel="noreferrer" 
                                className="bg-[#1877F2] hover:bg-blue-700 text-white p-3.5 rounded-2xl flex items-center justify-center gap-2.5 font-bold shadow-md transition-colors text-sm"
                            >
                                <FiFacebook className="text-lg" /> ফেসবুক পেজ
                            </a>
                        ) : null}

                        {item.website ? (
                            <a 
                                href={item.website} 
                                target="_blank" 
                                rel="noreferrer" 
                                className="bg-slate-900 hover:bg-black text-white p-3.5 rounded-2xl flex items-center justify-center gap-2.5 font-bold shadow-md transition-colors text-sm"
                            >
                                <FiGlobe className="text-lg" /> ওয়েবসাইট / শপ
                            </a>
                        ) : (
                            <div className="bg-slate-200 text-slate-600 p-3.5 rounded-2xl flex items-center justify-center gap-2 font-semibold text-sm">
                                <FiMapPin className="text-lg" /> {item.address || 'দিনাজপুর'}
                            </div>
                        )}
                    </div>

                    {/* Quick Stats Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-3">
                            <div className="p-3 bg-emerald-50 text-[#0E7C7B] rounded-xl">
                                <FiCalendar className="text-xl" />
                            </div>
                            <div>
                                <span className="text-xs text-slate-400 font-bold uppercase block">প্রতিষ্ঠার বছর</span>
                                <span className="text-sm font-bold text-slate-800">{item.establishedYear}</span>
                            </div>
                        </div>

                        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-3">
                            <div className="p-3 bg-emerald-50 text-[#0E7C7B] rounded-xl">
                                <FiUsers className="text-xl" />
                            </div>
                            <div>
                                <span className="text-xs text-slate-400 font-bold uppercase block">কর্মীবাহিনী / টিম</span>
                                <span className="text-sm font-bold text-slate-800">{item.teamSize}</span>
                            </div>
                        </div>

                        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-3 col-span-2 sm:col-span-1">
                            <div className="p-3 bg-emerald-50 text-[#0E7C7B] rounded-xl">
                                <FiBriefcase className="text-xl" />
                            </div>
                            <div>
                                <span className="text-xs text-slate-400 font-bold uppercase block">ক্যাটাগরি</span>
                                <span className="text-sm font-bold text-slate-800 truncate block max-w-[150px]">{item.businessCategory}</span>
                            </div>
                        </div>
                    </div>

                    {/* Entrepreneur Story */}
                    {item.story && (
                        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                                <FiUser className="text-[#0E7C7B]" /> উদ্যোক্তার সফলতার গল্প (Success Story)
                            </h3>
                            <p className="text-slate-700 text-sm leading-relaxed whitespace-pre-line italic bg-emerald-50/50 p-4 rounded-xl border border-emerald-100/60">
                                "{item.story}"
                            </p>
                        </div>
                    )}

                    {/* Products Showcase */}
                    {Array.isArray(item.products) && item.products.length > 0 && (
                        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">উৎপাদিত প্রধান পণ্যসামগ্রী (Products)</h3>
                            <div className="flex flex-wrap gap-2">
                                {item.products.map((prod, idx) => (
                                    <span key={idx} className="bg-emerald-50 text-[#0E7C7B] border border-emerald-200 px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5">
                                        <FiCheckCircle className="text-emerald-600" /> {prod}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Achievements */}
                    {Array.isArray(item.achievements) && item.achievements.length > 0 && (
                        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                                <FiAward className="text-amber-500" /> পুরস্কার ও অর্জনসমূহ (Achievements)
                            </h3>
                            <div className="space-y-2">
                                {item.achievements.map((ach, idx) => (
                                    <div key={idx} className="bg-amber-50/80 text-amber-900 border border-amber-200/80 p-3 rounded-xl text-xs font-semibold flex items-center gap-2">
                                        <FiAward className="text-amber-600 text-base flex-shrink-0" />
                                        <span>{ach}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Description & Address */}
                    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
                        {item.description && (
                            <div>
                                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">উদ্যোগ বিবরণ</h3>
                                <p className="text-slate-600 text-sm leading-relaxed">{item.description}</p>
                            </div>
                        )}
                        <div className="pt-3 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-600">
                            <FiMapPin className="text-[#0E7C7B] text-base" />
                            <span className="font-semibold">ঠিকানা: {item.address}</span>
                        </div>
                    </div>

                    {/* Google Maps Location */}
                    {googleMapUrl && (
                        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                                <FiNavigation className="text-[#0E7C7B]" /> ম্যাপ লোকেশন (Google Maps)
                            </h3>
                            <div className="w-full h-56 rounded-xl overflow-hidden border border-slate-200">
                                <iframe
                                    title={`Location map for ${item.businessName}`}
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

export default EntrepreneurDetailModal;
