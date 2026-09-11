'use client';

import React from 'react';
import { 
    FiPhone, FiMapPin, FiHome, FiMaximize2, 
    FiShield, FiEye, FiEdit, FiTrash2, FiStar 
} from 'react-icons/fi';

export const PropertyCard = ({ item, onView, onEdit, onDelete }) => {
    const mainImage = Array.isArray(item.images) && item.images.length > 0
        ? item.images[0]
        : 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80';

    return (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between group">
            <div>
                {/* Image Banner */}
                <div className="relative h-48 sm:h-52 w-full bg-slate-900 overflow-hidden">
                    <img 
                        src={mainImage} 
                        alt={item.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30"></div>

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5 flex-wrap">
                        <span className="bg-[#0E7C7B] text-white text-[10px] font-extrabold px-2.5 py-1 rounded-md uppercase tracking-wider shadow">
                            {item.propertyType}
                        </span>
                        <span className="bg-amber-400 text-slate-900 text-[10px] font-extrabold px-2.5 py-1 rounded-md shadow">
                            {item.listingType}
                        </span>
                    </div>

                    {item.isVerified && (
                        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md text-[#0E7C7B] p-1.5 rounded-full shadow" title="ভেরিফাইড প্রপার্টি">
                            <FiShield className="text-sm" />
                        </div>
                    )}

                    {/* Bottom Price Tag Overlay */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white">
                        <div>
                            <div className="text-xl font-black text-white drop-shadow-md">{item.price}</div>
                            {item.pricePerUnit && (
                                <div className="text-[11px] text-emerald-300 font-semibold drop-shadow">{item.pricePerUnit}</div>
                            )}
                        </div>
                        {item.size && (
                            <span className="bg-black/50 backdrop-blur-md text-white text-xs font-semibold px-2.5 py-1 rounded-lg border border-white/20">
                                {item.size}
                            </span>
                        )}
                    </div>
                </div>

                {/* Content Details */}
                <div className="p-4 space-y-2.5">
                    <h3 className="font-bold text-slate-800 group-hover:text-[#0E7C7B] transition-colors text-base line-clamp-2 leading-snug">
                        {item.title}
                    </h3>

                    <p className="text-xs text-slate-500 flex items-center gap-1 line-clamp-1">
                        <FiMapPin className="text-[#0E7C7B] flex-shrink-0" /> {item.address}
                    </p>

                    {/* Specs Row */}
                    <div className="flex items-center gap-3 pt-2 border-t border-slate-100 text-xs text-slate-600 font-semibold">
                        {item.bedrooms > 0 && (
                            <span className="flex items-center gap-1 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100">
                                <FiHome className="text-[#0E7C7B]" /> {item.bedrooms} বেড
                            </span>
                        )}
                        {item.bathrooms > 0 && (
                            <span className="flex items-center gap-1 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100">
                                {item.bathrooms} বাথ
                            </span>
                        )}
                        {item.facing && (
                            <span className="bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100 text-slate-500 font-normal">
                                {item.facing}
                            </span>
                        )}
                    </div>
                </div>
            </div>

            {/* Card Actions */}
            <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
                <a 
                    href={`tel:${item.ownerPhone || item.agentPhone}`}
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

export default PropertyCard;
