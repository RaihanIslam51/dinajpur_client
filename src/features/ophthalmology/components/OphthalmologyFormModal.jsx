'use client';
import React, { useState } from 'react';
import { FiX, FiCheckCircle } from 'react-icons/fi';

const UPAZILAS = [
    'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const SERVICE_TYPES = [
    'চক্ষু রোগ বিশেষজ্ঞ & ফেকো সার্জন',
    'বিশেষায়িত চক্ষু হাসপাতাল & অপটিক্যাল কেন্দ্র',
    'শিশু চক্ষু রোগ & ছানি-টেরাবাক বিশেষজ্ঞ',
    'কম্পিউটারাইজড পাওয়ার চশমা & ভিশন কেয়ার'
];

const SPECIALTY_OPTIONS = [
    'মাইক্রো সার্জন ফেকো সার্জারি (ব্যথমুক্ত ও সেলাইবিহীন ছানি অপারেশন)',
    'গ্লকোমা (চোখের চাপ) ও রেটিনা ডায়াবেটিক রেটিনোপ্যাথি চিকিৎসা',
    'কম্পিউটারাইজড চশমা পাওয়ার ও দৃষ্টিশক্তি পরীক্ষা',
    'শিশুদের চালসে/টেরা চোখ (Squint) সংশোধন অপারেশন',
    'চোখের মাংস বৃদ্ধি (Pterygium) গ্রাফটিং অপারেশন',
    'চোখের পানি নালি বন্ধ (Dacryocystitis) পরীক্ষা',
    'অটো রিফ্র্যাক্টোমিটার দ্বারা ডিজিটাল চশমার গ্লাস নির্বাচন'
];

export default function OphthalmologyFormModal({ isOpen, onClose, onSubmit, isSubmitting }) {
    const [formData, setFormData] = useState({
        name: '',
        degrees: '',
        hospitalAffiliation: '',
        phone: '',
        alternatePhone: '',
        serviceType: 'চক্ষু রোগ বিশেষজ্ঞ & ফেকো সার্জন',
        experienceYears: 10,
        visitingFee: 700,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:৩০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: '',
        description: '',
        photo: '',
        specialties: [
            'ছানি অপসারণ & লেজার ফেকো সার্জারি (Phaco Surgery)',
            'গ্লকোমা, কর্নিয়া & কম্পিউটার ভিশন কেয়ার'
        ]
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
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
            <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-sky-100 transform transition-all">
                
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-950 via-sky-950 to-indigo-900 text-white p-6 relative">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full transition-colors"
                    >
                        <FiX className="w-5 h-5" />
                    </button>
                    <h2 className="text-xl font-black text-white">
                        চক্ষু রোগ বিশেষজ্ঞ / চক্ষু হাসপাতাল রেজিস্টার করুন
                    </h2>
                    <p className="text-xs text-sky-200 mt-1 font-medium">
                        দিনাজপুর স্মার্ট সিটি প্ল্যাটফর্মে আপনার চক্ষু চেম্বার বা অপটিক্যাল ক্লিনিক যুক্ত করুন
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1">ডাক্তার / চক্ষু হাসপাতালের নাম *</label>
                            <input
                                type="text"
                                name="name"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="উদাঃ ডাঃ মোঃ হাবিবুর রহমান (ফেকো সার্জন)"
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:ring-2 focus:ring-sky-600 outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1">ডিগ্রী / শিক্ষাগত যোগ্যতা</label>
                            <input
                                type="text"
                                name="degrees"
                                value={formData.degrees}
                                onChange={handleChange}
                                placeholder="উদাঃ MBBS, DO, FCPS (Eye), MS (Ophthalmology)"
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:ring-2 focus:ring-sky-600 outline-none"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1">কর্মস্থল / হাসপাতাল পদবী</label>
                            <input
                                type="text"
                                name="hospitalAffiliation"
                                value={formData.hospitalAffiliation}
                                onChange={handleChange}
                                placeholder="উদাঃ প্রফেসর (চক্ষু বিভাগ), দিনাজপুর মেডিকেল কলেজ"
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:ring-2 focus:ring-sky-600 outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1">সেবার ধরন *</label>
                            <select
                                name="serviceType"
                                value={formData.serviceType}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-bold focus:ring-2 focus:ring-sky-600 outline-none"
                            >
                                {SERVICE_TYPES.map((st) => (
                                    <option key={st} value={st}>{st}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1">মোবাইল নম্বর (সিরিয়ালের জন্য) *</label>
                            <input
                                type="text"
                                name="phone"
                                required
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="01712-XXXXXX"
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:ring-2 focus:ring-sky-600 outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1">বিকল্প মোবাইল নম্বর (ঐচ্ছিক)</label>
                            <input
                                type="text"
                                name="alternatePhone"
                                value={formData.alternatePhone}
                                onChange={handleChange}
                                placeholder="01819-XXXXXX"
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:ring-2 focus:ring-sky-600 outline-none"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1">অভিজ্ঞতা (বছর)</label>
                            <input
                                type="number"
                                name="experienceYears"
                                value={formData.experienceYears}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:ring-2 focus:ring-sky-600 outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1">ভিজিটিং ফি (৳)</label>
                            <input
                                type="number"
                                name="visitingFee"
                                value={formData.visitingFee}
                                onChange={handleChange}
                                placeholder="700"
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:ring-2 focus:ring-sky-600 outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1">উপজেলা *</label>
                            <select
                                name="upazila"
                                value={formData.upazila}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-bold focus:ring-2 focus:ring-sky-600 outline-none"
                            >
                                {UPAZILAS.map((up) => (
                                    <option key={up} value={up}>{up}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">চেম্বার সময়সূচী</label>
                        <input
                            type="text"
                            name="chamberTime"
                            value={formData.chamberTime}
                            onChange={handleChange}
                            placeholder="উদাঃ বিকাল ৪:০০ - রাত ৮:৩০ (শুক্রবার বন্ধ)"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:ring-2 focus:ring-sky-600 outline-none"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">চেম্বার / হাসপাতালের পূর্ণাঙ্গ ঠিকানা *</label>
                        <input
                            type="text"
                            name="address"
                            required
                            value={formData.address}
                            onChange={handleChange}
                            placeholder="উদাঃ মেডিক্যাল রোড, দিনাজপুর আই অ্যান্ড ফেকো সেন্টার (২য় তলা), দিনাজপুর সদর"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:ring-2 focus:ring-sky-600 outline-none"
                        />
                    </div>

                    {/* Specialties Multi-select */}
                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1.5">বিশেষ সেবা & চিকিৎসাসমূহ সিলেক্ট করুন</label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {SPECIALTY_OPTIONS.map((spec) => {
                                const isChecked = formData.specialties.includes(spec);
                                return (
                                    <button
                                        type="button"
                                        key={spec}
                                        onClick={() => handleSpecialtyToggle(spec)}
                                        className={`px-3 py-2 rounded-xl text-left text-xs font-bold border transition-all flex items-center justify-between ${
                                            isChecked 
                                                ? 'bg-sky-50 border-sky-300 text-sky-950 shadow-2xs' 
                                                : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'
                                        }`}
                                    >
                                        <span className="truncate pr-2">{spec}</span>
                                        {isChecked && <FiCheckCircle className="w-4 h-4 text-sky-700 flex-shrink-0" />}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">ছবি / লোগো URL (ঐচ্ছিক)</label>
                        <input
                            type="url"
                            name="photo"
                            value={formData.photo}
                            onChange={handleChange}
                            placeholder="https://example.com/photo.jpg"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:ring-2 focus:ring-sky-600 outline-none"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">বিবরণ / বিস্তারিত পরিচিতি (ঐচ্ছিক)</label>
                        <textarea
                            name="description"
                            rows={3}
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="ডাক্তারের অভিজ্ঞতা, চক্ষু ফেকো অপারেশন সুবিধা ও চিকিৎসা সম্পর্কে লিখুন..."
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:ring-2 focus:ring-sky-600 outline-none"
                        />
                    </div>

                    {/* Submit Button */}
                    <div className="pt-3 border-t border-gray-100 flex items-center justify-end space-x-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-5 py-2.5 rounded-xl text-xs font-bold text-gray-600 hover:bg-gray-100 transition-colors"
                        >
                            বাতিল
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="px-6 py-2.5 rounded-xl bg-blue-950 hover:bg-slate-900 text-white text-xs font-extrabold shadow-md transition-all flex items-center space-x-2"
                        >
                            {isSubmitting ? 'জমা দেওয়া হচ্ছে...' : 'আবেদন জমা দিন'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
