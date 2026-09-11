'use client';
import React, { useState } from 'react';
import { FiX, FiUser, FiPhone, FiMapPin, FiBriefcase, FiDollarSign, FiFileText } from 'react-icons/fi';

const UPAZILAS = [
    'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর', 'অনুলিপি'
];

const TV_SPECIALTIES = [
    'স্মার্ট অ্যান্ড্রয়েড, 4K UHD ও 8K OLED টিভি সার্ভিসিং',
    'এলইডি টিভি নো-ডিসপ্লে (No Display) ও ডিসপ্লে বার্নিং প্যানেল রিপেয়ার',
    'টিভি মাদারবোর্ড (Motherboard), প্রসেসর আইসি ও পাওয়ার সাপ্লাই মেরামত',
    'এলইডি টিভির ব্যাকলাইট (LED Backlight) চেঞ্জ ও ব্রাইটনেস ফিক্স',
    'পিকচার ভার্টিকাল/হরিজন্টাল দাগ (Vertical Lines) ও ডাবল ইমেজিং মেরামত',
    'স্মার্ট টিভি সফটওয়্যার ইনস্টলেশন ও রিমোট সেন্সর রিপেয়ার',
    'পাওয়ার কার্ড (Power Board) ও ডেড টিভি সার্ভিসিং',
    'ইউনিভার্সেল টিভি মাদারবোর্ড (Universal Combo Board) ফিটিং'
];

export default function TvServicingFormModal({ isOpen, onClose, onSubmit, isSubmitting }) {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        alternatePhone: '',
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
                <div className="relative bg-gradient-to-r from-indigo-900 via-blue-800 to-indigo-700 p-6 text-white rounded-t-3xl">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors"
                    >
                        <FiX className="w-5 h-5" />
                    </button>
                    <div className="space-y-1">
                        <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-white text-[11px] font-extrabold backdrop-blur-md inline-block">
                            📺 টিভি মেকানিক নিবন্ধাকরণ
                        </span>
                        <h2 className="text-xl font-black text-white">টিভি সার্ভিসিং টেকনিশিয়ান হিসেবে যুক্ত হন</h2>
                        <p className="text-xs text-white/80 font-medium">
                            আপনার স্মার্ট এলইডি ও সিআরটি টিভি মেরামতের তথ্য জমা দিন এবং সরাসরি কাস্টমারের কল পান
                        </p>
                    </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    
                    {/* Name */}
                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
                            <FiUser className="text-indigo-600" />
                            <span>আপনার নাম *</span>
                        </label>
                        <input
                            type="text"
                            required
                            placeholder="যেমন: মোঃ হারুনুর রশিদ"
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600"
                        />
                    </div>

                    {/* Phones */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
                                <FiPhone className="text-indigo-600" />
                                <span>মোবাইল নম্বর *</span>
                            </label>
                            <input
                                type="tel"
                                required
                                placeholder="01715-XXXXXX"
                                value={formData.phone}
                                onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
                                <FiPhone className="text-indigo-600" />
                                <span>বিকল্প মোবাইল (ঐচ্ছিক)</span>
                            </label>
                            <input
                                type="tel"
                                placeholder="01812-XXXXXX"
                                value={formData.alternatePhone}
                                onChange={e => setFormData({ ...formData, alternatePhone: e.target.value })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600"
                            />
                        </div>
                    </div>

                    {/* Experience & Wage */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
                                <FiBriefcase className="text-indigo-600" />
                                <span>অভিজ্ঞতা (বছর) *</span>
                            </label>
                            <input
                                type="number"
                                required
                                min="0"
                                placeholder="যেমন: 8"
                                value={formData.experienceYears}
                                onChange={e => setFormData({ ...formData, experienceYears: e.target.value })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
                                <FiDollarSign className="text-indigo-600" />
                                <span>সার্ভিস ভিজিট চার্জ (৳)</span>
                            </label>
                            <input
                                type="number"
                                min="0"
                                placeholder="যেমন: 500"
                                value={formData.dailyWage}
                                onChange={e => setFormData({ ...formData, dailyWage: e.target.value })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600"
                            />
                        </div>
                    </div>

                    {/* Upazila & Address */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
                                <FiMapPin className="text-indigo-600" />
                                <span>উপজেলা *</span>
                            </label>
                            <select
                                value={formData.upazila}
                                onChange={e => setFormData({ ...formData, upazila: e.target.value })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 bg-white"
                            >
                                {UPAZILAS.map(up => (
                                    <option key={up} value={up}>{up}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center space-x-1">
                                <FiMapPin className="text-indigo-600" />
                                <span>ওয়ার্কশপের সঠিক ঠিকানা</span>
                            </label>
                            <input
                                type="text"
                                placeholder="যেমন: স্টেশন রোড, দিনাজপুর সদর"
                                value={formData.address}
                                onChange={e => setFormData({ ...formData, address: e.target.value })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600"
                            />
                        </div>
                    </div>

                    {/* Specialties Checkboxes */}
                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1.5 flex items-center space-x-1">
                            <FiBriefcase className="text-indigo-600" />
                            <span>টিভি সার্ভিসিং বিষয়ের দক্ষতা সিলেক্ট করুন</span>
                        </label>
                        <div className="grid grid-cols-1 gap-1.5 max-h-40 overflow-y-auto p-2 bg-gray-50 rounded-xl border border-gray-200">
                            {TV_SPECIALTIES.map((spec) => {
                                const checked = formData.specialties.includes(spec);
                                return (
                                    <label key={spec} className="flex items-center space-x-2 text-xs font-medium text-gray-700 cursor-pointer hover:bg-gray-100 p-1.5 rounded-lg">
                                        <input
                                            type="checkbox"
                                            checked={checked}
                                            onChange={() => handleSpecialtyChange(spec)}
                                            className="rounded text-indigo-600 focus:ring-indigo-500"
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
                            <FiFileText className="text-indigo-600" />
                            <span>আপনার কাজের অভিজ্ঞতা ও সার্টিফাইড ডিটেইলস</span>
                        </label>
                        <textarea
                            rows={3}
                            placeholder="যেমন: সোনি, স্যামসাং, এলজি, ওয়ালটন ও ভিশন স্মার্ট টিভির প্যানেল রিপেয়ার ও ব্যাকলাইট ফিক্স করি..."
                            value={formData.description}
                            onChange={e => setFormData({ ...formData, description: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600"
                        />
                    </div>

                    {/* Submit Button */}
                    <div className="pt-3">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full py-3.5 px-4 rounded-2xl bg-indigo-700 hover:bg-indigo-800 text-white font-extrabold text-xs shadow-md hover:shadow-lg transition-all disabled:opacity-50"
                        >
                            {isSubmitting ? 'জমা হচ্ছে...' : 'নিবন্ধন আবেদন পাঠান'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
