'use client';
import React, { useState } from 'react';
import { FiX, FiUser, FiPhone, FiMapPin, FiCalendar, FiDollarSign, FiCheck, FiInfo } from 'react-icons/fi';

const availableSpecialties = [
    'বিল্ডিং পেইন্টিং',
    'ইন্টেরিয়র পেইন্ট',
    'অ্যালুমিনিয়াম/উড বার্নিশ',
    'ওয়ালপেপার ও স্টেনসিল',
    'ওয়েদার কোট/এক্সটেরিয়র',
    'পুটিং ও প্রাইমার'
];

const upazilaList = [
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

export default function RangMistriFormModal({ isOpen, onClose, onSubmit, isSubmitting }) {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        alternatePhone: '',
        photo: '',
        experienceYears: '',
        specialties: ['বিল্ডিং পেইন্টিং'],
        dailyWage: '',
        upazila: 'দিনাজপুর সদর',
        address: '',
        isAvailable: true,
        description: ''
    });

    const [phoneError, setPhoneError] = useState('');

    if (!isOpen) return null;

    const validatePhone = (phone) => {
        const clean = phone.replace(/[-\s]/g, '');
        const bdRegex = /^01[3-9]\d{8}$/;
        return bdRegex.test(clean);
    };

    const handlePhoneChange = (e) => {
        const val = e.target.value;
        setFormData({ ...formData, phone: val });
        if (val && !validatePhone(val)) {
            setPhoneError('সঠিক ১২ সংখ্যার মোবাইল নম্বর দিন (যেমন: 01712345678)');
        } else {
            setPhoneError('');
        }
    };

    const toggleSpecialty = (spec) => {
        let updated = [...formData.specialties];
        if (updated.includes(spec)) {
            if (updated.length > 1) {
                updated = updated.filter(s => s !== spec);
            }
        } else {
            updated.push(spec);
        }
        setFormData({ ...formData, specialties: updated });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validatePhone(formData.phone)) {
            setPhoneError('অনুগ্রহ করে সঠিক মোবাইল নম্বর প্রদান করুন');
            return;
        }
        onSubmit({
            ...formData,
            experienceYears: Number(formData.experienceYears) || 0,
            dailyWage: formData.dailyWage ? Number(formData.dailyWage) : null
        });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
            <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-100 my-8">
                
                {/* Modal Header */}
                <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between z-10">
                    <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-2xl bg-teal-50 text-[#0E7C7B] flex items-center justify-center font-extrabold text-lg">
                            🎨
                        </div>
                        <div>
                            <h2 className="text-lg font-black text-[#111111]">নতুন রং মিস্ত্রি যুক্ত করুন</h2>
                            <p className="text-xs text-gray-500 font-medium">দিনাজপুর স্মার্ট সিটি প্ল্যাটফর্মে তথ্য জমা দিন</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 flex items-center justify-center transition-colors"
                    >
                        <FiX className="w-5 h-5" />
                    </button>
                </div>

                {/* Form Body */}
                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    
                    {/* Notice */}
                    <div className="p-3.5 rounded-2xl bg-teal-50/80 border border-teal-200/80 flex items-start space-x-3 text-xs text-[#0E7C7B] font-semibold">
                        <FiInfo className="w-4 h-4 flex-shrink-0 mt-0.5" />
                        <span>আপনার তথ্য পর্যালোচনার জন্য জমা হবে, অনুমোদনের পর এটি তালিকায় প্রকাশ পাবে।</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        
                        {/* Name */}
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1.5">
                                মিস্ত্রির নাম <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <FiUser className="absolute left-3 top-3 text-gray-400 text-sm" />
                                <input
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    placeholder="যেমন: মোঃ আনোয়ার হোসেন"
                                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E7C7B] outline-none text-xs sm:text-sm font-medium"
                                />
                            </div>
                        </div>

                        {/* Phone */}
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1.5">
                                মোবাইল নম্বর <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <FiPhone className="absolute left-3 top-3 text-gray-400 text-sm" />
                                <input
                                    type="tel"
                                    required
                                    value={formData.phone}
                                    onChange={handlePhoneChange}
                                    placeholder="01712345678"
                                    className={`w-full pl-9 pr-3 py-2.5 rounded-xl border outline-none text-xs sm:text-sm font-medium ${
                                        phoneError ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-[#0E7C7B]'
                                    }`}
                                />
                            </div>
                            {phoneError && <p className="text-[11px] text-red-500 mt-1 font-semibold">{phoneError}</p>}
                        </div>

                        {/* Alternate Phone */}
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1.5">বিকল্প ফোন (ঐচ্ছিক)</label>
                            <input
                                type="tel"
                                value={formData.alternatePhone}
                                onChange={(e) => setFormData({ ...formData, alternatePhone: e.target.value })}
                                placeholder="01812345678"
                                className="w-full px-3 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E7C7B] outline-none text-xs sm:text-sm font-medium"
                            />
                        </div>

                        {/* Experience Years */}
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1.5">অভিজ্ঞতা (বছর)</label>
                            <div className="relative">
                                <FiCalendar className="absolute left-3 top-3 text-gray-400 text-sm" />
                                <input
                                    type="number"
                                    min="0"
                                    max="60"
                                    value={formData.experienceYears}
                                    onChange={(e) => setFormData({ ...formData, experienceYears: e.target.value })}
                                    placeholder="যেমন: ১০"
                                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E7C7B] outline-none text-xs sm:text-sm font-medium"
                                />
                            </div>
                        </div>

                        {/* Daily Wage */}
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1.5">দৈনিক মজুরি (৳, ঐচ্ছিক)</label>
                            <div className="relative">
                                <FiDollarSign className="absolute left-3 top-3 text-gray-400 text-sm" />
                                <input
                                    type="number"
                                    min="0"
                                    value={formData.dailyWage}
                                    onChange={(e) => setFormData({ ...formData, dailyWage: e.target.value })}
                                    placeholder="যেমন: ৯০০"
                                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E7C7B] outline-none text-xs sm:text-sm font-medium"
                                />
                            </div>
                        </div>

                        {/* Upazila */}
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1.5">উপজেলা <span className="text-red-500">*</span></label>
                            <select
                                value={formData.upazila}
                                onChange={(e) => setFormData({ ...formData, upazila: e.target.value })}
                                className="w-full px-3 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E7C7B] outline-none text-xs sm:text-sm font-medium bg-white"
                            >
                                {upazilaList.map(u => (
                                    <option key={u} value={u}>{u}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Address */}
                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1.5">
                            নির্দিষ্ট ঠিকানা/এলাকা <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <FiMapPin className="absolute left-3 top-3 text-gray-400 text-sm" />
                            <input
                                type="text"
                                required
                                value={formData.address}
                                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                placeholder="যেমন: কালীতলা মেইন রোড, দিনাজপুর সদর"
                                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E7C7B] outline-none text-xs sm:text-sm font-medium"
                            />
                        </div>
                    </div>

                    {/* Photo URL */}
                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1.5">ছবি লিঙ্ক / URL (ঐচ্ছিক)</label>
                        <input
                            type="url"
                            value={formData.photo}
                            onChange={(e) => setFormData({ ...formData, photo: e.target.value })}
                            placeholder="https://example.com/photo.jpg"
                            className="w-full px-3 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E7C7B] outline-none text-xs sm:text-sm font-medium"
                        />
                    </div>

                    {/* Specialties Multi Select Chips */}
                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-2">
                            বিশেষজ্ঞতা / কাজের ধরন (অন্তত ১টি সিলেক্ট করুন) <span className="text-red-500">*</span>
                        </label>
                        <div className="flex flex-wrap gap-2">
                            {availableSpecialties.map((spec) => {
                                const isSelected = formData.specialties.includes(spec);
                                return (
                                    <button
                                        type="button"
                                        key={spec}
                                        onClick={() => toggleSpecialty(spec)}
                                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 ${
                                            isSelected 
                                                ? 'bg-[#0E7C7B] text-white shadow-xs' 
                                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        }`}
                                    >
                                        {isSelected && <FiCheck className="w-3.5 h-3.5" />}
                                        <span>{spec}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1.5">বিবরণ (ঐচ্ছিক)</label>
                        <textarea
                            rows="3"
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            placeholder="রঙের ব্র্যান্ড, বিশেষ কভারেজ বা অভিজ্ঞতা সম্পর্কে লিখুন..."
                            className="w-full p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E7C7B] outline-none text-xs sm:text-sm font-medium resize-none"
                        ></textarea>
                    </div>

                    {/* Submit Button */}
                    <div className="pt-2 flex items-center justify-end space-x-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-5 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs transition-colors"
                        >
                            বাতিল
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="px-6 py-2.5 rounded-xl bg-[#0E7C7B] hover:bg-[#0A5C5B] text-white font-extrabold text-xs shadow-md hover:shadow-lg transition-all flex items-center space-x-2 disabled:opacity-50"
                        >
                            {isSubmitting ? 'জমা হচ্ছে...' : 'তথ্য জমা দিন'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
