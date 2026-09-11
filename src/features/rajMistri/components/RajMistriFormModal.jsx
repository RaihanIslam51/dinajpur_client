'use client';
import React, { useState } from 'react';

const specialtyOptions = [
    'গাঁথুনি',
    'পলেস্তারা',
    'টাইলস',
    'ছাদ ঢালাই',
    'রঙের কাজ',
    'টয়লেট/বাথরুম ফিটিং',
    'অন্যান্য'
];

const upazilaOptions = [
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

export default function RajMistriFormModal({ isOpen, onClose, onSubmit, isSubmitting }) {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&w=600&q=80',
        experienceYears: 5,
        specialties: ['গাঁথুনি', 'পলেস্তারা'],
        dailyWage: '',
        division: 'রংপুর',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: '',
        isAvailable: true,
        description: '',
        workSampleImagesText: ''
    });

    const [phoneError, setPhoneError] = useState('');
    const [specialtyError, setSpecialtyError] = useState('');

    if (!isOpen) return null;

    const toggleSpecialty = (spec) => {
        setSpecialtyError('');
        if (formData.specialties.includes(spec)) {
            setFormData({
                ...formData,
                specialties: formData.specialties.filter(s => s !== spec)
            });
        } else {
            setFormData({
                ...formData,
                specialties: [...formData.specialties, spec]
            });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setPhoneError('');
        setSpecialtyError('');

        // BD Phone Number Validation
        const cleanPhone = formData.phone.replace(/[-\s]/g, '');
        if (!/^01[3-9]\d{8}$/.test(cleanPhone)) {
            setPhoneError('সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (e.g. 01712345678)');
            return;
        }

        if (formData.specialties.length === 0) {
            setSpecialtyError('কমপক্ষে একটি দক্ষতা নির্বাচন করুন');
            return;
        }

        const sampleImages = formData.workSampleImagesText
            .split(',')
            .map(url => url.trim())
            .filter(url => url.length > 0)
            .slice(0, 5);

        const payload = {
            ...formData,
            phone: cleanPhone,
            experienceYears: Number(formData.experienceYears) || 0,
            dailyWage: formData.dailyWage ? Number(formData.dailyWage) : null,
            workSampleImages: sampleImages
        };

        await onSubmit(payload);
    };

    return (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-2xl relative animate-fadeIn">
                
                {/* Header */}
                <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                    <div>
                        <span className="text-xs font-extrabold text-[#0E7C7B] uppercase tracking-wider">মিস্ত্রি সেবা</span>
                        <h2 className="text-xl sm:text-2xl font-black text-[#111111]">রাজ মিস্ত্রি যোগ করুন</h2>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 text-gray-400 hover:text-gray-700 bg-gray-100 rounded-full transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Name */}
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">
                            নাম <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="e.g. মোঃ রফিকুল ইসলাম"
                            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm font-medium"
                            required
                        />
                    </div>

                    {/* Phones */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">
                                মোবাইল নম্বর <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                placeholder="01712345678"
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm font-medium"
                                required
                            />
                            {phoneError && <p className="text-xs font-bold text-red-600 mt-1">{phoneError}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">
                                বিকল্প নম্বর (ঐচ্ছিক)
                            </label>
                            <input
                                type="text"
                                value={formData.alternatePhone}
                                onChange={(e) => setFormData({ ...formData, alternatePhone: e.target.value })}
                                placeholder="01812345678"
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm font-medium"
                            />
                        </div>
                    </div>

                    {/* Profile Photo & Experience */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">
                                প্রোফাইল ছবি (Photo URL)
                            </label>
                            <input
                                type="text"
                                value={formData.photo}
                                onChange={(e) => setFormData({ ...formData, photo: e.target.value })}
                                placeholder="https://..."
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm font-medium"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">
                                অভিজ্ঞতা (বছর)
                            </label>
                            <input
                                type="number"
                                min="0"
                                max="50"
                                value={formData.experienceYears}
                                onChange={(e) => setFormData({ ...formData, experienceYears: e.target.value })}
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm font-medium"
                            />
                        </div>
                    </div>

                    {/* Specialties Multi-select Chips */}
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">
                            দক্ষতা (Specialties) <span className="text-red-500">*</span>
                        </label>
                        <div className="flex flex-wrap gap-2">
                            {specialtyOptions.map(spec => {
                                const isSelected = formData.specialties.includes(spec);
                                return (
                                    <button
                                        key={spec}
                                        type="button"
                                        onClick={() => toggleSpecialty(spec)}
                                        className={`px-3.5 py-1.5 rounded-xl border text-xs font-bold transition-all ${
                                            isSelected
                                                ? 'bg-[#0E7C7B] text-white border-[#0E7C7B] shadow-xs'
                                                : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                                        }`}
                                    >
                                        {isSelected ? `✓ ${spec}` : `+ ${spec}`}
                                    </button>
                                );
                            })}
                        </div>
                        {specialtyError && <p className="text-xs font-bold text-red-600 mt-1.5">{specialtyError}</p>}
                    </div>

                    {/* Daily Wage & Upazila */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">
                                দৈনিক মজুরি (আনুমানিক ৳)
                            </label>
                            <input
                                type="number"
                                placeholder="e.g. 900"
                                value={formData.dailyWage}
                                onChange={(e) => setFormData({ ...formData, dailyWage: e.target.value })}
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm font-medium"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">
                                উপজেলা <span className="text-red-500">*</span>
                            </label>
                            <select
                                value={formData.upazila}
                                onChange={(e) => setFormData({ ...formData, upazila: e.target.value })}
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm font-medium bg-white"
                            >
                                {upazilaOptions.map(u => (
                                    <option key={u} value={u}>{u}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Detailed Address */}
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">
                            বিস্তারিত ঠিকানা
                        </label>
                        <input
                            type="text"
                            value={formData.address}
                            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                            placeholder="e.g. কালীতলা রোড, ওয়ার্ড নং ৪, দিনাজপুর সদর"
                            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm font-medium"
                        />
                    </div>

                    {/* Description / Bio */}
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">
                            সংক্ষিপ্ত বিবরণ / পূর্বের কাজের অভিজ্ঞতা
                        </label>
                        <textarea
                            rows={3}
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            placeholder="আপনার কাজের অভিজ্ঞতা বা স্পেশালিটি সম্পর্কে সংক্ষেপে লিখুন..."
                            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm font-medium"
                        ></textarea>
                    </div>

                    {/* Work Sample Images */}
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">
                            কাজের নমুনা ছবির লিঙ্কসমূহ (কমা দিয়ে সর্বোচ্চ ৫টি)
                        </label>
                        <input
                            type="text"
                            value={formData.workSampleImagesText}
                            onChange={(e) => setFormData({ ...formData, workSampleImagesText: e.target.value })}
                            placeholder="https://img1.jpg, https://img2.jpg"
                            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm font-medium"
                        />
                    </div>

                    {/* Is Available Toggle */}
                    <div className="flex items-center space-x-3 pt-2">
                        <input
                            type="checkbox"
                            id="isAvailableToggle"
                            checked={formData.isAvailable}
                            onChange={(e) => setFormData({ ...formData, isAvailable: e.target.checked })}
                            className="w-5 h-5 text-[#0E7C7B] rounded focus:ring-[#0E7C7B] cursor-pointer"
                        />
                        <label htmlFor="isAvailableToggle" className="text-sm font-bold text-gray-700 cursor-pointer">
                            বর্তমানে কাজের জন্য উপলব্ধ (Available for work)
                        </label>
                    </div>

                    {/* Submit Button */}
                    <div className="pt-3">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full py-3.5 px-6 rounded-xl bg-[#0E7C7B] hover:bg-[#0A5C5B] text-white font-extrabold text-base shadow-md hover:shadow-lg transition-all flex items-center justify-center space-x-2"
                        >
                            {isSubmitting ? (
                                <>
                                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                    <span>জমা দেওয়া হচ্ছে...</span>
                                </>
                            ) : (
                                <span>জমা দিন</span>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
