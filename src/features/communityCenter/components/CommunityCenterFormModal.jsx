'use client';
import React, { useState } from 'react';
import { FiX, FiCheckCircle, FiHome } from 'react-icons/fi';

const UPAZILAS = [
    'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const CENTER_TYPES = [
    'লক্সারি কনভেনশন হল',
    'কমিউনিটি সেন্টার ও পার্কিং',
    'এসি ব্যাংকুয়েট হল',
    'সাশ্রয়ী সামাজিক হল',
    'গার্ডেন ভিউ ও ব্যাংকুয়েট'
];

const COMMON_AMENITIES = [
    'সম্পূর্ণ সেন্ট্রাল এসি হল রুম',
    'বিশাল পার্কিং সুবিধা',
    'ডিজিটাল এলইডি স্ক্রিন ও রয়্যাল স্টেজ',
    '২৪ ঘণ্টা হেভি জেনারেটর পাওয়ার ব্যাকআপ',
    'আইসোলেটেড কিচেন স্পেস',
    'পৃথক ওয়াশ রুম ও ডাইনিং এরিয়া',
    'সিসিটিভি ক্যামেরা ও সিকিউরিটি গার্ড',
    'বর-কনে এসি ড্রেসিং রুম'
];

export default function CommunityCenterFormModal({ isOpen, onClose, onSubmit, isSubmitting }) {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        alternatePhone: '',
        photo: '',
        centerType: 'লক্সারি কনভেনশন হল',
        capacity: 1000,
        rentPerDay: 25000,
        amenities: ['সম্পূর্ণ সেন্ট্রাল এসি হল রুম', 'বিশাল পার্কিং সুবিধা', '২৪ ঘণ্টা হেভি জেনারেটর পাওয়ার ব্যাকআপ'],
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

    const handleAmenityToggle = (amenity) => {
        setFormData(prev => {
            const exists = prev.amenities.includes(amenity);
            if (exists) {
                return { ...prev, amenities: prev.amenities.filter(a => a !== amenity) };
            } else {
                return { ...prev, amenities: [...prev.amenities, amenity] };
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
                <div className="bg-gradient-to-r from-emerald-950 via-teal-900 to-emerald-900 text-white p-6 relative">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full backdrop-blur-md transition-colors"
                    >
                        <FiX className="w-5 h-5" />
                    </button>
                    <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center">
                            <FiHome className="w-5 h-5 text-emerald-300" />
                        </div>
                        <div>
                            <h2 className="text-lg font-black text-white">কমিউনিটি সেন্টার / ব্যাংকুয়েট হল যোগ করুন</h2>
                            <p className="text-xs text-emerald-200/90 font-medium">দিনাজপুর স্মার্ট সিটি ডিরেক্টরিতে তথ্য যুক্ত করতে ফর্মটি পূরণ করুন</p>
                        </div>
                    </div>
                </div>

                {/* Form Body */}
                <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto flex-1 text-gray-800 text-xs">
                    
                    {/* Name */}
                    <div>
                        <label className="block font-black text-gray-700 mb-1">কমিউনিটি সেন্টার / কনভেনশন হলের নাম *</label>
                        <input
                            type="text"
                            name="name"
                            required
                            placeholder="যেমন: রয়েল রাজপ্রাসাদ কনভেনশন সেন্টার"
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-emerald-600 outline-none font-semibold"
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
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-emerald-600 outline-none font-semibold"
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
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-emerald-600 outline-none font-semibold"
                            />
                        </div>
                    </div>

                    {/* Center Type & Upazila */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block font-black text-gray-700 mb-1">ক্যাটাগরি / টাইপ *</label>
                            <select
                                name="centerType"
                                value={formData.centerType}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-emerald-600 outline-none font-bold bg-white"
                            >
                                {CENTER_TYPES.map(t => (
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
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-emerald-600 outline-none font-bold bg-white"
                            >
                                {UPAZILAS.map(up => (
                                    <option key={up} value={up}>{up}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Capacity & Rent */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block font-black text-gray-700 mb-1">ধারণক্ষমতা (অতিথি সংখ্যা) *</label>
                            <input
                                type="number"
                                name="capacity"
                                required
                                min="100"
                                placeholder="যেমন: 1000"
                                value={formData.capacity}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-emerald-600 outline-none font-semibold"
                            />
                        </div>
                        <div>
                            <label className="block font-black text-gray-700 mb-1">দৈনিক ভাড়া / শিফট বাজেট (টাকা) *</label>
                            <input
                                type="number"
                                name="rentPerDay"
                                required
                                min="1000"
                                placeholder="যেমন: 25000"
                                value={formData.rentPerDay}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-emerald-600 outline-none font-semibold"
                            />
                        </div>
                    </div>

                    {/* Photo URL */}
                    <div>
                        <label className="block font-black text-gray-700 mb-1">কভার/হলের ছবি (URL)</label>
                        <input
                            type="url"
                            name="photo"
                            placeholder="https://example.com/hall-photo.jpg"
                            value={formData.photo}
                            onChange={handleChange}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-emerald-600 outline-none font-semibold"
                        />
                    </div>

                    {/* Address */}
                    <div>
                        <label className="block font-black text-gray-700 mb-1">বিস্তারিত ঠিকানা *</label>
                        <input
                            type="text"
                            name="address"
                            required
                            placeholder="যেমন: মেডিক্যাল মোড়, রাজবাড়ী রোড, দিনাজপুর সদর"
                            value={formData.address}
                            onChange={handleChange}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-emerald-600 outline-none font-semibold"
                        />
                    </div>

                    {/* Amenities Checkboxes */}
                    <div>
                        <label className="block font-black text-gray-700 mb-1.5">সুবিধাসমূহ নির্বাচন করুন:</label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 bg-gray-50 p-3 rounded-2xl border border-gray-200">
                            {COMMON_AMENITIES.map(amenity => {
                                const isChecked = formData.amenities.includes(amenity);
                                return (
                                    <label 
                                        key={amenity} 
                                        onClick={() => handleAmenityToggle(amenity)}
                                        className={`flex items-center space-x-2 p-2 rounded-xl border cursor-pointer transition-all ${
                                            isChecked 
                                                ? 'bg-emerald-50 border-emerald-300 text-emerald-950 font-black' 
                                                : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-100 font-bold'
                                        }`}
                                    >
                                        <input 
                                            type="checkbox" 
                                            checked={isChecked} 
                                            readOnly
                                            className="rounded text-emerald-600 focus:ring-emerald-500"
                                        />
                                        <span className="text-[11px] truncate">{amenity}</span>
                                    </label>
                                );
                            })}
                        </div>
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block font-black text-gray-700 mb-1">কমিউনিটি সেন্টারের সংক্ষিপ্ত বিবরণ</label>
                        <textarea
                            name="description"
                            rows={3}
                            placeholder="হল পরিবেশ, স্পেশাল সার্ভিস বা নিয়মাবলী লিখুন..."
                            value={formData.description}
                            onChange={handleChange}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-emerald-600 outline-none font-semibold"
                        />
                    </div>

                    {/* Submit Button */}
                    <div className="pt-3">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full py-3 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs rounded-xl shadow-md transition-all flex items-center justify-center space-x-2"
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
