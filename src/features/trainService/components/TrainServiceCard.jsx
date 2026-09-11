'use client';

import React from 'react';
import { 
    FiPhone, FiClock, FiEye, FiEdit, FiTrash2, FiExternalLink, FiMapPin, FiCalendar 
} from 'react-icons/fi';

export const TrainServiceCard = ({ item, onView, onEdit, onDelete }) => {
    const mainPrice = Array.isArray(item.ticketPrice) && item.ticketPrice.length > 0
        ? item.ticketPrice[0].price
        : null;

    const offDayText = Array.isArray(item.offDays) && item.offDays.length > 0
        ? item.offDays.join(', ')
        : 'নেই';

    return (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between group">
            {/* Top Info */}
            <div className="p-5">
                <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                        <div className="flex items-center gap-2 flex-wrap mb-1">
                            <h3 className="font-bold text-slate-800 group-hover:text-[#0E7C7B] transition-colors text-base line-clamp-1">
                                {item.trainName || item.name}
                            </h3>
                            <span className="bg-[#0E7C7B] text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                                {item.trainNumber}
                            </span>
                        </div>
                        <p className="text-xs text-slate-500 font-medium">
                            {item.trainType}
                        </p>
                    </div>
                </div>

                {/* Route Box */}
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 mb-3 space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-500 font-medium">রুট:</span>
                        <span className="font-bold text-slate-800 line-clamp-1">{item.route}</span>
                    </div>
                    {item.departureTime && (
                        <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-200/60">
                            <span className="text-slate-500 flex items-center gap-1">
                                <FiClock className="text-[#0E7C7B]" /> সময়:
                            </span>
                            <span className="font-semibold text-slate-700 truncate max-w-[170px]">{item.departureTime}</span>
                        </div>
                    )}
                </div>

                {/* Badges Row */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                    <span className="bg-red-50 text-red-700 border border-red-200 text-[11px] font-semibold px-2.5 py-0.5 rounded-md flex items-center gap-1">
                        <FiCalendar className="text-xs" /> অফ-ডে: {offDayText}
                    </span>
                    {mainPrice && (
                        <span className="bg-emerald-50 text-[#0E7C7B] border border-emerald-200 text-[11px] font-bold px-2.5 py-0.5 rounded-md">
                            ভাড়া: {mainPrice} থেকে
                        </span>
                    )}
                </div>

                {/* Seat Classes */}
                {Array.isArray(item.seatClasses) && item.seatClasses.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                        {item.seatClasses.slice(0, 3).map((seatClass, idx) => (
                            <span key={idx} className="bg-slate-100 text-slate-600 text-[10px] font-medium px-2 py-0.5 rounded">
                                {seatClass}
                            </span>
                        ))}
                        {item.seatClasses.length > 3 && (
                            <span className="text-[10px] text-slate-400 font-medium px-1">+{item.seatClasses.length - 3}</span>
                        )}
                    </div>
                )}
            </div>

            {/* Card Actions */}
            <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
                {item.onlineTicketLink ? (
                    <a 
                        href={item.onlineTicketLink}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 bg-[#0E7C7B] hover:bg-[#0b6362] text-white py-2 rounded-xl font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                    >
                        <FiExternalLink /> ই-টিকিট
                    </a>
                ) : (
                    <button
                        onClick={() => onView && onView(item)}
                        className="flex-1 bg-[#0E7C7B] hover:bg-[#0b6362] text-white py-2 rounded-xl font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                    >
                        <FiEye /> বিস্তারিত
                    </button>
                )}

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

export default TrainServiceCard;
