'use client';

import React from 'react';
import { 
    FiPhone, FiMapPin, FiUsers, FiAward, 
    FiShield, FiEye, FiEdit, FiTrash2, FiBriefcase 
} from 'react-icons/fi';

export const EntrepreneurCard = ({ item, onView, onEdit, onDelete }) => {
    return (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between group">
            {/* Top Info Header */}
            <div className="p-5">
                <div className="flex items-start gap-3.5 mb-3">
                    {/* Entrepreneur Profile Avatar */}
                    <div className="relative w-14 h-14 rounded-2xl overflow-hidden border-2 border-slate-100 flex-shrink-0 bg-slate-100 shadow">
                        <img 
                            src={item.profileImage || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80'} 
                            alt={item.name} 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                    </div>
                    <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                            <h3 className="font-bold text-slate-800 group-hover:text-[#0E7C7B] transition-colors text-base line-clamp-1">
                                {item.businessName || item.name}
                            </h3>
                            {item.isVerified && (
                                <FiShield className="text-[#0E7C7B] text-sm flex-shrink-0" title="ভেরিফাইড উদ্যোক্তা" />
                            )}
                        </div>
                        <p className="text-xs font-semibold text-[#0E7C7B] truncate mt-0.5">
                            উদ্যোক্তা: {item.name}
                        </p>
                        <span className="inline-block bg-slate-100 text-slate-600 text-[10px] font-semibold px-2 py-0.5 rounded mt-1">
                            {item.businessCategory}
                        </span>
                    </div>
                </div>

                {/* Address */}
                <p className="text-xs text-slate-500 flex items-center gap-1 mb-3 line-clamp-1">
                    <FiMapPin className="text-slate-400 flex-shrink-0" /> {item.address}
                </p>

                {/* Stats Chips */}
                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 mb-3 flex items-center justify-between text-xs text-slate-600 font-semibold">
                    <span className="flex items-center gap-1">
                        <FiUsers className="text-[#0E7C7B]" /> {item.teamSize || 'টিম'}
                    </span>
                    <span className="text-slate-400">•</span>
                    <span>প্রতিষ্ঠা: {item.establishedYear}</span>
                </div>

                {/* Products Tags Preview */}
                {Array.isArray(item.products) && item.products.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                        {item.products.slice(0, 2).map((prod, idx) => (
                            <span key={idx} className="bg-emerald-50 text-[#0E7C7B] border border-emerald-200 text-[10px] font-semibold px-2 py-0.5 rounded">
                                {prod}
                            </span>
                        ))}
                        {item.products.length > 2 && (
                            <span className="text-[10px] text-slate-400 font-medium px-1">+{item.products.length - 2}</span>
                        )}
                    </div>
                )}
            </div>

            {/* Card Actions */}
            <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
                <a 
                    href={`tel:${item.phone}`}
                    className="flex-1 bg-[#0E7C7B] hover:bg-[#0b6362] text-white py-2 rounded-xl font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                >
                    <FiPhone /> কল করুন
                </a>

                <button
                    onClick={() => onView && onView(item)}
                    className="p-2 bg-white hover:bg-slate-200 text-slate-700 rounded-xl border border-slate-200 text-xs font-semibold transition-colors"
                    title="বিস্তারিত দেখুন"
                >
                    <FiEye className="text-sm" />
                </button>

                {onEdit && (
                    <button
                        onClick={() => onEdit(item)}
                        className="p-2 bg-white hover:bg-slate-200 text-slate-700 rounded-xl border border-slate-200 text-xs font-semibold transition-colors"
                        title="সম্পাদনা করুন"
                    >
                        <FiEdit className="text-sm" />
                    </button>
                )}

                {onDelete && (
                    <button
                        onClick={() => onDelete(item._id || item.id)}
                        className="p-2 bg-white hover:bg-red-50 text-red-600 rounded-xl border border-slate-200 text-xs font-semibold transition-colors"
                        title="মুছে ফেলুন"
                    >
                        <FiTrash2 className="text-sm" />
                    </button>
                )}
            </div>
        </div>
    );
};

export default EntrepreneurCard;
