'use client';

import React from 'react';
import { 
    FiX, FiPhone, FiGlobe, FiClock, FiMapPin, 
    FiCheckCircle, FiExternalLink, FiDollarSign, FiTag, FiCalendar, FiAlertCircle 
} from 'react-icons/fi';

export const TrainServiceDetailModal = ({ isOpen, onClose, item }) => {
    if (!isOpen || !item) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
            <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden border border-slate-200">
                {/* Header Banner */}
                <div className="bg-[#0E7C7B] text-white p-6 relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md p-3 flex items-center justify-center flex-shrink-0 text-3xl">
                            🚆
                        </div>
                        <div>
                            <div className="flex items-center gap-2 flex-wrap">
                                <h2 className="text-2xl font-bold text-white">{item.trainName || item.name}</h2>
                                <span className="bg-white/20 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full">
                                    নম্বর: {item.trainNumber}
                                </span>
                            </div>
                            <p className="text-emerald-100 text-sm mt-1 flex items-center gap-1.5">
                                <FiTag className="text-emerald-200" /> {item.trainType}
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
                    {/* Route Timeline Card */}
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">রুট ও গন্তব্য (Train Route)</h3>
                        <div className="bg-emerald-50/60 border border-emerald-100 p-4 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                            <div>
                                <span className="text-xs text-slate-500 font-semibold block">যাত্রার স্থান</span>
                                <span className="text-base font-bold text-slate-800">{item.startStation}</span>
                                {item.departureTime && (
                                    <span className="text-xs text-[#0E7C7B] font-semibold block mt-0.5">{item.departureTime}</span>
                                )}
                            </div>
                            <div className="flex-1 text-center hidden sm:block">
                                <div className="text-xs text-slate-400 font-semibold mb-1">রুট: {item.route}</div>
                                <div className="relative flex items-center justify-center">
                                    <div className="h-0.5 w-full bg-[#0E7C7B]"></div>
                                    <span className="absolute bg-[#0E7C7B] text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
                                        🚆 এক্সপ্রেস
                                    </span>
                                </div>
                            </div>
                            <div className="text-left sm:text-right">
                                <span className="text-xs text-slate-500 font-semibold block">গন্তব্য স্থান</span>
                                <span className="text-base font-bold text-slate-800">{item.endStation}</span>
                                {item.arrivalTime && (
                                    <span className="text-xs text-[#0E7C7B] font-semibold block mt-0.5">{item.arrivalTime}</span>
                                )}
                            </div>
                        </div>

                        {/* Off-Days Notification */}
                        {Array.isArray(item.offDays) && item.offDays.length > 0 && (
                            <div className="flex items-center gap-2 bg-red-50 text-red-700 p-3 rounded-xl border border-red-200 text-xs font-semibold">
                                <FiAlertCircle className="text-base flex-shrink-0 text-red-500" />
                                <span>সাপ্তাহিক অফ-ডে (বন্ধের দিন): {item.offDays.join(', ')}</span>
                            </div>
                        )}
                    </div>

                    {/* Action Bar */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {item.onlineTicketLink ? (
                            <a 
                                href={item.onlineTicketLink} 
                                target="_blank" 
                                rel="noreferrer" 
                                className="bg-[#0E7C7B] hover:bg-[#0b6362] text-white p-4 rounded-2xl flex items-center justify-center gap-2.5 font-bold shadow-md transition-colors text-sm"
                            >
                                <FiExternalLink className="text-lg" /> অনলাইন টিকিট কাটুন (eticket.railway.gov.bd)
                            </a>
                        ) : null}

                        {item.contactNumber ? (
                            <a 
                                href={`tel:${item.contactNumber}`} 
                                className="bg-emerald-600 hover:bg-emerald-700 text-white p-4 rounded-2xl flex items-center justify-center gap-2.5 font-bold shadow-md transition-colors text-sm"
                            >
                                <FiPhone className="text-lg" /> কল করুন ({item.contactNumber})
                            </a>
                        ) : (
                            <div className="bg-slate-200 text-slate-600 p-4 rounded-2xl flex items-center justify-center gap-2 font-semibold text-sm">
                                <FiClock className="text-lg" /> স্ট্যাটাস: {item.status}
                            </div>
                        )}
                    </div>

                    {/* Ticket Price Table */}
                    {Array.isArray(item.ticketPrice) && item.ticketPrice.length > 0 && (
                        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                                <FiDollarSign className="text-[#0E7C7B]" /> টিকিট ভাড়া তালিকা (Train Fares per Seat Class)
                            </h3>
                            <div className="divide-y divide-slate-100">
                                {item.ticketPrice.map((fare, idx) => (
                                    <div key={idx} className="py-2.5 flex items-center justify-between text-sm">
                                        <span className="text-slate-700 font-medium">{fare.seatClass}</span>
                                        <span className="font-bold text-[#0E7C7B] bg-emerald-50 px-3 py-1 rounded-full text-xs border border-emerald-200">
                                            {fare.price}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Intermediate Station Stops */}
                    {Array.isArray(item.stops) && item.stops.length > 0 && (
                        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">যাত্রা বিরতির স্টেশনসমূহ (Stops)</h3>
                            <div className="flex flex-wrap gap-2">
                                {item.stops.map((stop, idx) => (
                                    <span key={idx} className="bg-slate-100 text-slate-700 border border-slate-200 px-3 py-1 rounded-xl text-xs font-semibold">
                                        {idx + 1}. {stop}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Counter & Station Info */}
                    {item.counterInfo && (
                        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                                <FiMapPin className="text-[#0E7C7B]" /> স্টেশন কাউন্টার তথ্য
                            </h3>
                            <p className="text-slate-700 text-sm leading-relaxed">{item.counterInfo}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TrainServiceDetailModal;
