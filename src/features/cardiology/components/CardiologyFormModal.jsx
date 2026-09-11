'use client';
import React, { useState } from 'react';
import { FiX, FiCheckCircle } from 'react-icons/fi';

const UPAZILAS = [
    'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const SERVICE_TYPES = [
    'হৃদরোগ বিশেষজ্ঞ ও কনসালটেন্ট',
    'ইকোকার্ডিওগ্রাফি & ইসিজি ডায়াগনস্টিক',
    'জরুরি হার্ট অ্যাটাক & সিসিইউ কেয়ার',
    'এনজিওগ্রাম & পেসমেকার কেয়ার'
];

const SPECIALTY_OPTIONS = [
    'উচ্চ রক্তচাপ & বুক ব্যথার চিকিৎসা',
    '২ডি ইকোকার্ডিওগ্রাম & ইসিজি',
    'হার্ট ব্লক & এনজিনা কেয়ার',
    '২৪ ঘণ্টা হোল্টার মনিটরিং & পেসমেকার',
    'জরুরি সিসিইউ ও অক্সিজেন সাপোর্ট',
    'ডায়াবেটিসজনিত হৃদরোগ জটিলতা'
];

export default function CardiologyFormModal({ isOpen, onClose, onSubmit, isSubmitting }) {
    const [formData, setFormData] = useState({
        name: '',
        degrees: 'MBBS, FCPS (Cardiology)',
        hospitalAffiliation: '',
        phone: '',
        alternatePhone: '',
        serviceType: 'হৃদরোগ বিশেষজ্ঞ ও কনসালটেন্ট',
        experienceYears: 10,
        visitingFee: '',
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:০০',
        upazila: 'দিনাজপুর সদর',
        address: '',
        description: '',
        specialties: []
    });

    if (!isOpen) return null;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSpecialtyToggle = (item) => {
        setFormData(prev => {
            const current = prev.specialties || [];
            if (current.includes(item)) {
                return { ...prev, specialties: current.filter(i => i !== item) };
            } else {
                return { ...prev, specialties: [...current, item] };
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
                <div className="bg-gradient-to-r from-red-950 via-rose-950 to-red-900 text-white p-6 relative">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full backdrop-blur-md transition-colors"
                    >
                        <FiX className="w-5 h-5" />
                    </button>
                    <h2 className="text-lg sm:text-xl font-black">হৃদরোগ বিশেষজ্ঞ বা সেন্টার যুক্ত করুন</h2>
                    <p className="text-xs text-red-200 mt-1 font-medium">
                        দিনাজপুর স্মার্ট সিটি প্ল্যাটফর্মে হৃদরোগ বিশেষজ্ঞ ডাক্তার বা কার্ডিয়াক ডায়াগনস্টিক তথ্য রেজিস্টার করুন।
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto flex-1 text-gray-800 text-xs">
                    <div>
                        <label className="block font-bold text-gray-700 mb-1">ডাক্তার বা প্রতিষ্ঠানের নাম *</label>
                        <input
                            type="text"
                            name="name"
                            required
                            placeholder="যেমন: ডাঃ মোঃ মোস্তফা কামাল (কার্ডিওলজিস্ট)"
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-500 font-semibold"
                        />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block font-bold text-gray-700 mb-1">ডিগ্রী / শিক্ষাগত যোগ্যতা</label>
                            <input
                                type="text"
                                name="degrees"
                                placeholder="যেমন: MBBS, FCPS (Cardiology), MD"
                                value={formData.degrees}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-500 font-semibold"
                            />
                        </div>
                        <div>
                            <label className="block font-bold text-gray-700 mb-1">হাসপাতাল / পদবী</label>
                            <input
                                type="text"
                                name="hospitalAffiliation"
                                placeholder="যেমন: কনসালটেন্ট (কার্ডিওলজি), দিনাজপুর মেডিকেল"
                                value={formData.hospitalAffiliation}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-500 font-semibold"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block font-bold text-gray-700 mb-1">মোবাইল নম্বর (সিরিয়াল) *</label>
                            <input
                                type="tel"
                                name="phone"
                                required
                                placeholder="01711-XXXXXX"
                                value={formData.phone}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-500 font-semibold"
                            />
                        </div>
                        <div>
                            <label className="block font-bold text-gray-700 mb-1">বিকল্প মোবাইল (ঐচ্ছিক)</label>
                            <input
                                type="tel"
                                name="alternatePhone"
                                placeholder="01811-XXXXXX"
                                value={formData.alternatePhone}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-500 font-semibold"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block font-bold text-gray-700 mb-1">প্রধান সেবা ক্যাটাগরি</label>
                            <select
                                name="serviceType"
                                value={formData.serviceType}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-500 font-bold bg-white cursor-pointer"
                            >
                                {SERVICE_TYPES.map(st => (
                                    <option key={st} value={st}>{st}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block font-bold text-gray-700 mb-1">উপজেলা নির্বাচন করুন *</label>
                            <select
                                name="upazila"
                                value={formData.upazila}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-500 font-bold bg-white cursor-pointer"
                            >
                                {UPAZILAS.map(u => (
                                    <option key={u} value={u}>{u}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block font-bold text-gray-700 mb-1">অভিজ্ঞতার বছর</label>
                            <input
                                type="number"
                                name="experienceYears"
                                min="0"
                                max="60"
                                value={formData.experienceYears}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-500 font-semibold"
                            />
                        </div>
                        <div>
                            <label className="block font-bold text-gray-700 mb-1">ভিজিটিং ফি (৳)</label>
                            <input
                                type="number"
                                name="visitingFee"
                                placeholder="যেমন: 1000"
                                value={formData.visitingFee}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-500 font-semibold"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block font-bold text-gray-700 mb-1">চেম্বার সময়সূচী</label>
                        <input
                            type="text"
                            name="chamberTime"
                            placeholder="যেমন: বিকাল ৪:০০ - রাত ৮:০০ (শুক্রবার বন্ধ)"
                            value={formData.chamberTime}
                            onChange={handleChange}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-500 font-semibold"
                        />
                    </div>

                    <div>
                        <label className="block font-bold text-gray-700 mb-1">চেম্বার / ডায়াগনস্টিক ঠিকানা *</label>
                        <input
                            type="text"
                            name="address"
                            required
                            placeholder="যেমন: মেডিক্যাল মোড়, হার্ট কেয়ার ভবন, দিনাজপুর সদর"
                            value={formData.address}
                            onChange={handleChange}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-500 font-semibold"
                        />
                    </div>

                    <div>
                        <label className="block font-bold text-gray-700 mb-1">বিশেষ সেবা (টিক দিন)</label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1">
                            {SPECIALTY_OPTIONS.map((item) => {
                                const isChecked = formData.specialties.includes(item);
                                return (
                                    <button
                                        type="button"
                                        key={item}
                                        onClick={() => handleSpecialtyToggle(item)}
                                        className={`flex items-center space-x-2 p-2 rounded-xl text-left border transition-all ${
                                            isChecked 
                                                ? 'bg-red-50 border-red-300 text-red-900 font-bold' 
                                                : 'bg-gray-50 border-gray-200 text-gray-700 font-medium hover:bg-gray-100'
                                        }`}
                                    >
                                        <FiCheckCircle className={`w-4 h-4 flex-shrink-0 ${isChecked ? 'text-red-600' : 'text-gray-300'}`} />
                                        <span className="text-[11px]">{item}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <div>
                        <label className="block font-bold text-gray-700 mb-1">সংক্ষিপ্ত বিবরণ</label>
                        <textarea
                            name="description"
                            rows={3}
                            placeholder="ডাক্তারের বিশেষ অভিজ্ঞতা ও চিকিৎসার ধরণ সম্পর্কে লিখুন..."
                            value={formData.description}
                            onChange={handleChange}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-500 font-medium"
                        />
                    </div>

                    <div className="pt-3 border-t border-gray-100 flex items-center justify-end space-x-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-5 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold"
                        >
                            বাতিল
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="px-6 py-2.5 rounded-xl bg-red-800 hover:bg-red-900 text-white font-extrabold shadow-md disabled:opacity-50"
                        >
                            {isSubmitting ? 'জমা দেওয়া হচ্ছে...' : 'আবেদন জমা দিন'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
