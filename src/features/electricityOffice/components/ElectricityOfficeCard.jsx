'use client';

import React from 'react';
import { 
    FiPhone, FiMapPin, FiClock, FiZap, 
    FiCheckCircle, FiEye, FiEdit, FiTrash2, FiAlertTriangle 
} from 'react-icons/fi';

export const ElectricityOfficeCard = ({ item, onView, onEdit, onDelete }) => {
    return (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between group">
            {/* Top Info */}
            <div className="p-5">
                <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200 p-2 flex items-center justify-center flex-shrink-0 text-amber-600">
                            <FiZap className="text-2xl" />
                        </div>
                        <div>
                            <div className="flex items-center gap-1.5 flex-wrap">
                                <h3 className="font-bold text-slate-800 group-hover:text-[#0E7C7B] transition-colors text-base line-clamp-1">
                                    {item.name || item.title}
                                </h3>
                            </div>
                            <span className="bg-slate-100 text-slate-600 text-[11px] font-semibold px-2 py-0.5 rounded">
                                {item.officeType}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Address */}
                <p className="text-xs text-slate-500 flex items-center gap-1 mb-3 line-clamp-1">
                    <FiMapPin className="text-slate-400 flex-shrink-0" /> {item.address}
                </p>

                {/* Hotlines */}
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 mb-3 space-y-1 text-xs">
                    {item.emergencyNumber && (
                        <div className="flex items-center justify-between text-amber-800 font-semibold">
                            <span className="flex items-center gap-1 text-slate-500 font-normal">
                                <FiAlertTriangle className="text-amber-500" /> আউটজ জরুরি:
                            </span>
                            <span className="font-bold">{item.emergencyNumber}</span>
                        </div>
                    )}
                    {item.complaintNumber && (
                        <div className="flex items-center justify-between text-red-700 font-semibold pt-1 border-t border-slate-200/60">
                            <span className="text-slate-500 font-normal">অভিযোগ কেন্দ্র:</span>
                            <span className="font-bold">{item.complaintNumber}</span>
                        </div>
                    )}
                </div>

                {/* Services Preview */}
                {Array.isArray(item.services) && item.services.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                        {item.services.slice(0, 2).map((service, idx) => (
                            <span key={idx} className="bg-emerald-50 text-[#0E7C7B] border border-emerald-200 text-[10px] font-semibold px-2 py-0.5 rounded">
                                {service}
                            </span>
                        ))}
                        {item.services.length > 2 && (
                            <span className="text-[10px] text-slate-400 font-medium px-1">+{item.services.length - 2}</span>
                        )}
                    </div>
                )}
            </div>

            {/* Card Actions */}
            <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
                <a 
                    href={`tel:${item.emergencyNumber || item.phone}`}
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

export default ElectricityOfficeCard;
