'use client';
import React, { useState } from 'react';
import { FiX, FiCheckCircle } from 'react-icons/fi';

const UPAZILAS = [
    'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const SERVICE_TYPES = [
    'ডেন্টাল সার্জারি & রুট ক্যানেল',
    'দাঁত বাঁধানো & ক্রাউন ব্রীজ',
    'অর্থোডন্টিক্স & ব্রেসেস সাজানো',
    'লেজার স্কেলিং & ওরাল কেয়ার'
];

const SPECIALTY_OPTIONS = [
    'ব্যথামুক্ত রুট ক্যানেল ট্রিকমেন্ট (RCT)',
    'আক্কেল দাঁতের (Wisdom Tooth) সার্জারি',
    'আল্ট্রাসনিক ডেন্টাল স্কেলিং & পলিশিং',
    'পোর্সেলিন & জিরকোনিয়া ডেন্টাল ক্রাউন',
    'দাঁত সোজা করার মেটাল ও সিরামিক ব্রেসেস',
    'শিশুদের দাঁতের যত্ন ও ডেন্টাল ফিলিং'
];

export default function DentistryFormModal({ isOpen, onClose, onSubmit, isSubmitting }) {
    const [formData, setFormData] = useState({
        name: '',
        degrees: 'BDS, PGT',
        hospitalAffiliation: '',
        phone: '',
        alternatePhone: '',
        serviceType: 'ডেন্টাল সার্জারি & রুট ক্যানেল',
        experienceYears: 8,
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
                <div className="bg-gradient-to-r from-cyan-950 via-teal-950 to-blue-900 text-white p-6 relative">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full backdrop-blur-md transition-colors"
                    >
                        <FiX className="w-5 h-5" />
                    </button>
                    <h2 className="text-lg sm:text-xl font-black">দন্ত চিকিৎসক বা ডেন্টাল ক্লিনিক যুক্ত করুন</h2>
                    <p className="text-xs text-cyan-200 mt-1 font-medium">
                        দিনাজপুর স্মার্ট সিটি প্ল্যাটফর্মে ডেন্টাল সার্জন বা ক্লিনিকের তথ্য বিনামূল্যে রেজিস্টার করুন।
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto flex-1 text-gray-800 text-xs">
                    <div>
                        <label className="block font-bold text-gray-700 mb-1">ডাক্তার বা ক্লিনিকের নাম *</label>
                        <input
                            type="text"
                            name="name"
                            required
                            placeholder="যেমন: ডাঃ মোঃ শরিফুল ইসলাম (ডেন্টাল সার্জন)"
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 font-semibold"
                        />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block font-bold text-gray-700 mb-1">ডিগ্রী / শিক্ষাগত যোগ্যতা</label>
                            <input
                                type="text"
                                name="degrees"
                                placeholder="যেমন: BDS, PGT (Oral Surgery)"
                                value={formData.degrees}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 font-semibold"
                            />
                        </div>
                        <div>
                            <label className="block font-bold text-gray-700 mb-1">হাসপাতাল / পদবী</label>
                            <input
                                type="text"
                                name="hospitalAffiliation"
                                placeholder="যেমন: সহকারী অধ্যাপক (ডেন্টাল), দিনাজপুর মেডিকেল"
                                value={formData.hospitalAffiliation}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 font-semibold"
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
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 font-semibold"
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
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 font-semibold"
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
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 font-bold bg-white cursor-pointer"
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
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 font-bold bg-white cursor-pointer"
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
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 font-semibold"
                            />
                        </div>
                        <div>
                            <label className="block font-bold text-gray-700 mb-1">ভিজিটিং ফি (৳)</label>
                            <input
                                type="number"
                                name="visitingFee"
                                placeholder="যেমন: 500"
                                value={formData.visitingFee}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 font-semibold"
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
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 font-semibold"
                        />
                    </div>

                    <div>
                        <label className="block font-bold text-gray-700 mb-1">চেম্বার / ক্লিনিকের ঠিকানা *</label>
                        <input
                            type="text"
                            name="address"
                            required
                            placeholder="যেমন: মেডিক্যাল মোড়, ডেন্টাল কেয়ার ভবন, দিনাজপুর সদর"
                            value={formData.address}
                            onChange={handleChange}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 font-semibold"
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
                                                ? 'bg-cyan-50 border-cyan-300 text-cyan-900 font-bold' 
                                                : 'bg-gray-50 border-gray-200 text-gray-700 font-medium hover:bg-gray-100'
                                        }`}
                                    >
                                        <FiCheckCircle className={`w-4 h-4 flex-shrink-0 ${isChecked ? 'text-cyan-600' : 'text-gray-300'}`} />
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
                            placeholder="ডাক্তার বা ডেন্টাল ক্লিনিকের বিশেষ সুযোগ-সুবিধা সম্পর্কে লিখুন..."
                            value={formData.description}
                            onChange={handleChange}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 font-medium"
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
                            className="px-6 py-2.5 rounded-xl bg-cyan-800 hover:bg-cyan-900 text-white font-extrabold shadow-md disabled:opacity-50"
                        >
                            {isSubmitting ? 'জমা দেওয়া হচ্ছে...' : 'আবেদন জমা দিন'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
