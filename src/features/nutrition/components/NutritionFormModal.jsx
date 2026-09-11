'use client';
import React, { useState } from 'react';
import { FiX, FiUser, FiPhone, FiMapPin, FiAward, FiClock, FiDollarSign, FiCheckCircle } from 'react-icons/fi';

const UPAZILAS = [
    'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const NUTRITION_SERVICES = [
    'ক্লিনিক্যাল নিউট্রিশনিস্ট & ডায়েটিশিয়ান',
    'ওজন নিয়ন্ত্রণ (Weight Gain/Loss) ডায়েট চার্ট',
    'ডায়াবেটিস & কিডনি রোগীদের নিউট্রিশন প্ল্যান',
    'শিশু & মাতৃত্বকালীন পুষ্টি বিশেষজ্ঞ (Maternal & Child Nutrition)',
    'থাইরয়েড & পিসিওএস (PCOS/PCOD) ডায়েট বিশেষজ্ঞ',
    'স্পোর্টস & জিম নিউট্রিশন বিশেষজ্ঞ (Sports Nutrition)'
];

export default function NutritionFormModal({ isOpen, onClose, onSubmit, isSubmitting }) {
    const [formData, setFormData] = useState({
        name: '',
        degrees: '',
        hospitalAffiliation: '',
        phone: '',
        alternatePhone: '',
        serviceType: NUTRITION_SERVICES[0],
        experienceYears: '',
        specialtiesText: '',
        visitingFee: '',
        chamberTime: '',
        upazila: 'দিনাজপুর সদর',
        address: '',
        description: ''
    });

    if (!isOpen) return null;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const specialties = formData.specialtiesText
            ? formData.specialtiesText.split(',').map(s => s.trim()).filter(Boolean)
            : ['ক্লিনিক্যাল নিউট্রিশন সেবামূল তালিকা'];

        onSubmit({
            ...formData,
            experienceYears: Number(formData.experienceYears) || 1,
            visitingFee: Number(formData.visitingFee) || 500,
            specialties,
            status: 'pending'
        });
    };

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div 
                className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-emerald-100 animate-in fade-in zoom-in duration-200"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Modal Header */}
                <div className="bg-gradient-to-r from-emerald-950 via-teal-950 to-slate-900 p-5 text-white flex items-center justify-between">
                    <div>
                        <h2 className="text-lg font-black text-white">পুষ্টি বিশেষজ্ঞ ও ডায়েটিশিয়ান নিবন্ধন</h2>
                        <p className="text-xs text-emerald-200/90 font-medium">দিনাজপুর স্মার্ট সার্ভিস ডিরেক্টরিতে অন্তর্ভুক্তির আবেদন করুন</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                    >
                        <FiX className="w-5 h-5" />
                    </button>
                </div>

                {/* Form Body */}
                <form onSubmit={handleSubmit} className="p-6 space-y-4 text-left max-h-[75vh] overflow-y-auto">
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1">নাম *</label>
                            <input
                                type="text"
                                name="name"
                                required
                                placeholder="ডাঃ ফারহানা ইয়াসমিন (নিউট্রিশনিস্ট)"
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-800"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1">ডিগ্রী & যোগ্যতা *</label>
                            <input
                                type="text"
                                name="degrees"
                                required
                                placeholder="BSc & MSc (Food & Nutrition), PGD (Dietetics)"
                                value={formData.degrees}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-800"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1">সেবার ক্যাটাগরি *</label>
                            <select
                                name="serviceType"
                                value={formData.serviceType}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-emerald-800 bg-white"
                            >
                                {NUTRITION_SERVICES.map(service => (
                                    <option key={service} value={service}>{service}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1">অভিজ্ঞতা (বছর) *</label>
                            <input
                                type="number"
                                name="experienceYears"
                                required
                                min="0"
                                placeholder="10"
                                value={formData.experienceYears}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-800"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1">ফোন নম্বর (সিরিয়ালের জন্য) *</label>
                            <input
                                type="text"
                                name="phone"
                                required
                                placeholder="01712-XXXXXX"
                                value={formData.phone}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-800"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1">উপজেলা *</label>
                            <select
                                name="upazila"
                                value={formData.upazila}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-emerald-800 bg-white"
                            >
                                {UPAZILAS.map(up => (
                                    <option key={up} value={up}>{up}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1">পরামর্শ ফি (টাকা)</label>
                            <input
                                type="number"
                                name="visitingFee"
                                placeholder="600"
                                value={formData.visitingFee}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-800"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1">চেম্বার সময়সূচী</label>
                            <input
                                type="text"
                                name="chamberTime"
                                placeholder="বিকাল ৪:০০ - রাত ৮:০০ (শুক্রবার বন্ধ)"
                                value={formData.chamberTime}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-800"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">কর্মস্থল / হাসপাতাল সংযুক্তি</label>
                        <input
                            type="text"
                            name="hospitalAffiliation"
                            placeholder="দিনাজপুর এম আব্দুর রহিম মেডিকেল কলেজ হাসপাতাল"
                            value={formData.hospitalAffiliation}
                            onChange={handleChange}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-800"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">বিশেষ সেবাসমূহ (কমা দিয়ে আলাদা করুন)</label>
                        <input
                            type="text"
                            name="specialtiesText"
                            placeholder="ওজন বৃদ্ধি, মেদ ঝরানো ডায়েট, কিডনি ডায়েট চার্ট"
                            value={formData.specialtiesText}
                            onChange={handleChange}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-800"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">চেম্বার ঠিকানা *</label>
                        <input
                            type="text"
                            name="address"
                            required
                            placeholder="হাসপাতাল মোড়, নিউট্রিশন পয়েন্ট (২য় তলা), দিনাজপুর সদর"
                            value={formData.address}
                            onChange={handleChange}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-800"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">সংক্ষিপ্ত বিবরণ</label>
                        <textarea
                            name="description"
                            rows="2"
                            placeholder="আপনার চিকিৎসা অভিজ্ঞতা ও রোগীদের ডায়েট সেবার সংক্ষেপ..."
                            value={formData.description}
                            onChange={handleChange}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-800"
                        ></textarea>
                    </div>

                    <div className="pt-3 border-t border-gray-100 flex items-center justify-end space-x-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold transition-colors"
                        >
                            বাতিল
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="px-5 py-2.5 rounded-xl bg-emerald-950 hover:bg-slate-900 text-white text-xs font-extrabold shadow-md transition-all flex items-center space-x-1.5"
                        >
                            {isSubmitting ? (
                                <span>জমা হচ্ছে...</span>
                            ) : (
                                <>
                                    <FiCheckCircle className="w-4 h-4" />
                                    <span>নিবন্ধন জমা দিন</span>
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
