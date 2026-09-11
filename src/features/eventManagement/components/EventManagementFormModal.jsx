'use client';
import React, { useState } from 'react';
import { FiX, FiUser, FiPhone, FiMapPin, FiBriefcase, FiDollarSign, FiFileText, FiCalendar } from 'react-icons/fi';

const UPAZILAS = [
    'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর', 'অনুলিপি'
];

const EVENT_TYPES = [
    'ওয়েডিং ও সার্বিক ইভেন্ট ডেকোরেশন',
    'বার্থডে পার্টি ও ফ্যামিলি মেলা',
    'করপোরেট সেমিনার ও প্রদর্শনী',
    'গায়ে হলুদ ও প্রি-ওয়েডিং ইভেন্ট',
    'সামাজিক মেলা, পূজা ও ওয়াজ মাহফিল',
    'ওয়েডিং ফ্লাওয়ার ও এন্ট্রি গেট',
    'কনসার্ট, মেলা ও মিউজিক্যাল ইভেন্ট',
    'পিকনিক, শিক্ষা সফর ও নাইট ক্যাম্পিং'
];

const EVENT_SPECIALTIES = [
    'বিয়ে ও গায়ে হলুদের রাজকীয় লাইভ ফ্লাওয়ার স্টেজ ডেকোরেশন',
    'এলইডি ওয়্যারলেস অ্যাম্বিয়েন্ট লাইটিং ও থিমিক এন্ট্রি গেট',
    'ভিআইপি ওয়েটার সার্ভিস ও সম্পূর্ণ ইভেন্ট প্ল্যানিং',
    'বাচ্চাদের বার্থডে ৩ডি বেলুন আর্ট ও থিম প্যান্ডেল',
    'সরকারি ও বেসরকারী সেমিনার, এজিএম ও মেলা প্যাভিলিয়ন',
    'এলইডি ভিডিও ওয়ালের (LED Video Wall) ও প্রফেশনাল সাউন্ড স্টেজ',
    'গায়ে হলুদের দেশীয় ট্র্যাডিশনাল বাঁশ ও গাঁদা ফুল স্টেজ',
    'বিশাল সামিয়ানা প্যান্ডেল, চেয়ার-টেবিল ও সোফা ভাড়া'
];

export default function EventManagementFormModal({ isOpen, onClose, onSubmit, isSubmitting }) {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        alternatePhone: '',
        eventType: 'ওয়েডিং ও সার্বিক ইভেন্ট ডেকোরেশন',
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
                <div className="relative bg-gradient-to-r from-rose-900 via-pink-800 to-rose-700 p-6 text-white rounded-t-3xl">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors"
                    >
                        <FiX className="w-5 h-5" />
                    </button>
                    <div className="space-y-1">
                        <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-white text-[11px] font-extrabold backdrop-blur-md inline-block">
                            🎉 ইভেন্ট প্ল্যানার নিবন্ধন
                        </span>
                        <h2 className="text-xl font-black text-white">ইভেন্ট ম্যানেজমেন্ট প্রতিষ্ঠান হিসেবে যুক্ত হন</h2>
                        <p className="text-xs text-white/80 font-medium">
                            বিয়ে, সামাজিক ও কর্পোরেট ইভেন্ট ডেকোরেশন সার্ভিস তালিকাভুক্ত করুন
                        </p>
                    </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    
                    {/* Name */}
                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
                            <FiUser className="text-rose-700" />
                            <span>ইভেন্ট এজেন্সির নাম *</span>
                        </label>
                        <input
                            type="text"
                            required
                            placeholder="যেমন: রয়্যাল উৎসব ইভেন্ট ম্যানেজমেন্ট"
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-rose-600 focus:ring-1 focus:ring-rose-600"
                        />
                    </div>

                    {/* Event Type Dropdown */}
                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
                            <FiCalendar className="text-rose-700" />
                            <span>ইভেন্ট টাইপ / ক্যাটাগরি *</span>
                        </label>
                        <select
                            value={formData.eventType}
                            onChange={e => setFormData({ ...formData, eventType: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-rose-600 focus:ring-1 focus:ring-rose-600 bg-white"
                        >
                            {EVENT_TYPES.map(st => (
                                <option key={st} value={st}>{st}</option>
                            ))}
                        </select>
                    </div>

                    {/* Phones */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
                                <FiPhone className="text-rose-700" />
                                <span>মোবাইল নম্বর *</span>
                            </label>
                            <input
                                type="tel"
                                required
                                placeholder="01719-XXXXXX"
                                value={formData.phone}
                                onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-rose-600 focus:ring-1 focus:ring-rose-600"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
                                <FiPhone className="text-rose-700" />
                                <span>বিকল্প মোবাইল (ঐচ্ছিক)</span>
                            </label>
                            <input
                                type="tel"
                                placeholder="01817-XXXXXX"
                                value={formData.alternatePhone}
                                onChange={e => setFormData({ ...formData, alternatePhone: e.target.value })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-rose-600 focus:ring-1 focus:ring-rose-600"
                            />
                        </div>
                    </div>

                    {/* Experience & Wage */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
                                <FiBriefcase className="text-rose-700" />
                                <span>অভিজ্ঞতা (বছর) *</span>
                            </label>
                            <input
                                type="number"
                                required
                                min="0"
                                placeholder="যেমন: 10"
                                value={formData.experienceYears}
                                onChange={e => setFormData({ ...formData, experienceYears: e.target.value })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-rose-600 focus:ring-1 focus:ring-rose-600"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
                                <FiDollarSign className="text-rose-700" />
                                <span>শুরু থেকে প্যাকেজ বাজেট (৳)</span>
                            </label>
                            <input
                                type="number"
                                min="0"
                                placeholder="যেমন: 15000"
                                value={formData.dailyWage}
                                onChange={e => setFormData({ ...formData, dailyWage: e.target.value })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-rose-600 focus:ring-1 focus:ring-rose-600"
                            />
                        </div>
                    </div>

                    {/* Upazila & Address */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
                                <FiMapPin className="text-rose-700" />
                                <span>উপজেলা *</span>
                            </label>
                            <select
                                value={formData.upazila}
                                onChange={e => setFormData({ ...formData, upazila: e.target.value })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-rose-600 focus:ring-1 focus:ring-rose-600 bg-white"
                            >
                                {UPAZILAS.map(up => (
                                    <option key={up} value={up}>{up}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
                                <FiMapPin className="text-rose-700" />
                                <span>অফিসের সঠিক ঠিকানা</span>
                            </label>
                            <input
                                type="text"
                                placeholder="যেমন: কেবি রোড, দিনাজপুর সদর"
                                value={formData.address}
                                onChange={e => setFormData({ ...formData, address: e.target.value })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-rose-600 focus:ring-1 focus:ring-rose-600"
                            />
                        </div>
                    </div>

                    {/* Specialties Checkboxes */}
                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1.5 flex items-center space-x-1">
                            <FiBriefcase className="text-rose-700" />
                            <span>ইভেন্ট সাজসজ্জা ও প্ল্যানিংয়ের সুবিধা সিলেক্ট করুন</span>
                        </label>
                        <div className="grid grid-cols-1 gap-1.5 max-h-40 overflow-y-auto p-2 bg-gray-50 rounded-xl border border-gray-200">
                            {EVENT_SPECIALTIES.map((spec) => {
                                const checked = formData.specialties.includes(spec);
                                return (
                                    <label key={spec} className="flex items-center space-x-2 text-xs font-medium text-gray-700 cursor-pointer hover:bg-gray-100 p-1.5 rounded-lg">
                                        <input
                                            type="checkbox"
                                            checked={checked}
                                            onChange={() => handleSpecialtyChange(spec)}
                                            className="rounded text-rose-600 focus:ring-rose-500"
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
                            <FiFileText className="text-rose-700" />
                            <span>আপনার সার্ভিস ও টিম সম্পর্কে বিস্তারিত বিবরণ</span>
                        </label>
                        <textarea
                            rows={3}
                            placeholder="যেমন: বিয়ে, আকিকা, গায়ে হলুদ ও করপোরেট ইভেন্টে লাইভ ফ্লাওয়ার স্টেজ ও এলইডি লাইটিংয়ের ১২ বছরের অভিজ্ঞতা..."
                            value={formData.description}
                            onChange={e => setFormData({ ...formData, description: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-rose-600 focus:ring-1 focus:ring-rose-600"
                        />
                    </div>

                    {/* Submit Button */}
                    <div className="pt-3">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full py-3.5 px-4 rounded-2xl bg-rose-800 hover:bg-rose-900 text-white font-extrabold text-xs shadow-md hover:shadow-lg transition-all disabled:opacity-50"
                        >
                            {isSubmitting ? 'জমা হচ্ছে...' : 'নিবন্ধন আবেদন পাঠান'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
