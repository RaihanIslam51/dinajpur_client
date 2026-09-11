'use client';
import React, { useState } from 'react';
import { FiX, FiUser, FiPhone, FiMapPin, FiBriefcase, FiDollarSign, FiFileText, FiCamera } from 'react-icons/fi';

const UPAZILAS = [
    'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর', 'অনুলিপি'
];

const PHOTOGRAPHY_TYPES = [
    'ওয়েডিং ও সিনেমাটিক ভিডিওগ্রাফি',
    'বার্থডে, বেবি শুট ও পোর্ট্রেট',
    'প্রোডাক্ট ও মডেল ক্যাটালগ শুট',
    'করপোরেট ইভেন্ট ও ডকুমেন্টারি',
    'প্রি-ওয়েডিং ও আউটডোর শুট',
    'ফ্যাশন পোর্ট্রেট ও ব্রাইডাল লুক',
    'সিনেমাটিক ড্রোন ও শর্ট ভিডিও'
];

const PHOTOGRAPHY_SPECIALTIES = [
    'ওয়েডিং ক্যানডিড ফটোশুট ও গায়ে হলুদ সিনেমাটিক ভিডিও',
    '৪কে ড্রোন (4K Drone) অ্যারিয়েল কভারেজ ও হাইলাইটস ফিল্ম',
    'প্রি-ওয়েডিং ও পোস্ট-ওয়েডিং আউটডোর ফটোশুট',
    'নিউবর্ন ও কিউট বেবি পোর্ট্রেট শুট উইথ থিম সেটআপ',
    'অনলাইন ই-কমার্স ও ফেসবুক পেজ প্রোডাক্ট ফটোশুট',
    'অফিসিয়াল সেমিনার, এজিএম ও ওয়ার্কশপ কভারেজ',
    'পার্লার ব্রাইডাল মেকআপ ও কনে ফটোশুট',
    'ইনস্টাগ্রাম রিলস (Reels) ও শর্টস সিনেমাটিক এডিটিং'
];

export default function PhotographerFormModal({ isOpen, onClose, onSubmit, isSubmitting }) {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        alternatePhone: '',
        photographyType: 'ওয়েডিং ও সিনেমাটিক ভিডিওগ্রাফি',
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
                <div className="relative bg-gradient-to-r from-purple-900 via-pink-800 to-purple-700 p-6 text-white rounded-t-3xl">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors"
                    >
                        <FiX className="w-5 h-5" />
                    </button>
                    <div className="space-y-1">
                        <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-white text-[11px] font-extrabold backdrop-blur-md inline-block">
                            📸 ফটোগ্রাফার নিবন্ধন
                        </span>
                        <h2 className="text-xl font-black text-white">ফটোগ্রাফার / ভিডিওগ্রাফার হিসেবে যুক্ত হন</h2>
                        <p className="text-xs text-white/80 font-medium">
                            আপনার ওয়েডিং, বেবি শুট, ড্রোন বা ইভেন্ট ফটোগ্রাফি প্রোফাইল জমা দিন
                        </p>
                    </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    
                    {/* Name */}
                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
                            <FiUser className="text-purple-700" />
                            <span>আপনার নাম / স্টুডিও নাম *</span>
                        </label>
                        <input
                            type="text"
                            required
                            placeholder="যেমন: মোঃ তানভীর হাসান (ক্লিক মিডিয়া)"
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600"
                        />
                    </div>

                    {/* Photography Type Dropdown */}
                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
                            <FiCamera className="text-purple-700" />
                            <span>ফটোগ্রাফি ক্যাটাগরি *</span>
                        </label>
                        <select
                            value={formData.photographyType}
                            onChange={e => setFormData({ ...formData, photographyType: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600 bg-white"
                        >
                            {PHOTOGRAPHY_TYPES.map(st => (
                                <option key={st} value={st}>{st}</option>
                            ))}
                        </select>
                    </div>

                    {/* Phones */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
                                <FiPhone className="text-purple-700" />
                                <span>মোবাইল নম্বর *</span>
                            </label>
                            <input
                                type="tel"
                                required
                                placeholder="01718-XXXXXX"
                                value={formData.phone}
                                onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
                                <FiPhone className="text-purple-700" />
                                <span>বিকল্প মোবাইল (ঐচ্ছিক)</span>
                            </label>
                            <input
                                type="tel"
                                placeholder="01816-XXXXXX"
                                value={formData.alternatePhone}
                                onChange={e => setFormData({ ...formData, alternatePhone: e.target.value })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600"
                            />
                        </div>
                    </div>

                    {/* Experience & Wage */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
                                <FiBriefcase className="text-purple-700" />
                                <span>অভিজ্ঞতা (বছর) *</span>
                            </label>
                            <input
                                type="number"
                                required
                                min="0"
                                placeholder="যেমন: 8"
                                value={formData.experienceYears}
                                onChange={e => setFormData({ ...formData, experienceYears: e.target.value })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
                                <FiDollarSign className="text-purple-700" />
                                <span>ইভেন্ট প্যাকেজ চার্জ (৳)</span>
                            </label>
                            <input
                                type="number"
                                min="0"
                                placeholder="যেমন: 5000"
                                value={formData.dailyWage}
                                onChange={e => setFormData({ ...formData, dailyWage: e.target.value })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600"
                            />
                        </div>
                    </div>

                    {/* Upazila & Address */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
                                <FiMapPin className="text-purple-700" />
                                <span>উপজেলা *</span>
                            </label>
                            <select
                                value={formData.upazila}
                                onChange={e => setFormData({ ...formData, upazila: e.target.value })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600 bg-white"
                            >
                                {UPAZILAS.map(up => (
                                    <option key={up} value={up}>{up}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
                                <FiMapPin className="text-purple-700" />
                                <span>স্টুডিওর সঠিক ঠিকানা</span>
                            </label>
                            <input
                                type="text"
                                placeholder="যেমন: চারু বাবুর মোড়, দিনাজপুর সদর"
                                value={formData.address}
                                onChange={e => setFormData({ ...formData, address: e.target.value })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600"
                            />
                        </div>
                    </div>

                    {/* Specialties Checkboxes */}
                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1.5 flex items-center space-x-1">
                            <FiBriefcase className="text-purple-700" />
                            <span>ফটোগ্রাফি ও ক্যামেরার কাজের দক্ষতা সিলেক্ট করুন</span>
                        </label>
                        <div className="grid grid-cols-1 gap-1.5 max-h-40 overflow-y-auto p-2 bg-gray-50 rounded-xl border border-gray-200">
                            {PHOTOGRAPHY_SPECIALTIES.map((spec) => {
                                const checked = formData.specialties.includes(spec);
                                return (
                                    <label key={spec} className="flex items-center space-x-2 text-xs font-medium text-gray-700 cursor-pointer hover:bg-gray-100 p-1.5 rounded-lg">
                                        <input
                                            type="checkbox"
                                            checked={checked}
                                            onChange={() => handleSpecialtyChange(spec)}
                                            className="rounded text-purple-600 focus:ring-purple-500"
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
                            <FiFileText className="text-purple-700" />
                            <span>ক্যামেরা গিয়ার ও কাজের অভিজ্ঞতা সম্পর্কে বিবরণ</span>
                        </label>
                        <textarea
                            rows={3}
                            placeholder="যেমন: সোনি আলফা মিররলেস ক্যামেরা, ৪কে ড্রোন ও প্রাতিষ্ঠানিক ফটো অ্যালবামের ৮ বছরের অভিজ্ঞতা..."
                            value={formData.description}
                            onChange={e => setFormData({ ...formData, description: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600"
                        />
                    </div>

                    {/* Submit Button */}
                    <div className="pt-3">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full py-3.5 px-4 rounded-2xl bg-purple-800 hover:bg-purple-900 text-white font-extrabold text-xs shadow-md hover:shadow-lg transition-all disabled:opacity-50"
                        >
                            {isSubmitting ? 'জমা হচ্ছে...' : 'নিবন্ধন আবেদন পাঠান'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
