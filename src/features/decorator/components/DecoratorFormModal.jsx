'use client';
import React, { useState } from 'react';
import { FiX, FiCheckCircle, FiSmile } from 'react-icons/fi';

const UPAZILAS = [
    'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const DECORATOR_TYPES = [
    'ওয়েডিং & শামিয়ানা ডেকোরেটর',
    'গেট & ফ্লাওয়ার আর্চ ডেকোরেটর',
    'মরিচ বাতি & আলোকসজ্জা',
    'প্যান্ডেল, চেয়ার & স্টেজ সরবরাহ'
];

const COMMON_SPECIALTIES = [
    'বিয়ের রয়্যাল স্টেজ ও রাজকীয় গেট তোরণ',
    'ওয়াটারপ্রুফ মেগা প্যান্ডেল ও পলিথিন শামিয়ানা',
    'এলইডি মরিচ বাতি ঝালর ও আলোকসজ্জা',
    'ভিআইপি সোফা, প্লাস্টিক চেয়ার ও ফ্যান ভাড়া',
    'তাজা রজনীগন্ধা ও গোলাপ ফুলের রাজকীয় গেইট',
    'ডাইনিং টেবিল, গ্লাস ও প্লেট রেন্টাল',
    'বর-কনে কার ডেকোরেশন সার্ভিস',
    'গায়ে হলুদ ফ্লাওয়ার ব্যাকড্রপ থিম'
];

export default function DecoratorFormModal({ isOpen, onClose, onSubmit, isSubmitting }) {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        alternatePhone: '',
        photo: '',
        decoratorType: 'ওয়েডিং & শামিয়ানা ডেকোরেটর',
        experienceYears: 5,
        dailyWage: 5000,
        specialties: ['বিয়ের রয়্যাল স্টেজ ও রাজকীয় গেট তোরণ', 'ওয়াটারপ্রুফ মেগা প্যান্ডেল ও পলিথিন শামিয়ানা'],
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
                <div className="bg-gradient-to-r from-amber-950 via-orange-950 to-amber-900 text-white p-6 relative">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full backdrop-blur-md transition-colors"
                    >
                        <FiX className="w-5 h-5" />
                    </button>
                    <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center">
                            <FiSmile className="w-5 h-5 text-amber-300" />
                        </div>
                        <div>
                            <h2 className="text-lg font-black text-white">ডেকোরেটর / লাইটিং মাস্টার হিসেবে যোগ দিন</h2>
                            <p className="text-xs text-amber-200/90 font-medium">দিনাজপুর শহর ও উপজেলার ডেকোরেশন ডিরেক্টরিতে নাম যুক্ত করুন</p>
                        </div>
                    </div>
                </div>

                {/* Form Body */}
                <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto flex-1 text-gray-800 text-xs">
                    
                    {/* Name */}
                    <div>
                        <label className="block font-black text-gray-700 mb-1">ডেকোরেটর মাস্টার / এজেন্সির নাম *</label>
                        <input
                            type="text"
                            name="name"
                            required
                            placeholder="যেমন: মোঃ রফিকুল ইসলাম (রয়েল ডেকোরেটরস)"
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-amber-600 outline-none font-semibold"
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
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-amber-600 outline-none font-semibold"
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
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-amber-600 outline-none font-semibold"
                            />
                        </div>
                    </div>

                    {/* Service Type & Upazila */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block font-black text-gray-700 mb-1">ডেকোরেশন ক্যাটাগরি *</label>
                            <select
                                name="decoratorType"
                                value={formData.decoratorType}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-amber-600 outline-none font-bold bg-white"
                            >
                                {DECORATOR_TYPES.map(t => (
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
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-amber-600 outline-none font-bold bg-white"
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
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-amber-600 outline-none font-semibold"
                            />
                        </div>
                        <div>
                            <label className="block font-black text-gray-700 mb-1">প্যাকেজ / রেন্টাল চার্জ (টাকা) *</label>
                            <input
                                type="number"
                                name="dailyWage"
                                required
                                min="500"
                                placeholder="যেমন: 5000"
                                value={formData.dailyWage}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-amber-600 outline-none font-semibold"
                            />
                        </div>
                    </div>

                    {/* Photo URL */}
                    <div>
                        <label className="block font-black text-gray-700 mb-1">প্রোফাইল/কাজের ছবি (URL)</label>
                        <input
                            type="url"
                            name="photo"
                            placeholder="https://example.com/photo.jpg"
                            value={formData.photo}
                            onChange={handleChange}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-amber-600 outline-none font-semibold"
                        />
                    </div>

                    {/* Address */}
                    <div>
                        <label className="block font-black text-gray-700 mb-1">বিস্তারিত ঠিকানা *</label>
                        <input
                            type="text"
                            name="address"
                            required
                            placeholder="যেমন: চারু বাবুর মোড়, রয়্যাল ডেকোরেটরস গলি, দিনাজপুর সদর"
                            value={formData.address}
                            onChange={handleChange}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-amber-600 outline-none font-semibold"
                        />
                    </div>

                    {/* Specialties Checkboxes */}
                    <div>
                        <label className="block font-black text-gray-700 mb-1.5">বিশেষ সেবা নির্বাচন করুন:</label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 bg-gray-50 p-3 rounded-2xl border border-gray-200">
                            {COMMON_SPECIALTIES.map(spec => {
                                const isChecked = formData.specialties.includes(spec);
                                return (
                                    <label 
                                        key={spec} 
                                        onClick={() => handleSpecialtyToggle(spec)}
                                        className={`flex items-center space-x-2 p-2 rounded-xl border cursor-pointer transition-all ${
                                            isChecked 
                                                ? 'bg-amber-50 border-amber-300 text-amber-950 font-black' 
                                                : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-100 font-bold'
                                        }`}
                                    >
                                        <input 
                                            type="checkbox" 
                                            checked={isChecked} 
                                            readOnly
                                            className="rounded text-amber-600 focus:ring-amber-500"
                                        />
                                        <span className="text-[11px] truncate">{spec}</span>
                                    </label>
                                );
                            })}
                        </div>
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block font-black text-gray-700 mb-1">অভিজ্ঞতার বিবরণ ও ডেকোরেশন সামগ্রী</label>
                        <textarea
                            name="description"
                            rows={3}
                            placeholder="আপনার ডেকোরেশন স্টেজ, মরিচ বাতি বা ফার্নিচার সার্ভিসের বিস্তারিত লিখুন..."
                            value={formData.description}
                            onChange={handleChange}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-amber-600 outline-none font-semibold"
                        />
                    </div>

                    {/* Submit Button */}
                    <div className="pt-3">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full py-3 bg-amber-800 hover:bg-amber-900 text-white font-extrabold text-xs rounded-xl shadow-md transition-all flex items-center justify-center space-x-2"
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
