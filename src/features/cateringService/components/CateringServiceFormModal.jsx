'use client';
import React, { useState } from 'react';
import { FiX, FiUser, FiPhone, FiMapPin, FiBriefcase, FiDollarSign, FiFileText, FiCoffee } from 'react-icons/fi';

const UPAZILAS = [
    'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর', 'অনুলিপি'
];

const CATERING_TYPES = [
    'বিয়ে, গায়ে হলুদ ও করপোরেট বুফে',
    'ঐতিহ্যবাহী মেজবান ও সামাজিক অনুষ্ঠান',
    'বিয়ে, জন্মদিন ও পারিবারিক আপ্যায়ন',
    'করপোরেট লাঞ্চ, সেমিনার ও অফিসিয়াল ইভেন্ট',
    'ডেজার্ট, মিষ্টি ও স্পেশাল বোরহানি স্টল',
    'শাহী বিরিয়ানি ও কাচ্চি স্পেশাল',
    'সম্পূর্ণ ইভেন্ট ও ক্যাটারিং প্যাকেজ',
    'পারিবারিক ও পিকনিক ক্যাটারিং'
];

const CATERING_SPECIALTIES = [
    'দম কাচ্চি বিরিয়ানি, খাসির রেজালা ও শাহী বোরহানি এক্সপার্ট',
    'বিয়ে, আকিকা, খাৎনা ও করপোরেট মিটিংয়ে সর্বাধুনিক বুফে সেটআপ',
    '১০০০ থেকে ৫০০০ মানুষের নিখুঁত রান্না ও ওয়েটার ম্যানেজমেন্ট',
    'চাটগাঁই মেজবানি গরুর মাংস, নলার ঝোল ও চনার ডাল',
    'মোরগ পোলাও, বিফ ভুনা ও স্পেশাল চিকেন রোস্ট',
    'অফিসিয়াল সেমিনার, ওয়ার্কশপ ও বার্ষিক সাধারণ সভা (AGM) লাঞ্চ বক্স',
    'দিনাজপুরের ঐতিহ্যবাহী পাপড় মিষ্টি, কাঁচাগোল্লা ও মিষ্টি দই',
    'শীতকালীন হাঁসের মাংস ভুনা ও চালের আটার রুটি'
];

export default function CateringServiceFormModal({ isOpen, onClose, onSubmit, isSubmitting }) {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        alternatePhone: '',
        cateringType: 'বিয়ে, গায়ে হলুদ ও করপোরেট বুফে',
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
                <div className="relative bg-gradient-to-r from-amber-900 via-orange-800 to-amber-700 p-6 text-white rounded-t-3xl">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors"
                    >
                        <FiX className="w-5 h-5" />
                    </button>
                    <div className="space-y-1">
                        <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-white text-[11px] font-extrabold backdrop-blur-md inline-block">
                            👨‍🍳 ক্যাটারিং ও বাবুর্চি নিবন্ধন
                        </span>
                        <h2 className="text-xl font-black text-white">ক্যাটারিং সার্ভিস প্রোভাইডার হিসেবে যুক্ত হন</h2>
                        <p className="text-xs text-white/80 font-medium">
                            বিয়ে, সামাজিক অনুষ্ঠান, সেমিনার ও পিকনিকের ক্যাটারিং সার্ভিস তালিকাভুক্ত করুন
                        </p>
                    </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    
                    {/* Name */}
                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
                            <FiUser className="text-amber-700" />
                            <span>ক্যাটারিং / বাবুর্চির নাম *</span>
                        </label>
                        <input
                            type="text"
                            required
                            placeholder="যেমন: শাহজাহান বাবুর্চি ও রয়্যাল ক্যাটারিং"
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600"
                        />
                    </div>

                    {/* Catering Type Dropdown */}
                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
                            <FiCoffee className="text-amber-700" />
                            <span>ক্যাটারিং ইভেন্ট ক্যাটাগরি *</span>
                        </label>
                        <select
                            value={formData.cateringType}
                            onChange={e => setFormData({ ...formData, cateringType: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 bg-white"
                        >
                            {CATERING_TYPES.map(st => (
                                <option key={st} value={st}>{st}</option>
                            ))}
                        </select>
                    </div>

                    {/* Phones */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
                                <FiPhone className="text-amber-700" />
                                <span>মোবাইল নম্বর *</span>
                            </label>
                            <input
                                type="tel"
                                required
                                placeholder="01717-XXXXXX"
                                value={formData.phone}
                                onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
                                <FiPhone className="text-amber-700" />
                                <span>বিকল্প মোবাইল (ঐচ্ছিক)</span>
                            </label>
                            <input
                                type="tel"
                                placeholder="01815-XXXXXX"
                                value={formData.alternatePhone}
                                onChange={e => setFormData({ ...formData, alternatePhone: e.target.value })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600"
                            />
                        </div>
                    </div>

                    {/* Experience & Wage */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
                                <FiBriefcase className="text-amber-700" />
                                <span>অভিজ্ঞতা (বছর) *</span>
                            </label>
                            <input
                                type="number"
                                required
                                min="0"
                                placeholder="যেমন: 15"
                                value={formData.experienceYears}
                                onChange={e => setFormData({ ...formData, experienceYears: e.target.value })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
                                <FiDollarSign className="text-amber-700" />
                                <span>আনুমানিক রেট (৳ / জন প্রতি)</span>
                            </label>
                            <input
                                type="number"
                                min="0"
                                placeholder="যেমন: 350"
                                value={formData.dailyWage}
                                onChange={e => setFormData({ ...formData, dailyWage: e.target.value })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600"
                            />
                        </div>
                    </div>

                    {/* Upazila & Address */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
                                <FiMapPin className="text-amber-700" />
                                <span>উপজেলা *</span>
                            </label>
                            <select
                                value={formData.upazila}
                                onChange={e => setFormData({ ...formData, upazila: e.target.value })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 bg-white"
                            >
                                {UPAZILAS.map(up => (
                                    <option key={up} value={up}>{up}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
                                <FiMapPin className="text-amber-700" />
                                <span>কিচেন হাউসের সঠিক ঠিকানা</span>
                            </label>
                            <input
                                type="text"
                                placeholder="যেমন: সুইহারী, দিনাজপুর সদর"
                                value={formData.address}
                                onChange={e => setFormData({ ...formData, address: e.target.value })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600"
                            />
                        </div>
                    </div>

                    {/* Specialties Checkboxes */}
                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1.5 flex items-center space-x-1">
                            <FiBriefcase className="text-amber-700" />
                            <span>বিশেষ রান্না ও ক্যাটারিং দক্ষতা সিলেক্ট করুন</span>
                        </label>
                        <div className="grid grid-cols-1 gap-1.5 max-h-40 overflow-y-auto p-2 bg-gray-50 rounded-xl border border-gray-200">
                            {CATERING_SPECIALTIES.map((spec) => {
                                const checked = formData.specialties.includes(spec);
                                return (
                                    <label key={spec} className="flex items-center space-x-2 text-xs font-medium text-gray-700 cursor-pointer hover:bg-gray-100 p-1.5 rounded-lg">
                                        <input
                                            type="checkbox"
                                            checked={checked}
                                            onChange={() => handleSpecialtyChange(spec)}
                                            className="rounded text-amber-600 focus:ring-amber-500"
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
                            <FiFileText className="text-amber-700" />
                            <span>আপনার সার্ভিস ও টিম সম্পর্কে বিস্তারিত বিবরণ</span>
                        </label>
                        <textarea
                            rows={3}
                            placeholder="যেমন: বিয়ে, গায়ে হলুদ ও করপোরেট ইভেন্টে শাহী কাচ্চি, রেজালা ও বুফে রান্নার ১৮ বছরের অভিজ্ঞতা..."
                            value={formData.description}
                            onChange={e => setFormData({ ...formData, description: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600"
                        />
                    </div>

                    {/* Submit Button */}
                    <div className="pt-3">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full py-3.5 px-4 rounded-2xl bg-amber-800 hover:bg-amber-900 text-white font-extrabold text-xs shadow-md hover:shadow-lg transition-all disabled:opacity-50"
                        >
                            {isSubmitting ? 'জমা হচ্ছে...' : 'নিবন্ধন আবেদন পাঠান'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
