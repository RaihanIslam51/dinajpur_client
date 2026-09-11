'use client';

import React from 'react';
import { FiX, FiPhone, FiMapPin, FiTruck, FiDollarSign, FiUserCheck, FiClock, FiNavigation, FiCheck } from 'react-icons/fi';

export default function PrivateCarDetailModal({ isOpen, onClose, car }) {
    if (!isOpen || !car) return null;

    const mapUrl = (car.latitude && car.longitude)
        ? `https://www.google.com/maps/search/?api=1&query=${car.latitude},${car.longitude}`
        : (car.address ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(car.address)}` : null);

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-slate-100 overflow-hidden my-8 transform transition-all">
                {/* Photo & Header Overlay */}
                <div className="relative h-56 bg-slate-900 overflow-hidden">
                    <img
                        src={car.photo || 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=800'}
                        alt={car.vehicle_name}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-950/60 hover:bg-slate-950 text-white flex items-center justify-center backdrop-blur-md transition-colors z-10"
                    >
                        <FiX className="w-5 h-5" />
                    </button>

                    {/* Subcategory Badge */}
                    <div className="absolute top-4 left-4 bg-cyan-600/90 text-white backdrop-blur-md px-3 py-1 rounded-xl text-xs font-black uppercase tracking-wider shadow-md">
                        {car.subcategory || car.car_type || 'সেডান (Sedan)'}
                    </div>

                    {/* Title in Header Overlay */}
                    <div className="absolute bottom-4 left-5 right-5 text-white space-y-1">
                        <h2 className="text-lg sm:text-xl font-black leading-tight line-clamp-1">
                            {car.vehicle_name}
                        </h2>
                        <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-cyan-200">
                            <span>{car.brand} {car.model}</span>
                            <span>•</span>
                            <span className="bg-white/20 px-2 py-0.5 rounded-md text-white font-mono text-[11px]">
                                {car.registration_no}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Modal Body Content */}
                <div className="p-6 space-y-6 max-h-[65vh] overflow-y-auto">

                    {/* Driver & Fuel Card */}
                    <div className="bg-gradient-to-r from-cyan-50 to-blue-50 border border-cyan-100 rounded-2xl p-4 flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 rounded-2xl bg-cyan-700 text-white flex items-center justify-center shadow-md">
                                <FiUserCheck className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-cyan-900 uppercase tracking-wide">
                                    {car.with_driver !== false ? 'ড্রাইভার বিবরণ (With Driver)' : 'ড্রাইভার ছাড়া (Self Drive)'}
                                </p>
                                <p className="text-xs font-black text-slate-900">
                                    {car.driver_name || 'অভিজ্ঞ প্রাইভেট ড্রাইভার টিম'}
                                </p>
                                {car.driver_contact && (
                                    <p className="text-[11px] font-bold text-slate-600">
                                        ফোন: {car.driver_contact}
                                    </p>
                                )}
                            </div>
                        </div>

                        {car.driver_contact && (
                            <a
                                href={`tel:${car.driver_contact}`}
                                className="px-3.5 py-1.5 rounded-xl bg-cyan-700 text-white text-xs font-extrabold shadow-sm hover:bg-cyan-800 transition-colors"
                            >
                                ড্রাইভারকে কল
                            </a>
                        )}
                    </div>

                    {/* Rental Breakdown Grid */}
                    <div className="space-y-2">
                        <h3 className="text-xs font-black text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                            <FiDollarSign className="w-4 h-4 text-cyan-600" />
                            <span>ভাড়ার বিবরণ ও হার (Rental Costs)</span>
                        </h3>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            <div className="bg-slate-50 border border-slate-100 p-3 rounded-2xl text-center">
                                <p className="text-[10px] font-bold text-slate-500">দৈনিক ভাড়া</p>
                                <p className="text-sm font-black text-cyan-950 mt-0.5">
                                    ৳{car.rent_per_day}
                                </p>
                            </div>

                            <div className="bg-slate-50 border border-slate-100 p-3 rounded-2xl text-center">
                                <p className="text-[10px] font-bold text-slate-500">প্রতি ঘণ্টা</p>
                                <p className="text-sm font-black text-slate-900 mt-0.5">
                                    {car.rent_per_hour ? `৳${car.rent_per_hour}` : 'N/A'}
                                </p>
                            </div>

                            <div className="bg-slate-50 border border-slate-100 p-3 rounded-2xl text-center">
                                <p className="text-[10px] font-bold text-slate-500">প্রতি কিমি</p>
                                <p className="text-sm font-black text-slate-900 mt-0.5">
                                    {car.rent_per_km ? `৳${car.rent_per_km}` : 'N/A'}
                                </p>
                            </div>

                            <div className="bg-slate-50 border border-slate-100 p-3 rounded-2xl text-center">
                                <p className="text-[10px] font-bold text-slate-500">ফুয়েল অপশন</p>
                                <p className="text-xs font-black text-slate-900 mt-1">
                                    {car.fuel_included ? 'তেল সহ' : 'তেল ছাড়া'}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Location & Address */}
                    <div className="space-y-2">
                        <h3 className="text-xs font-black text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                            <FiMapPin className="w-4 h-4 text-cyan-600" />
                            <span>গাড়ির অবস্থান (Location)</span>
                        </h3>
                        <div className="bg-slate-50 border border-slate-100 p-3.5 rounded-2xl flex items-start justify-between gap-3">
                            <div>
                                <p className="text-xs font-bold text-slate-800">
                                    {car.address}
                                </p>
                                <p className="text-[11px] font-medium text-slate-500 mt-0.5">
                                    উপজেলা: {car.upazila || 'দিনাজপুর সদর'}, জেলা: {car.district || 'দিনাজপুর'}
                                </p>
                            </div>
                            {mapUrl && (
                                <a
                                    href={mapUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-extrabold flex items-center space-x-1 flex-shrink-0 hover:bg-cyan-950 transition-colors"
                                >
                                    <FiNavigation className="w-3.5 h-3.5 text-cyan-400" />
                                    <span>ম্যাপে দেখুন</span>
                                </a>
                            )}
                        </div>
                    </div>

                    {/* Description */}
                    {car.description && (
                        <div className="space-y-1.5">
                            <h3 className="text-xs font-black text-slate-700 uppercase tracking-wider">গাড়ির বিবরণ ও সুবিধা:</h3>
                            <p className="text-xs text-slate-600 leading-relaxed bg-slate-50/50 p-3 rounded-2xl border border-slate-100">
                                {car.description}
                            </p>
                        </div>
                    )}
                </div>

                {/* Bottom Action Footer */}
                <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-3">
                    <button
                        onClick={onClose}
                        className="px-5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-extrabold hover:bg-slate-100 transition-colors"
                    >
                        বন্ধ করুন
                    </button>

                    <a
                        href={`tel:${car.contact_number || car.driver_contact}`}
                        className="flex-1 py-2.5 px-4 rounded-xl bg-slate-950 hover:bg-cyan-950 text-white text-xs font-black flex items-center justify-center space-x-2 shadow-md transition-colors"
                    >
                        <FiPhone className="w-4 h-4 text-cyan-400" />
                        <span>বুকিং কল করুন ({car.contact_number})</span>
                    </a>
                </div>
            </div>
        </div>
    );
}
