'use client';
import React, { useState } from 'react';
import { FiX, FiCheck, FiInfo, FiUpload, FiPhone, FiUser, FiMapPin, FiBriefcase, FiDollarSign } from 'react-icons/fi';

const BIKE_SPECIALTIES = [
    'বাইক ইঞ্জিন ওভারহোলিং ও টিউনিং',
    'কার্বুরেটর ও এফআই (FI) ফিটিং',
    'সাসপেনশন ও শকঅ্যাবজরবার সার্ভিস',
    'ব্রেক শু, ক্লাচ ও গিয়ার ফিক্স',
    'ডিজিটাল মিটার ও ইলেকট্রিক্যাল ওয়্যারিং',
    'বাইক মডিফিকেশন ও ডেটিং পেইন্টিং',
    'চেইন সেট ও স্প্রোকেট চেঞ্জ',
    'স্কুটি ও সেলফ স্টার্টার মেরামত'
];

const DINAJPUR_UPAZILAS = [
    'দিনাজপুর সদর',
    'বিরল',
    'বোচাগঞ্জ',
    'কাহারোল',
    'বীরগঞ্জ',
    'খানসামা',
    'চিরিরবন্দর',
    'পার্বতীপুর',
    'ফুলবাড়ী',
    'নবাবগঞ্জ',
    'বিরামপুর',
    'হাকিমপুর',
    'ঘোড়াঘাট'
];

export default function BikeMistriFormModal({ isOpen, onClose, onSubmit, isSubmitting }) {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        alternatePhone: '',
        photo: '',
        experienceYears: '',
        specialties: [],
        dailyWage: '',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: '',
        isAvailable: true,
        description: '',
        workSampleImages: []
    });

    const [errors, setErrors] = useState({});

    if (!isOpen) return null;

    const handleSpecialtyToggle = (spec) => {
        setFormData(prev => {
            const exists = prev.specialties.includes(spec);
            if (exists) {
                return { ...prev, specialties: prev.specialties.filter(s => s !== spec) };
            } else {
                return { ...prev, specialties: [...prev.specialties, spec] };
            }
        });
        if (errors.specialties) {
            setErrors(prev => ({ ...prev, specialties: null }));
        }
    };

    const validate = () => {
        const newErrors = {};

        if (!formData.name.trim() || formData.name.trim().length < 3) {
            newErrors.name = 'নাম অন্তত ৩ অক্ষরের হতে হবে';
        }

        const cleanPhone = formData.phone.replace(/[- sticky\s]/g, '');
        const phoneRegex = /^01[3-9]\d{8}$/;
        if (!phoneRegex.test(cleanPhone)) {
            newErrors.phone = 'সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (যেমন: 01712345678)';
        }

        if (formData.alternatePhone) {
            const cleanAltPhone = formData.alternatePhone.replace(/[- sticky\s]/g, '');
            if (!phoneRegex.test(cleanAltPhone)) {
                newErrors.alternatePhone = 'বিকল্প মোবাইল নম্বরটি সঠিক নয়';
            }
        }

        if (!formData.experienceYears || isNaN(Number(formData.experienceYears)) || Number(formData.experienceYears) < 0) {
            newErrors.experienceYears = 'অভিজ্ঞতার বছর লিখুন';
        }

        if (formData.specialties.length === 0) {
            newErrors.specialties = 'কমপক্ষে একটি কাজ নির্বাচন করুন';
        }

        if (!formData.upazila) {
            newErrors.upazila = 'উপজেলা নির্বাচন করুন';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            onSubmit(formData);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
            <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-100 my-8">
                
                {/* Header */}
                <div className="relative bg-[#0E7C7B] p-6 text-white rounded-t-3xl">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
                    >
                        <FiX className="w-5 h-5" />
                    </button>
                    <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-2xl">
                            🏍️
                        </div>
                        <div>
                            <h2 className="text-xl font-black text-white">বাইকের মিস্ত্রি যোগ করুন</h2>
                            <p className="text-xs text-white/80 font-medium">
                                আপনার বা এলাকার দক্ষ বাইক, মোটরসাইকেল ও স্কুটি মেকানিকের তথ্য প্রদান করুন
                            </p>
                        </div>
                    </div>
                </div>

                {/* Subtext Banner */}
                <div className="bg-teal-50/80 px-6 py-3 border-b border-teal-100 flex items-center space-x-2 text-xs font-semibold text-[#0E7C7B]">
                    <FiInfo className="w-4 h-4 flex-shrink-0" />
                    <span>আপনার তথ্য পর্যালোচনার জন্য জমা হবে, অনুমোদনের পর তালিকায় দেখা যাবে।</span>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-5 text-gray-800">
                    
                    {/* Basic Info */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-extrabold text-gray-700 mb-1.5 flex items-center space-x-1">
                                <FiUser className="text-[#0E7C7B]" />
                                <span>মিস্ত্রি/গ্যারেজের নাম *</span>
                            </label>
                            <input
                                type="text"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                placeholder="যেমন: মোঃ জাহিদ হাসান (বাইক মেকানিক)"
                                className={`w-full px-3.5 py-2.5 rounded-xl border ${
                                    errors.name ? 'border-red-500' : 'border-gray-300'
                                } focus:ring-2 focus:ring-[#0E7C7B] outline-none text-xs sm:text-sm font-medium`}
                            />
                            {errors.name && <p className="text-[11px] text-red-500 mt-1 font-semibold">{errors.name}</p>}
                        </div>

                        <div>
                            <label className="block text-xs font-extrabold text-gray-700 mb-1.5 flex items-center space-x-1">
                                <FiPhone className="text-[#0E7C7B]" />
                                <span>মোবাইল নম্বর *</span>
                            </label>
                            <input
                                type="text"
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                placeholder="01712345678"
                                className={`w-full px-3.5 py-2.5 rounded-xl border ${
                                    errors.phone ? 'border-red-500' : 'border-gray-300'
                                } focus:ring-2 focus:ring-[#0E7C7B] outline-none text-xs sm:text-sm font-medium`}
                            />
                            {errors.phone && <p className="text-[11px] text-red-500 mt-1 font-semibold">{errors.phone}</p>}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-extrabold text-gray-700 mb-1.5">
                                বিকল্প মোবাইল নম্বর (ঐচ্ছিক)
                            </label>
                            <input
                                type="text"
                                value={formData.alternatePhone}
                                onChange={(e) => setFormData({ ...formData, alternatePhone: e.target.value })}
                                placeholder="01812345678"
                                className={`w-full px-3.5 py-2.5 rounded-xl border ${
                                    errors.alternatePhone ? 'border-red-500' : 'border-gray-300'
                                } focus:ring-2 focus:ring-[#0E7C7B] outline-none text-xs sm:text-sm font-medium`}
                            />
                            {errors.alternatePhone && <p className="text-[11px] text-red-500 mt-1 font-semibold">{errors.alternatePhone}</p>}
                        </div>

                        <div>
                            <label className="block text-xs font-extrabold text-gray-700 mb-1.5">
                                অভিজ্ঞতার বছর *
                            </label>
                            <input
                                type="number"
                                value={formData.experienceYears}
                                onChange={(e) => setFormData({ ...formData, experienceYears: e.target.value })}
                                placeholder="যেমন: 10"
                                className={`w-full px-3.5 py-2.5 rounded-xl border ${
                                    errors.experienceYears ? 'border-red-500' : 'border-gray-300'
                                } focus:ring-2 focus:ring-[#0E7C7B] outline-none text-xs sm:text-sm font-medium`}
                            />
                            {errors.experienceYears && <p className="text-[11px] text-red-500 mt-1 font-semibold">{errors.experienceYears}</p>}
                        </div>
                    </div>

                    {/* Specialties Multi-select Chips */}
                    <div>
                        <label className="block text-xs font-extrabold text-gray-700 mb-2 flex items-center space-x-1">
                            <FiBriefcase className="text-[#0E7C7B]" />
                            <span>বিশেষজ্ঞতা ও বাইক মেরামতের ধরন নির্বাচন করুন *</span>
                        </label>
                        <div className="flex flex-wrap gap-2">
                            {BIKE_SPECIALTIES.map((spec) => {
                                const isSelected = formData.specialties.includes(spec);
                                return (
                                    <button
                                        type="button"
                                        key={spec}
                                        onClick={() => handleSpecialtyToggle(spec)}
                                        className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all flex items-center space-x-1.5 ${
                                            isSelected
                                                ? 'bg-[#0E7C7B] text-white shadow-xs'
                                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-200'
                                        }`}
                                    >
                                        {isSelected && <FiCheck className="w-3.5 h-3.5" />}
                                        <span>{spec}</span>
                                    </button>
                                );
                            })}
                        </div>
                        {errors.specialties && <p className="text-[11px] text-red-500 mt-1.5 font-semibold">{errors.specialties}</p>}
                    </div>

                    {/* Wage & Upazila */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-extrabold text-gray-700 mb-1.5 flex items-center space-x-1">
                                <FiDollarSign className="text-[#0E7C7B]" />
                                <span>দৈনিক মজুরি / সার্ভিসিং ফি (৳) (ঐচ্ছিক)</span>
                            </label>
                            <input
                                type="number"
                                value={formData.dailyWage}
                                onChange={(e) => setFormData({ ...formData, dailyWage: e.target.value })}
                                placeholder="যেমন: 850"
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E7C7B] outline-none text-xs sm:text-sm font-medium"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-extrabold text-gray-700 mb-1.5 flex items-center space-x-1">
                                <FiMapPin className="text-[#0E7C7B]" />
                                <span>উপজেলা *</span>
                            </label>
                            <select
                                value={formData.upazila}
                                onChange={(e) => setFormData({ ...formData, upazila: e.target.value })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E7C7B] outline-none text-xs sm:text-sm font-medium bg-white"
                            >
                                {DINAJPUR_UPAZILAS.map((up) => (
                                    <option key={up} value={up}>{up}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Address & Image URL */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-extrabold text-gray-700 mb-1.5">
                                বিস্তারিত ঠিকানা (যেমন: সুইহারী বাসস্ট্যান্ড মোড়)
                            </label>
                            <input
                                type="text"
                                value={formData.address}
                                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                placeholder="গ্যারেজ/দোকানের নাম..."
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E7C7B] outline-none text-xs sm:text-sm font-medium"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-extrabold text-gray-700 mb-1.5 flex items-center space-x-1">
                                <FiUpload className="text-[#0E7C7B]" />
                                <span>প্রোফাইল ছবি (Image URL)</span>
                            </label>
                            <input
                                type="url"
                                value={formData.photo}
                                onChange={(e) => setFormData({ ...formData, photo: e.target.value })}
                                placeholder="https://example.com/photo.jpg"
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E7C7B] outline-none text-xs sm:text-sm font-medium"
                            />
                        </div>
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-xs font-extrabold text-gray-700 mb-1.5">
                            বিস্তারিত বিবরণ (কাজের ব্র্যান্ড অভিজ্ঞতা ও বিশেষত্ব)
                        </label>
                        <textarea
                            rows={3}
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            placeholder="যেমন: ইয়ামাহা, হোন্ডা, সুজুকি ও স্পোর্টস বাইকের ইঞ্জিন টিউনিং ও এফআই সিস্টেম ফিটিং স্পেশালিস্ট..."
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E7C7B] outline-none text-xs sm:text-sm font-medium"
                        />
                    </div>

                    {/* Submit Actions */}
                    <div className="pt-3 border-t border-gray-100 flex items-center justify-end space-x-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-5 py-2.5 rounded-xl border border-gray-300 hover:bg-gray-100 text-gray-700 text-xs font-extrabold transition-colors"
                        >
                            বাতিল
                        </button>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="px-6 py-2.5 rounded-xl bg-[#0E7C7B] hover:bg-[#0A5C5B] text-white text-xs font-extrabold transition-all shadow-md flex items-center space-x-2 disabled:opacity-50"
                        >
                            {isSubmitting ? (
                                <span>জমা হচ্ছে...</span>
                            ) : (
                                <>
                                    <FiCheck className="w-4 h-4" />
                                    <span>তথ্য জমা দিন</span>
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
