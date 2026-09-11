'use client';
import React, { useState } from 'react';
import { FiX, FiCheckCircle } from 'react-icons/fi';

const UPAZILAS = [
    'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const SERVICE_TYPES = [
    'বিয়ের তোরণ & পিঁড়ি আলপনা',
    'পহেলা বৈশাখ & শুভ নববর্ষ আলপনা',
    'মঞ্চ & ফ্লোর ট্র্যাডিশনাল আলপনা',
    'দেয়াল চিত্র & অ্যাক্রিলিক মোটিফ'
];

const SPECIALTY_OPTIONS = [
    'ঐতিহ্যবাহী মেঝের চক্র আলপনা',
    'গায়ে হলুদ পিঁড়ি ও ডালা আর্ট',
    'ওয়াটারপ্রুফ অ্যাক্রিলিক আলপনা',
    'পহেলা বৈশাখের বড় ক্যানভাস আর্ট',
    'রেস্টুরেন্ট ও কফি শপ দেয়ালচিত্র',
    'পূজা ও সাংস্কৃতিক উৎসব ডেকোর'
];

export default function AlponaArtistFormModal({ isOpen, onClose, onSubmit, isSubmitting }) {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        alternatePhone: '',
        serviceType: 'বিয়ের তোরণ & পিঁড়ি আলপনা',
        experienceYears: 5,
        dailyWage: '',
        upazila: 'দিনাজপুর সদর',
        address: '',
        description: '',
        specialties: []
    });

    if (!isOpen) return null;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSpecialtyToggle = (item) => {
        setFormData(prev => {
            const current = prev.specialties || [];
            if (current.includes(item)) {
                return { ...prev, specialties: current.filter(i => i !== item) };
            } else {
                return { ...prev, specialties: [...current, item] };
            }
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
            <div 
                className="bg-white w-full max-w-xl rounded-3xl shadow-2xl overflow-hidden border border-gray-100 flex flex-col max-h-[90vh]"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="bg-gradient-to-r from-rose-950 via-pink-950 to-pink-900 text-white p-6 relative">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full backdrop-blur-md transition-colors"
                    >
                        <FiX className="w-5 h-5" />
                    </button>
                    <h2 className="text-lg sm:text-xl font-black">আলপনা শিল্পী হিসেবে যুক্ত হন</h2>
                    <p className="text-xs text-rose-200 mt-1 font-medium">
                        দিনাজপুর স্মার্ট সিটি প্ল্যাটফর্মে আপনার আলপনা ও দেয়ালচিত্র সার্ভিস বিনামূল্যে রেজিস্টার করুন।
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto flex-1 text-gray-800 text-xs">
                    <div>
                        <label className="block font-bold text-gray-700 mb-1">শিল্পী বা প্রতিষ্ঠানের নাম *</label>
                        <input
                            type="text"
                            name="name"
                            required
                            placeholder="যেমন: রঙতুলি আলপনা স্টুডিও"
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-rose-500 font-semibold"
                        />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block font-bold text-gray-700 mb-1">মোবাইল নম্বর *</label>
                            <input
                                type="tel"
                                name="phone"
                                required
                                placeholder="01711-XXXXXX"
                                value={formData.phone}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-rose-500 font-semibold"
                            />
                        </div>
                        <div>
                            <label className="block font-bold text-gray-700 mb-1">বিকল্প মোবাইল (ঐচ্ছিক)</label>
                            <input
                                type="tel"
                                name="alternatePhone"
                                placeholder="01811-XXXXXX"
                                value={formData.alternatePhone}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-rose-500 font-semibold"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block font-bold text-gray-700 mb-1">প্রধান সার্ভিস ক্যাটাগরি</label>
                            <select
                                name="serviceType"
                                value={formData.serviceType}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-rose-500 font-bold bg-white cursor-pointer"
                            >
                                {SERVICE_TYPES.map(st => (
                                    <option key={st} value={st}>{st}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block font-bold text-gray-700 mb-1">উপজেলা নির্বাচন করুন *</label>
                            <select
                                name="upazila"
                                value={formData.upazila}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-rose-500 font-bold bg-white cursor-pointer"
                            >
                                {UPAZILAS.map(u => (
                                    <option key={u} value={u}>{u}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block font-bold text-gray-700 mb-1">অভিজ্ঞতার বছর</label>
                            <input
                                type="number"
                                name="experienceYears"
                                min="0"
                                max="50"
                                value={formData.experienceYears}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-rose-500 font-semibold"
                            />
                        </div>
                        <div>
                            <label className="block font-bold text-gray-700 mb-1">সার্ভিস ফি (৳ শুরু/অনুষ্ঠান)</label>
                            <input
                                type="number"
                                name="dailyWage"
                                placeholder="যেমন: 3500"
                                value={formData.dailyWage}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-rose-500 font-semibold"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block font-bold text-gray-700 mb-1">বিস্তারিত ঠিকানা *</label>
                        <input
                            type="text"
                            name="address"
                            required
                            placeholder="যেমন: চারুকলা গলি, সুইহারী, দিনাজপুর সদর"
                            value={formData.address}
                            onChange={handleChange}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-rose-500 font-semibold"
                        />
                    </div>

                    <div>
                        <label className="block font-bold text-gray-700 mb-1">বিশেষ সেবা ও মোটিফ (টিক দিন)</label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1">
                            {SPECIALTY_OPTIONS.map((item) => {
                                const isChecked = formData.specialties.includes(item);
                                return (
                                    <button
                                        type="button"
                                        key={item}
                                        onClick={() => handleSpecialtyToggle(item)}
                                        className={`flex items-center space-x-2 p-2 rounded-xl text-left border transition-all ${
                                            isChecked 
                                                ? 'bg-rose-50 border-rose-300 text-rose-900 font-bold' 
                                                : 'bg-gray-50 border-gray-200 text-gray-700 font-medium hover:bg-gray-100'
                                        }`}
                                    >
                                        <FiCheckCircle className={`w-4 h-4 flex-shrink-0 ${isChecked ? 'text-rose-600' : 'text-gray-300'}`} />
                                        <span className="text-[11px]">{item}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <div>
                        <label className="block font-bold text-gray-700 mb-1">সংক্ষিপ্ত বিবরণ</label>
                        <textarea
                            name="description"
                            rows={3}
                            placeholder="আপনার আর্ট টিম ও বিশেষত্ব সম্পর্কে লিখুন..."
                            value={formData.description}
                            onChange={handleChange}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-rose-500 font-medium"
                        />
                    </div>

                    <div className="pt-3 border-t border-gray-100 flex items-center justify-end space-x-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-5 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold"
                        >
                            বাতিল
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="px-6 py-2.5 rounded-xl bg-rose-800 hover:bg-rose-900 text-white font-extrabold shadow-md disabled:opacity-50"
                        >
                            {isSubmitting ? 'জমা দেওয়া হচ্ছে...' : 'আবেদন জমা দিন'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
