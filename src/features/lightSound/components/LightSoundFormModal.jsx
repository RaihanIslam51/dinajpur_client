'use client';
import React, { useState } from 'react';
import { FiX, FiCheckCircle, FiVolume2 } from 'react-icons/fi';

const UPAZILAS = [
    'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const LIGHT_SOUND_TYPES = [
    'কনসার্ট & স্টেজ সাউন্ড সিস্টেম',
    'ডিজে পার্টি & ড্যান্স ফ্লোর সাউন্ড',
    'মাইক & সেমিনার পাবলিক এনাউন্সমেন্ট',
    'ওয়েডিং & মেহেরাফুল লাইটিং'
];

const COMMON_SPECIALTIES = [
    'হাই-বেস ৪-ওয়ে আউটডোর সাউন্ড বক্স সেটআপ',
    'ডিজিটাল মিক্সার কনসোল ও ওয়ারলেস মাইক্রোফোন',
    'স্মোক ফগ, ফায়ার স্পার্ক ও বিম পার লাইটিং',
    'মেহেদী রাত ও বার্থডে পার্টির ডিজে সেটআপ',
    'এলইডি ড্যান্স ফ্লোর ম্যাট ও লেজার থিম লাইটিং',
    'ইউনিট হরন মাইক, স্ট্যান্ড মাইক ও ডিজিটাল এমপ্লিফায়ার',
    'বিয়ের তোরণ ও স্টেজের প্রিমিয়াম মরিচ বাতি লাইটিং',
    'অটোমেটিক জেনারেটর পাওয়ার সাপোর্ট'
];

export default function LightSoundFormModal({ isOpen, onClose, onSubmit, isSubmitting }) {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        alternatePhone: '',
        photo: '',
        serviceType: 'কনসার্ট & স্টেজ সাউন্ড সিস্টেম',
        experienceYears: 5,
        dailyWage: 6000,
        specialties: ['হাই-বেস ৪-ওয়ে আউটডোর সাউন্ড বক্স সেটআপ', 'ডিজিটাল মিক্সার কনসোল ও ওয়ারলেস মাইক্রোফোন'],
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: '',
        description: ''
    });

    if (!isOpen) return null;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSpecialtyToggle = (spec) => {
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
        onSubmit(formData);
    };

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
            <div 
                className="bg-white w-full max-w-xl rounded-3xl shadow-2xl overflow-hidden border border-gray-100 flex flex-col max-h-[90vh]"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="bg-gradient-to-r from-cyan-950 via-blue-950 to-indigo-900 text-white p-6 relative">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full backdrop-blur-md transition-colors"
                    >
                        <FiX className="w-5 h-5" />
                    </button>
                    <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-2xl bg-cyan-500/20 border border-cyan-400/30 flex items-center justify-center">
                            <FiVolume2 className="w-5 h-5 text-cyan-300" />
                        </div>
                        <div>
                            <h2 className="text-lg font-black text-white">লাইট ও সাউন্ড প্রদানকারী হিসেবে যোগ দিন</h2>
                            <p className="text-xs text-cyan-200/90 font-medium">দিনাজপুর ডিরেক্টরিতে সাউন্ড সিস্টেম ও লাইটিং সেবা যুক্ত করুন</p>
                        </div>
                    </div>
                </div>

                {/* Form Body */}
                <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto flex-1 text-gray-800 text-xs">
                    
                    {/* Name */}
                    <div>
                        <label className="block font-black text-gray-700 mb-1">প্রতিষ্ঠানের / সাউন্ড মাস্টার এর নাম *</label>
                        <input
                            type="text"
                            name="name"
                            required
                            placeholder="যেমন: স্মার্ট বিটস সাউন্ড & লাইটিং"
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-cyan-600 outline-none font-semibold"
                        />
                    </div>

                    {/* Phone & Alt Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block font-black text-gray-700 mb-1">মোবাইল নম্বর *</label>
                            <input
                                type="text"
                                name="phone"
                                required
                                placeholder="017XXXXXXXX"
                                value={formData.phone}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-cyan-600 outline-none font-semibold"
                            />
                        </div>
                        <div>
                            <label className="block font-black text-gray-700 mb-1">বিকল্প মোবাইল নম্বর</label>
                            <input
                                type="text"
                                name="alternatePhone"
                                placeholder="018XXXXXXXX"
                                value={formData.alternatePhone}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-cyan-600 outline-none font-semibold"
                            />
                        </div>
                    </div>

                    {/* Service Type & Upazila */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block font-black text-gray-700 mb-1">সেবার ক্যাটাগরি *</label>
                            <select
                                name="serviceType"
                                value={formData.serviceType}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-cyan-600 outline-none font-bold bg-white"
                            >
                                {LIGHT_SOUND_TYPES.map(t => (
                                    <option key={t} value={t}>{t}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block font-black text-gray-700 mb-1">উপজেলা *</label>
                            <select
                                name="upazila"
                                value={formData.upazila}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-cyan-600 outline-none font-bold bg-white"
                            >
                                {UPAZILAS.map(up => (
                                    <option key={up} value={up}>{up}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Experience & Rate */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block font-black text-gray-700 mb-1">অভিজ্ঞতা (বছর) *</label>
                            <input
                                type="number"
                                name="experienceYears"
                                required
                                min="1"
                                placeholder="যেমন: 5"
                                value={formData.experienceYears}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-cyan-600 outline-none font-semibold"
                            />
                        </div>
                        <div>
                            <label className="block font-black text-gray-700 mb-1">সার্ভিস / রেন্টাল চার্জ (টাকা) *</label>
                            <input
                                type="number"
                                name="dailyWage"
                                required
                                min="500"
                                placeholder="যেমন: 6000"
                                value={formData.dailyWage}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-cyan-600 outline-none font-semibold"
                            />
                        </div>
                    </div>

                    {/* Photo URL */}
                    <div>
                        <label className="block font-black text-gray-700 mb-1">প্রোফাইল/সেটআপ ছবি (URL)</label>
                        <input
                            type="url"
                            name="photo"
                            placeholder="https://example.com/sound-setup.jpg"
                            value={formData.photo}
                            onChange={handleChange}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-cyan-600 outline-none font-semibold"
                        />
                    </div>

                    {/* Address */}
                    <div>
                        <label className="block font-black text-gray-700 mb-1">বিস্তারিত ঠিকানা *</label>
                        <input
                            type="text"
                            name="address"
                            required
                            placeholder="যেমন: মেডিক্যাল মোড়, ডিজিটাল সাউন্ড কমপ্লেক্স, দিনাজপুর সদর"
                            value={formData.address}
                            onChange={handleChange}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-cyan-600 outline-none font-semibold"
                        />
                    </div>

                    {/* Specialties Checkboxes */}
                    <div>
                        <label className="block font-black text-gray-700 mb-1.5">বিশেষ সাউন্ড ও লাইটিং সুবিধা নির্বাচন করুন:</label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 bg-gray-50 p-3 rounded-2xl border border-gray-200">
                            {COMMON_SPECIALTIES.map(spec => {
                                const isChecked = formData.specialties.includes(spec);
                                return (
                                    <label 
                                        key={spec} 
                                        onClick={() => handleSpecialtyToggle(spec)}
                                        className={`flex items-center space-x-2 p-2 rounded-xl border cursor-pointer transition-all ${
                                            isChecked 
                                                ? 'bg-cyan-50 border-cyan-300 text-cyan-950 font-black' 
                                                : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-100 font-bold'
                                        }`}
                                    >
                                        <input 
                                            type="checkbox" 
                                            checked={isChecked} 
                                            readOnly
                                            className="rounded text-cyan-600 focus:ring-cyan-500"
                                        />
                                        <span className="text-[11px] truncate">{spec}</span>
                                    </label>
                                );
                            })}
                        </div>
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block font-black text-gray-700 mb-1">সাউন্ড ও লাইটিং ইকুইপমেন্ট বিবরণ</label>
                        <textarea
                            name="description"
                            rows={3}
                            placeholder="আপনার সাউন্ড বক্স মডেল, লাইটিং বিম ও মিক্সার কনসোলের বিবরণ লিখুন..."
                            value={formData.description}
                            onChange={handleChange}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-cyan-600 outline-none font-semibold"
                        />
                    </div>

                    {/* Submit Button */}
                    <div className="pt-3">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full py-3 bg-cyan-800 hover:bg-cyan-900 text-white font-extrabold text-xs rounded-xl shadow-md transition-all flex items-center justify-center space-x-2"
                        >
                            {isSubmitting ? (
                                <span>জমা দেওয়া হচ্ছে...</span>
                            ) : (
                                <>
                                    <FiCheckCircle className="w-4 h-4" />
                                    <span>আবেদন জমা দিন</span>
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
