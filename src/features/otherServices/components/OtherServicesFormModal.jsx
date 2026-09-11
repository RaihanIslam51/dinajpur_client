'use client';
import React, { useState } from 'react';
import { FiX, FiUser, FiPhone, FiMapPin, FiBriefcase, FiDollarSign, FiFileText, FiTag } from 'react-icons/fi';

const UPAZILAS = [
    'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর', 'অনুলিপি'
];

const OTHER_SERVICE_TYPES = [
    'জেনারেটর ও ওয়াটার পাম্প/মোটর সার্ভিস',
    'সোলার, আইপিএস ও ব্যাটারি সল্যুশন',
    'গ্যাস চুলহা ও কিচেন অ্যাপ্লায়েন্স',
    'ওয়াটার পিউরিফায়ার ও আরও (RO) সার্ভিস',
    'ওয়াশিং মেশিন সার্ভিসিং',
    'লকস্মিথ ও চাবি মেকার',
    'সাউন্ড সিস্টেম ও কার ওয়াশার সার্ভিস',
    'অটোমোবাইল একসেসোরিজ ও অন্যান্য ইলেকট্রিক',
    'সেলাই মেশিন ও ইন্ডাষ্ট্রিয়াল ইক্যুইপমেন্ট',
    'হোম কিচেন ছোট ইলেকট্রনিক্স',
    'ফার্ম ও এগ্রো ইক্যুইপমেন্ট মেকানিক',
    'অন্যান্য বিশেষায়িত মেকানিক সেবা'
];

const OTHER_SPECIALTIES = [
    'ডিজেল ও পেট্রোল ক্যানোপি জেনারেটর সার্ভিসিং ও ওভারহোলিং',
    'বাসাবাড়ি ও সাবমার্সিবল ওয়াটার মোটর/পাম্প মেরামত ও কয়েল ওয়াইন্ডিং',
    'সোলার সিস্টেম ইনস্টলেশন, অন-গ্রিড/অফ-গ্রিড ইনভার্টার ফিক্স',
    'আইপিএস (IPS) ও সাইনওয়েভ ইনভার্টার বোর্ড মেকানিক্স',
    'এলপিজি ও অটো-ইগনিশন গ্যাস স্টোভ (Gas Stove) মেরামত',
    'মাইক্রোওয়েভ ওভেন (Microwave Oven) হিট প্রবলেম ও গ্লাস রিপ্লেসমেন্ট',
    'RO ওয়াটার ফিল্টার ইনস্টলেশন ও মেমব্রেন (Membrane) চেঞ্জ',
    'ফ্রন্ট লোড ও টপ লোড অটোমেটিক ওয়াশিং মেশিন মেরামত',
    'সব ধরনের ডিজিটাল লক, ডোর লক ও লকার মাস্টার চাবি মেকার'
];

export default function OtherServicesFormModal({ isOpen, onClose, onSubmit, isSubmitting }) {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        alternatePhone: '',
        serviceType: 'জেনারেটর ও ওয়াটার পাম্প/মোটর সার্ভিস',
        experienceYears: '',
        dailyWage: '',
        upazila: 'দিনাজপুর সদর',
        address: '',
        description: '',
        specialties: []
    });

    if (!isOpen) return null;

    const handleSpecialtyChange = (spec) => {
        setFormData(prev => {
            const exists = prev.specialties.includes(spec);
            if (exists) {
                return { ...prev, specialties: prev.specialties.filter(s => s !== spec) };
            } else {
                return { ...prev, specialties: [...prev.specialties, spec] };
            }
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({
            ...formData,
            experienceYears: Number(formData.experienceYears) || 0,
            dailyWage: Number(formData.dailyWage) || 0
        });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
            <div className="bg-white rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-100 my-8">
                
                {/* Modal Header */}
                <div className="relative bg-gradient-to-r from-emerald-900 via-teal-800 to-emerald-700 p-6 text-white rounded-t-3xl">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors"
                    >
                        <FiX className="w-5 h-5" />
                    </button>
                    <div className="space-y-1">
                        <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-white text-[11px] font-extrabold backdrop-blur-md inline-block">
                            🛠️ অন্যান্য সেবা নিবন্ধাকরণ
                        </span>
                        <h2 className="text-xl font-black text-white">সার্ভিস প্রোভাইডার হিসেবে যুক্ত হন</h2>
                        <p className="text-xs text-white/80 font-medium">
                            জেনারেটর, ওভেন, সোলার, ওয়াটার ফিল্টার, লকস্মিথসহ যেকোনো সার্ভিসের তথ্য জমা দিন
                        </p>
                    </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    
                    {/* Name */}
                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
                            <FiUser className="text-emerald-700" />
                            <span>আপনার নাম *</span>
                        </label>
                        <input
                            type="text"
                            required
                            placeholder="যেমন: মোঃ আজহারুল ইসলাম"
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
                        />
                    </div>

                    {/* Service Type Dropdown */}
                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
                            <FiTag className="text-emerald-700" />
                            <span>সার্ভিস ক্যাটাগরি / টাইপ *</span>
                        </label>
                        <select
                            value={formData.serviceType}
                            onChange={e => setFormData({ ...formData, serviceType: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 bg-white"
                        >
                            {OTHER_SERVICE_TYPES.map(st => (
                                <option key={st} value={st}>{st}</option>
                            ))}
                        </select>
                    </div>

                    {/* Phones */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
                                <FiPhone className="text-emerald-700" />
                                <span>মোবাইল নম্বর *</span>
                            </label>
                            <input
                                type="tel"
                                required
                                placeholder="01716-XXXXXX"
                                value={formData.phone}
                                onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
                                <FiPhone className="text-emerald-700" />
                                <span>বিকল্প মোবাইল (ঐচ্ছিক)</span>
                            </label>
                            <input
                                type="tel"
                                placeholder="01814-XXXXXX"
                                value={formData.alternatePhone}
                                onChange={e => setFormData({ ...formData, alternatePhone: e.target.value })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
                            />
                        </div>
                    </div>

                    {/* Experience & Wage */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
                                <FiBriefcase className="text-emerald-700" />
                                <span>অভিজ্ঞতা (বছর) *</span>
                            </label>
                            <input
                                type="number"
                                required
                                min="0"
                                placeholder="যেমন: 10"
                                value={formData.experienceYears}
                                onChange={e => setFormData({ ...formData, experienceYears: e.target.value })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
                                <FiDollarSign className="text-emerald-700" />
                                <span>সার্ভিস ভিজিট চার্জ (৳)</span>
                            </label>
                            <input
                                type="number"
                                min="0"
                                placeholder="যেমন: 500"
                                value={formData.dailyWage}
                                onChange={e => setFormData({ ...formData, dailyWage: e.target.value })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
                            />
                        </div>
                    </div>

                    {/* Upazila & Address */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
                                <FiMapPin className="text-emerald-700" />
                                <span>উপজেলা *</span>
                            </label>
                            <select
                                value={formData.upazila}
                                onChange={e => setFormData({ ...formData, upazila: e.target.value })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 bg-white"
                            >
                                {UPAZILAS.map(up => (
                                    <option key={up} value={up}>{up}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
                                <FiMapPin className="text-emerald-700" />
                                <span>ওয়ার্কশপের সঠিক ঠিকানা</span>
                            </label>
                            <input
                                type="text"
                                placeholder="যেমন: কেবি রোড, দিনাজপুর সদর"
                                value={formData.address}
                                onChange={e => setFormData({ ...formData, address: e.target.value })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
                            />
                        </div>
                    </div>

                    {/* Specialties Checkboxes */}
                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1.5 flex items-center space-x-1">
                            <FiBriefcase className="text-emerald-700" />
                            <span>কাজের অভিজ্ঞতা ও দক্ষতার ক্ষেত্র সিলেক্ট করুন</span>
                        </label>
                        <div className="grid grid-cols-1 gap-1.5 max-h-40 overflow-y-auto p-2 bg-gray-50 rounded-xl border border-gray-200">
                            {OTHER_SPECIALTIES.map((spec) => {
                                const checked = formData.specialties.includes(spec);
                                return (
                                    <label key={spec} className="flex items-center space-x-2 text-xs font-medium text-gray-700 cursor-pointer hover:bg-gray-100 p-1.5 rounded-lg">
                                        <input
                                            type="checkbox"
                                            checked={checked}
                                            onChange={() => handleSpecialtyChange(spec)}
                                            className="rounded text-emerald-600 focus:ring-emerald-500"
                                        />
                                        <span>{spec}</span>
                                    </label>
                                );
                            })}
                        </div>
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
                            <FiFileText className="text-emerald-700" />
                            <span>আপনার সেবার বিস্তারিত বিবরণ</span>
                        </label>
                        <textarea
                            rows={3}
                            placeholder="যেমন: কারখানার জেনারেটর, বাসা ও অটো-পাম্প ওভারহোলিং ও মোটর কয়েল রিওয়াইন্ডিং করি..."
                            value={formData.description}
                            onChange={e => setFormData({ ...formData, description: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
                        />
                    </div>

                    {/* Submit Button */}
                    <div className="pt-3">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full py-3.5 px-4 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs shadow-md hover:shadow-lg transition-all disabled:opacity-50"
                        >
                            {isSubmitting ? 'জমা হচ্ছে...' : 'নিবন্ধন আবেদন পাঠান'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
