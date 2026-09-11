'use client';

import React, { useState } from 'react';
import { FiX, FiTruck, FiPhone, FiMapPin, FiDollarSign, FiUser, FiCheck, FiNavigation } from 'react-icons/fi';

const UPAZILAS = [
    'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const CAR_TYPES = [
    'সেডান (Sedan)',
    'এসইউভি (SUV)',
    'মাইক্রোবাস (Noah)',
    'প্রিমিয়াম কার'
];

export default function PrivateCarFormModal({ isOpen, onClose, onSubmit, isSubmitting }) {
    const [formData, setFormData] = useState({
        vehicle_name: '',
        brand: '',
        model: '',
        registration_no: '',
        subcategory: 'সেডান (Sedan)',
        with_driver: true,
        driver_name: '',
        driver_contact: '',
        rent_per_day: '',
        rent_per_hour: '',
        rent_per_km: '',
        advance_amount: '',
        fuel_included: false,
        address: '',
        upazila: 'দিনাজপুর সদর',
        latitude: '',
        longitude: '',
        contact_number: '',
        photo: '',
        description: '',
    });

    if (!isOpen) return null;

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const payload = {
            ...formData,
            rent_per_day: Number(formData.rent_per_day) || 0,
            rent_per_hour: formData.rent_per_hour ? Number(formData.rent_per_hour) : null,
            rent_per_km: formData.rent_per_km ? Number(formData.rent_per_km) : null,
            advance_amount: formData.advance_amount ? Number(formData.advance_amount) : null,
            latitude: formData.latitude ? Number(formData.latitude) : null,
            longitude: formData.longitude ? Number(formData.longitude) : null,
            car_type: formData.subcategory,
            serviceType: formData.subcategory,
        };
        onSubmit(payload);
    };

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl border border-slate-100 overflow-hidden my-8 transform transition-all">
                {/* Header */}
                <div className="bg-gradient-to-r from-slate-950 via-cyan-950 to-blue-900 text-white p-6 relative">
                    <button
                        onClick={onClose}
                        className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                    >
                        <FiX className="w-5 h-5" />
                    </button>
                    <div className="flex items-center space-x-3">
                        <div className="p-3 bg-cyan-500/20 rounded-2xl border border-cyan-400/30">
                            <FiTruck className="w-6 h-6 text-cyan-300" />
                        </div>
                        <div>
                            <h2 className="text-xl font-extrabold tracking-tight">প্রাইভেট কার রেন্টাল তথ্য যোগ করুন</h2>
                            <p className="text-xs text-cyan-200 mt-0.5">গাড়ি, ড্রাইভার, ভাড়ার বিবরণ ও ম্যাপ লোকেশন এনট্রি করুন</p>
                        </div>
                    </div>
                </div>

                {/* Form Body */}
                <form onSubmit={handleSubmit} className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
                    
                    {/* Section 1: Car Basic Specs */}
                    <div className="space-y-4">
                        <h3 className="text-xs font-black text-cyan-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-2">
                            <FiTruck className="w-4 h-4 text-cyan-600" />
                            <span>গাড়ির বিবরণ (Car Specifications)</span>
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">গাড়ির / সেবার নাম *</label>
                                <input
                                    type="text"
                                    name="vehicle_name"
                                    required
                                    placeholder="যেমন: দিনাজপুর সিটি রেন্ট এ কার - টয়োটা অ্যালিয়ন"
                                    value={formData.vehicle_name}
                                    onChange={handleChange}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 text-xs font-medium"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">কারের ক্যাটাগরি / ধরন *</label>
                                <select
                                    name="subcategory"
                                    value={formData.subcategory}
                                    onChange={handleChange}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 text-xs font-bold cursor-pointer"
                                >
                                    {CAR_TYPES.map((type) => (
                                        <option key={type} value={type}>{type}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">ব্র্যান্ড (Brand) *</label>
                                <input
                                    type="text"
                                    name="brand"
                                    required
                                    placeholder="যেমন: Toyota, Honda, Nissan"
                                    value={formData.brand}
                                    onChange={handleChange}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 text-xs font-medium"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">মডেল / ভার্সন *</label>
                                <input
                                    type="text"
                                    name="model"
                                    required
                                    placeholder="যেমন: Premio F-EX, Allion A15, Axio"
                                    value={formData.model}
                                    onChange={handleChange}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 text-xs font-medium"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">রেজিস্ট্রেশন নম্বর *</label>
                                <input
                                    type="text"
                                    name="registration_no"
                                    required
                                    placeholder="যেমন: দিনাজপুর-গ ১২-৩৪৫৬"
                                    value={formData.registration_no}
                                    onChange={handleChange}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 text-xs font-medium"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">ছবি URL (Photo)</label>
                                <input
                                    type="url"
                                    name="photo"
                                    placeholder="https://..."
                                    value={formData.photo}
                                    onChange={handleChange}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 text-xs font-medium"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Section 2: Driver & Options */}
                    <div className="space-y-4">
                        <h3 className="text-xs font-black text-cyan-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-2">
                            <FiUser className="w-4 h-4 text-cyan-600" />
                            <span>ড্রাইভার ও ফুয়েল তথ্য (Driver & Fuel Options)</span>
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="flex items-center space-x-2 bg-cyan-50/80 p-3 rounded-2xl border border-cyan-100">
                                <input
                                    type="checkbox"
                                    id="with_driver"
                                    name="with_driver"
                                    checked={formData.with_driver}
                                    onChange={handleChange}
                                    className="w-4 h-4 text-cyan-600 rounded focus:ring-cyan-500 cursor-pointer"
                                />
                                <label htmlFor="with_driver" className="text-xs font-extrabold text-slate-800 cursor-pointer">
                                    ড্রাইভার সহ রেন্টাল সেবা প্রদান করা হয় (With Driver)
                                </label>
                            </div>

                            <div className="flex items-center space-x-2 bg-amber-50/80 p-3 rounded-2xl border border-amber-100">
                                <input
                                    type="checkbox"
                                    id="fuel_included"
                                    name="fuel_included"
                                    checked={formData.fuel_included}
                                    onChange={handleChange}
                                    className="w-4 h-4 text-amber-600 rounded focus:ring-amber-500 cursor-pointer"
                                />
                                <label htmlFor="fuel_included" className="text-xs font-extrabold text-slate-800 cursor-pointer">
                                    তেল/ফুয়েল খরচ অন্তর্ভুক্ত (Fuel Included)
                                </label>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">ড্রাইভারের নাম</label>
                                <input
                                    type="text"
                                    name="driver_name"
                                    placeholder="যেমন: মো: কামরুল হাসান"
                                    value={formData.driver_name}
                                    onChange={handleChange}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 text-xs font-medium"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">ড্রাইভারের ফোন নম্বর</label>
                                <input
                                    type="text"
                                    name="driver_contact"
                                    placeholder="01711-XXXXXX"
                                    value={formData.driver_contact}
                                    onChange={handleChange}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 text-xs font-medium"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Section 3: Rental Rates */}
                    <div className="space-y-4">
                        <h3 className="text-xs font-black text-cyan-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-2">
                            <FiDollarSign className="w-4 h-4 text-cyan-600" />
                            <span>ভাড়ার বিবরণ (Rental Costs & Rates)</span>
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">দৈনিক ভাড়া (৳) *</label>
                                <input
                                    type="number"
                                    name="rent_per_day"
                                    required
                                    placeholder="যেমন: 3500"
                                    value={formData.rent_per_day}
                                    onChange={handleChange}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 text-xs font-medium"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">প্রতি ঘণ্টা (৳)</label>
                                <input
                                    type="number"
                                    name="rent_per_hour"
                                    placeholder="যেমন: 400"
                                    value={formData.rent_per_hour}
                                    onChange={handleChange}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 text-xs font-medium"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">প্রতি কিমি (৳)</label>
                                <input
                                    type="number"
                                    name="rent_per_km"
                                    placeholder="যেমন: 25"
                                    value={formData.rent_per_km}
                                    onChange={handleChange}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 text-xs font-medium"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">অগ্রিম বুকিং টাকা (৳)</label>
                                <input
                                    type="number"
                                    name="advance_amount"
                                    placeholder="যেমন: 500"
                                    value={formData.advance_amount}
                                    onChange={handleChange}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 text-xs font-medium"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Section 4: Location & Description */}
                    <div className="space-y-4">
                        <h3 className="text-xs font-black text-cyan-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-2">
                            <FiMapPin className="w-4 h-4 text-cyan-600" />
                            <span>অবস্থান ও যোগাযোগের তথ্য</span>
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">বুকিং ফোন নম্বর *</label>
                                <input
                                    type="text"
                                    name="contact_number"
                                    required
                                    placeholder="01711-XXXXXX"
                                    value={formData.contact_number}
                                    onChange={handleChange}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 text-xs font-medium"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">উপজেলা *</label>
                                <select
                                    name="upazila"
                                    value={formData.upazila}
                                    onChange={handleChange}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 text-xs font-bold cursor-pointer"
                                >
                                    {UPAZILAS.map((up) => (
                                        <option key={up} value={up}>{up}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-xs font-bold text-slate-700 mb-1">গাড়ি পাওয়ার অবস্থান / ঠিকানা *</label>
                                <input
                                    type="text"
                                    name="address"
                                    required
                                    placeholder="যেমন: মডেল থানা মোড়, কালীতলা, দিনাজপুর সদর"
                                    value={formData.address}
                                    onChange={handleChange}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 text-xs font-medium"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">Latitude (অক্ষরেখা)</label>
                                <input
                                    type="number"
                                    step="any"
                                    name="latitude"
                                    placeholder="25.6279"
                                    value={formData.latitude}
                                    onChange={handleChange}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 text-xs font-medium"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">Longitude (দ্রাঘিমারেখা)</label>
                                <input
                                    type="number"
                                    step="any"
                                    name="longitude"
                                    placeholder="88.6332"
                                    value={formData.longitude}
                                    onChange={handleChange}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 text-xs font-medium"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">গাড়ির সুবিধা ও ট্রিপ শর্তাবলী</label>
                            <textarea
                                name="description"
                                rows={3}
                                placeholder="এসি সুবিধা, বিয়ে/অফিসিয়াল ট্যুর সুবিধা, দীর্ঘ দূরত্বের শর্তাবলী বিস্তারিত লিখুন..."
                                value={formData.description}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 text-xs font-medium"
                            />
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="pt-4 border-t border-slate-100 flex items-center justify-end space-x-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-5 py-2.5 rounded-xl text-slate-600 hover:bg-slate-100 text-xs font-extrabold transition-colors"
                        >
                            বাতিল
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="px-6 py-2.5 rounded-xl bg-slate-950 hover:bg-cyan-950 text-white text-xs font-extrabold shadow-md hover:shadow-lg transition-all disabled:opacity-50 flex items-center space-x-1.5"
                        >
                            {isSubmitting ? (
                                <span>জমা হচ্ছে...</span>
                            ) : (
                                <>
                                    <FiCheck className="w-4 h-4" />
                                    <span>সংরক্ষণ করুন</span>
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
