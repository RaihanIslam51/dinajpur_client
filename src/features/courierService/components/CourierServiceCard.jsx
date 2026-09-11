'use client';

import React from 'react';
import { 
    FiPhone, FiMapPin, FiClock, FiShield, 
    FiTruck, FiCheckCircle, FiEye, FiEdit, FiTrash2, FiExternalLink 
} from 'react-icons/fi';

export const CourierServiceCard = ({ item, onView, onEdit, onDelete }) => {
    const mainCharge = Array.isArray(item.deliveryCharge) && item.deliveryCharge.length > 0
        ? `${item.deliveryCharge[0].areaType}: ${item.deliveryCharge[0].charge}`
        : null;

    return (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between group">
            {/* Top Bar */}
            <div className="p-5">
                <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-200 p-1.5 flex items-center justify-center flex-shrink-0 overflow-hidden">
                            {item.logo ? (
                                <img src={item.logo} alt={item.companyName} className="w-full h-full object-contain rounded-lg" />
                            ) : (
                                <FiTruck className="text-2xl text-[#0E7C7B]" />
                            )}
                        </div>
                        <div>
                            <div className="flex items-center gap-1.5 flex-wrap">
                                <h3 className="font-bold text-slate-800 group-hover:text-[#0E7C7B] transition-colors text-base line-clamp-1">
                                    {item.companyName || item.name}
                                </h3>
                                {item.isVerified && (
                                    <FiShield className="text-[#0E7C7B] text-base flex-shrink-0" title="ভেরিফাইড কুরিয়ার" />
                                )}
                            </div>
                            <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5 line-clamp-1">
                                <FiMapPin className="text-slate-400 flex-shrink-0" /> {item.address}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Features Badges */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                    {item.cashOnDelivery && (
                        <span className="bg-emerald-50 text-[#0E7C7B] border border-emerald-200 text-[11px] font-semibold px-2.5 py-0.5 rounded-md flex items-center gap-1">
                            <FiCheckCircle className="text-xs" /> COD
                        </span>
                    )}
                    {item.trackingAvailable && (
                        <span className="bg-blue-50 text-blue-700 border border-blue-200 text-[11px] font-semibold px-2.5 py-0.5 rounded-md flex items-center gap-1">
                            <FiCheckCircle className="text-xs" /> ট্র্যাকিং
                        </span>
                    )}
                    {item.pickupService && (
                        <span className="bg-purple-50 text-purple-700 border border-purple-200 text-[11px] font-semibold px-2.5 py-0.5 rounded-md flex items-center gap-1">
                            <FiCheckCircle className="text-xs" /> পিকআপ
                        </span>
                    )}
                </div>

                {/* Delivery Time & Rate */}
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 space-y-1 text-xs text-slate-600 mb-3">
                    <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1 text-slate-500">
                            <FiClock className="text-[#0E7C7B]" /> সময়:
                        </span>
                        <span className="font-semibold text-slate-800">{item.estimatedDeliveryTime}</span>
                    </div>
                    {mainCharge && (
                        <div className="flex items-center justify-between pt-1 border-t border-slate-200/60">
                            <span className="text-slate-500">চার্জ:</span>
                            <span className="font-semibold text-[#0E7C7B] truncate max-w-[170px]">{mainCharge}</span>
                        </div>
                    )}
                </div>

                {/* Coverage Areas */}
                {Array.isArray(item.serviceAreas) && item.serviceAreas.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                        {item.serviceAreas.slice(0, 3).map((area, idx) => (
                            <span key={idx} className="bg-slate-100 text-slate-600 text-[10px] font-medium px-2 py-0.5 rounded">
                                {area}
                            </span>
                        ))}
                        {item.serviceAreas.length > 3 && (
                            <span className="text-[10px] text-slate-400 font-medium px-1">+{item.serviceAreas.length - 3}</span>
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

export default CourierServiceCard;
