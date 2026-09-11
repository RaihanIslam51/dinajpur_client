'use client';

import React, { useState } from 'react';
import { FiX, FiTruck, FiPhone, FiMapPin, FiDollarSign, FiUser, FiShield, FiInfo, FiImage, FiNavigation, FiCheck } from 'react-icons/fi';

const UPAZILAS = [
    'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const AMBULANCE_TYPES = [
    'আইসিইউ অ্যাম্বুলেন্স',
    'এসি অ্যাম্বুলেন্স',
    'নন-এসি অ্যাম্বুলেন্স',
    'ফ্রিজিং অ্যাম্বুলেন্স'
];

export default function AmbulanceFormModal({ isOpen, onClose, onSubmit, isSubmitting }) {
    const [formData, setFormData] = useState({
        vehicle_name: '',
        brand: '',
        model: '',
        registration_no: '',
        with_driver: true,
        driver_name: '',
        driver_contact: '',
        rent_per_day: '',
        rent_per_km: '',
        rent_per_hour: '',
        advance_amount: '',
        address: '',
        upazila: 'দিনাজপুর সদর',
        latitude: '',
        longitude: '',
        contact_number: '',
        photo: '',
        subcategory: 'আইসিইউ অ্যাম্বুলেন্স',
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
            rent_per_km: formData.rent_per_km ? Number(formData.rent_per_km) : null,
            rent_per_hour: formData.rent_per_hour ? Number(formData.rent_per_hour) : null,
            advance_amount: formData.advance_amount ? Number(formData.advance_amount) : null,
            latitude: formData.latitude ? Number(formData.latitude) : null,
            longitude: formData.longitude ? Number(formData.longitude) : null,
            serviceType: formData.subcategory,
        };
        onSubmit(payload);
    };

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl border border-slate-100 overflow-hidden my-8 transform transition-all">
                {/* Header */}
                <div className="bg-gradient-to-r from-slate-950 via-rose-950 to-red-900 text-white p-6 relative">
                    <button
                        onClick={onClose}
                        className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                    >
                        <FiX className="w-5 h-5" />
                    </button>
                    <div className="flex items-center space-x-3">
                        <div className="p-3 bg-red-500/20 rounded-2xl border border-red-400/30">
                            <FiTruck className="w-6 h-6 text-red-300" />
                        </div>
                        <div>
                            <h2 className="text-xl font-extrabold tracking-tight">জরুরি অ্যাম্বুলেন্স সেবার তথ্য যোগ করুন</h2>
                            <p className="text-xs text-red-200 mt-0.5">গাড়ি, ড্রাইভার, ভাড়ার হার ও লোকেশন তথ্য এনট্রি করুন</p>
                        </div>
                    </div>
                </div>

                {/* Form Body */}
                <form onSubmit={handleSubmit} className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
                    {/* Section 1: Vehicle Basic Info */}
                    <div className="space-y-4">
                        <h3 className="text-xs font-black text-rose-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-2">
                            <FiTruck className="w-4 h-4 text-rose-600" />
                            <span>অ্যাম্বুলেন্স ও যানবাহনের তথ্য</span>
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">গাড়ির / সেবার নাম *</label>
                                <input
                                    type="text"
                                    name="vehicle_name"
                                    required
                                    placeholder="যেমন: দিনাজপুর জেনারেল হাসপাতাল আইসিইউ অ্যাম্বুলেন্স"
                                    value={formData.vehicle_name}
                                    onChange={handleChange}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500 text-xs font-medium"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">অ্যাম্বুলেন্সের ধরন *</label>
                                <select
                                    name="subcategory"
                                    value={formData.subcategory}
                                    onChange={handleChange}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500 text-xs font-bold cursor-pointer"
                                >
                                    {AMBULANCE_TYPES.map((type) => (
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
                                    placeholder="যেমন: Toyota, Nissan, Hyundai"
                                    value={formData.brand}
                                    onChange={handleChange}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500 text-xs font-medium"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">মডেল / স্পেসিফিকেশন *</label>
                                <input
                                    type="text"
                                    name="model"
                                    required
                                    placeholder="যেমন: HiAce High Roof ICU Ambulance"
                                    value={formData.model}
                                    onChange={handleChange}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500 text-xs font-medium"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">রেজিস্ট্রেশন নম্বর *</label>
                                <input
                                    type="text"
                                    name="registration_no"
                                    required
                                    placeholder="যেমন: দিনাজপুর-ছ ১১-২৪৫৬"
                                    value={formData.registration_no}
                                    onChange={handleChange}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500 text-xs font-medium"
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
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500 text-xs font-medium"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Section 2: Driver Info */}
                    <div className="space-y-4">
                        <h3 className="text-xs font-black text-rose-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-2">
                            <FiUser className="w-4 h-4 text-rose-600" />
                            <span>ড্রাইভার তথ্য (Driver Details)</span>
                        </h3>

                        <div className="flex items-center space-x-2 bg-rose-50 p-3 rounded-2xl border border-rose-100">
                            <input
                                type="checkbox"
                                id="with_driver"
                                name="with_driver"
                                checked={formData.with_driver}
                                onChange={handleChange}
                                className="w-4 h-4 text-rose-600 rounded focus:ring-rose-500 cursor-pointer"
                            />
                            <label htmlFor="with_driver" className="text-xs font-extrabold text-slate-800 cursor-pointer">
                                ড্রাইভার সহ সেবা প্রদান করা হয় (With Driver)
                            </label>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">ড্রাইভারের নাম</label>
                                <input
                                    type="text"
                                    name="driver_name"
                                    placeholder="যেমন: মো: রফিকুল ইসলাম"
                                    value={formData.driver_name}
                                    onChange={handleChange}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500 text-xs font-medium"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">ড্রাইভারের মোবাইল নম্বর</label>
                                <input
                                    type="text"
                                    name="driver_contact"
                                    placeholder="01711-XXXXXX"
                                    value={formData.driver_contact}
                                    onChange={handleChange}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500 text-xs font-medium"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Section 3: Rental Rates */}
                    <div className="space-y-4">
                        <h3 className="text-xs font-black text-rose-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-2">
                            <FiDollarSign className="w-4 h-4 text-rose-600" />
                            <span>ভাড়ার বিবরণ ও হার (Rental Rates & Costs)</span>
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">দৈনিক ভাড়া (৳) *</label>
                                <input
                                    type="number"
                                    name="rent_per_day"
                                    required
                                    placeholder="যেমন: 4500"
                                    value={formData.rent_per_day}
                                    onChange={handleChange}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500 text-xs font-medium"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">প্রতি কিমি ভাড়া (৳)</label>
                                <input
                                    type="number"
                                    name="rent_per_km"
                                    placeholder="যেমন: 35"
                                    value={formData.rent_per_km}
                                    onChange={handleChange}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500 text-xs font-medium"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">প্রতি ঘণ্টা ভাড়া (৳)</label>
                                <input
                                    type="number"
                                    name="rent_per_hour"
                                    placeholder="যেমন: 500"
                                    value={formData.rent_per_hour}
                                    onChange={handleChange}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500 text-xs font-medium"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">অগ্রিম টাকা (৳)</label>
                                <input
                                    type="number"
                                    name="advance_amount"
                                    placeholder="যেমন: 1000"
                                    value={formData.advance_amount}
                                    onChange={handleChange}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500 text-xs font-medium"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Section 4: Location & Contact */}
                    <div className="space-y-4">
                        <h3 className="text-xs font-black text-rose-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-2">
                            <FiMapPin className="w-4 h-4 text-rose-600" />
                            <span>অবস্থান ও যোগাযোগের তথ্য</span>
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">জরুরি কল / বুকিং নম্বর *</label>
                                <input
                                    type="text"
                                    name="contact_number"
                                    required
                                    placeholder="01711-XXXXXX"
                                    value={formData.contact_number}
                                    onChange={handleChange}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500 text-xs font-medium"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">উপজেলা *</label>
                                <select
                                    name="upazila"
                                    value={formData.upazila}
                                    onChange={handleChange}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500 text-xs font-bold cursor-pointer"
                                >
                                    {UPAZILAS.map((up) => (
                                        <option key={up} value={up}>{up}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-xs font-bold text-slate-700 mb-1">গাড়ি কোথায় পাওয়া যাবে (ঠিকানা) *</label>
                                <input
                                    type="text"
                                    name="address"
                                    required
                                    placeholder="যেমন: ২৫০ শয্যা জেনারেল হাসপাতাল প্রাঙ্গণ, দিনাজপুর সদর"
                                    value={formData.address}
                                    onChange={handleChange}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500 text-xs font-medium"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">Latitude (অক্ষরেখা)</label>
                                <input
                                    type="number"
                                    step="any"
                                    name="latitude"
                                    placeholder="যেমন: 25.6245"
                                    value={formData.latitude}
                                    onChange={handleChange}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500 text-xs font-medium"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">Longitude (দ্রাঘিমারেখা)</label>
                                <input
                                    type="number"
                                    step="any"
                                    name="longitude"
                                    placeholder="যেমন: 88.6385"
                                    value={formData.longitude}
                                    onChange={handleChange}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500 text-xs font-medium"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">অ্যাম্বুলেন্সের বিস্তারিত বিবরণ</label>
                            <textarea
                                name="description"
                                rows={3}
                                placeholder="অক্সিজেন সুবিধা, ভেন্টিলেটর, কার্ডিয়াক মনিটর বা সার্ভিস কন্ডিশন বিস্তারিত লিখুন..."
                                value={formData.description}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500 text-xs font-medium"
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
                            className="px-6 py-2.5 rounded-xl bg-slate-950 hover:bg-rose-950 text-white text-xs font-extrabold shadow-md hover:shadow-lg transition-all disabled:opacity-50 flex items-center space-x-1.5"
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
