'use client';

import React from 'react';
import { 
    FiAlertCircle, FiPhone, FiMapPin, FiClock, 
    FiEye, FiEdit, FiTrash2, FiStar, FiZap 
} from 'react-icons/fi';

export const FireServiceCard = ({ item, onView, onEdit, onDelete }) => {
    const name = item.name || item.stationName || 'দিনাজপুর জরুরি সেবা';
    const hotline = item.hotline || item.emergencyNumber || '৯৯৯';

    return (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md hover:border-[#0E7C7B] transition-all duration-300 flex flex-col justify-between overflow-hidden group">
            {/* Top Info Header */}
            <div className="p-5 pb-3">
                <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-gray-50 text-[#0E7C7B] border border-gray-200 flex items-center justify-center text-2xl shrink-0 group-hover:bg-[#0E7C7B] group-hover:text-white transition-colors">
                            <FiAlertCircle />
                        </div>
                        <div>
                            <span className="text-[#0E7C7B] font-bold text-xs uppercase tracking-wider block">{item.serviceType || 'জরুরি সেবা'}</span>
                            <h3 className="text-[#111111] font-extrabold text-base leading-tight group-hover:text-[#0E7C7B] transition-colors line-clamp-1">
                                {name}
                            </h3>
                        </div>
                    </div>
                    {item.isFeatured && (
                        <span className="bg-[#0E7C7B]/10 text-[#0E7C7B] text-[10px] font-extrabold px-2.5 py-0.5 rounded-full flex items-center gap-1 border border-[#0E7C7B]/20 shrink-0">
                            <FiStar className="fill-current text-[#0E7C7B]" /> হটলাইন
                        </span>
                    )}
                </div>

                {/* Hotline Box */}
                <div className="bg-gray-50 p-3 rounded-xl border border-gray-200 mb-3 flex items-center justify-between">
                    <div>
                        <span className="text-[10px] uppercase font-bold text-gray-500 block">জরুরি হটলাইন</span>
                        <span className="text-xl font-black text-[#111111] tracking-wide block">{hotline}</span>
                    </div>
                    <a 
                        href={`tel:${hotline}`}
                        className="bg-[#0E7C7B] hover:bg-teal-700 text-white font-bold text-xs px-3.5 py-2 rounded-lg shadow-sm transition-all flex items-center gap-1"
                    >
                        <FiPhone /> কল করুন
                    </a>
                </div>

                {/* Location & Response Time */}
                <div className="space-y-1.5 text-xs text-gray-600">
                    <p className="flex items-center gap-1.5 truncate">
                        <FiMapPin className="text-[#0E7C7B] shrink-0 text-sm" />
                        <span className="text-[#111111]">{item.address ? `${item.address}` : (item.area || 'দিনাজপুর')}</span>
                    </p>
                    <div className="flex items-center justify-between pt-1 border-t border-gray-100">
                        <span className="flex items-center gap-1 text-gray-500">
                            <FiZap className="text-[#0E7C7B]" /> রেসপন্স: {item.responseTime || '৫-১০ মি.'}
                        </span>
                        {item.available24Hours !== false && (
                            <span className="text-[#0E7C7B] font-bold bg-[#0E7C7B]/10 px-2 py-0.5 rounded text-[10px] flex items-center gap-1 border border-[#0E7C7B]/20">
                                <FiClock /> ২৪ ঘণ্টা
                            </span>
                        )}
                    </div>
                </div>
            </div>

            {/* Bottom Footer Actions */}
            <div className="bg-gray-50 px-5 py-3 border-t border-gray-200 flex items-center justify-between gap-2">
                <span className="text-[11px] text-gray-500 font-medium">
                    {item.area || 'দিনাজপুর সদর'}
                </span>

                <div className="flex items-center gap-1.5">
                    <button 
                        onClick={() => onView && onView(item)}
                        className="px-3 py-1.5 bg-[#0E7C7B] hover:bg-teal-700 text-white font-medium text-xs rounded-lg transition-colors flex items-center gap-1"
                        type="button"
                    >
                        <FiEye /> বিবরণ
                    </button>
                    {onEdit && (
                        <button 
                            onClick={() => onEdit(item)}
                            className="p-1.5 bg-white border border-gray-200 hover:bg-gray-100 text-[#111111] rounded-lg transition-colors text-xs"
                            title="সম্পাদনা"
                            type="button"
                        >
                            <FiEdit />
                        </button>
                    )}
                    {onDelete && (
                        <button 
                            onClick={() => onDelete(item._id || item.id)}
                            className="p-1.5 bg-white border border-gray-200 hover:bg-gray-100 text-gray-600 rounded-lg transition-colors text-xs"
                            title="মুছে ফেলুন"
                            type="button"
                        >
                            <FiTrash2 />
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default FireServiceCard;
