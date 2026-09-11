'use client';
import React, { useState } from 'react';
import { FiX, FiCheckCircle } from 'react-icons/fi';

const UPAZILAS = [
    'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const SERVICE_TYPES = [
    'ডায়াবেটিস, থাইরয়েড & হরমোন বিশেষজ্ঞ',
    'ডায়াবেটিস হাসপাতাল & ইনসুলিন ক্লিনিক',
    'থাইরয়েড, হরমোন & গ্রোথ ডিসঅর্ডার',
    'গর্ভকালীন ডায়াবেটিস (GDM) কেয়ার সেন্টার'
];

const SPECIALTY_OPTIONS = [
    'টাইপ-১ ও টাইপ-২ ইনসুলিন নির্ভর ডায়াবেটিস ব্যবস্থাপনা',
    'থাইরয়েড গণ্ডগোল, গলার গ্ল্যান্ড ফোলা ও গলগণ্ড রোগ',
    'পিসিওএস (PCOS) ও মহিলাদের অতিরিক্ত ওজন/হরমোন ভারসাম্যহীনতা',
    'গর্ভবতী মায়েদের ডায়াবেটিস (GDM) ডায়েট ও ইনসুলিন চার্ট',
    'ডায়াবেটিক ফুট (দাঁত ও পায়ের ক্ষত) বিশেষায়িত নার্সিং',
    'শিশুদের শারীরিক বৃদ্ধি কম হওয়া (Short Stature / Growth)',
    'স্থূলতা, ওবেসিটি ও মেটাবলিক ডিসঅর্ডার ম্যানেজমেন্ট'
];

export default function EndocrinologyFormModal({ isOpen, onClose, onSubmit, isSubmitting }) {
    const [formData, setFormData] = useState({
        name: '',
        degrees: '',
        hospitalAffiliation: '',
        phone: '',
        alternatePhone: '',
        serviceType: 'ডায়াবেটিস, থাইরয়েড & হরমোন বিশেষজ্ঞ',
        experienceYears: 6,
        visitingFee: 600,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:৩০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: '',
        description: '',
        photo: '',
        specialties: [
            'টাইপ-১ ও টাইপ-২ ইনসুলিন নির্ভর ডায়াবেটিস ব্যবস্থাপনা',
            'থাইরয়েড গণ্ডগোল, গলার গ্ল্যান্ড ফোলা ও গলগণ্ড রোগ'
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
            <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-emerald-100 transform transition-all">
                
                {/* Header */}
                <div className="bg-gradient-to-r from-emerald-950 via-teal-950 to-slate-900 text-white p-6 relative">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full transition-colors"
                    >
                        <FiX className="w-5 h-5" />
                    </button>
                    <h2 className="text-xl font-black text-white">
                        ডায়াবেটিস ও হরমোন রোগ বিশেষজ্ঞ / ক্লিনিক রেজিস্টার করুন
                    </h2>
                    <p className="text-xs text-emerald-200 mt-1 font-medium">
                        দিনাজপুর স্মার্ট সিটি প্ল্যাটফর্মে আপনার ডায়াবেটিস ও এন্ডোক্রাইনোলজি চেম্বার যুক্ত করুন
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1">ডাক্তার / চেম্বারের নাম *</label>
                            <input
                                type="text"
                                name="name"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="উদাঃ ডাঃ মোঃ মাহফুজুর রহমান"
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:ring-2 focus:ring-emerald-600 outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1">ডিগ্রী / শিক্ষাগত যোগ্যতা</label>
                            <input
                                type="text"
                                name="degrees"
                                value={formData.degrees}
                                onChange={handleChange}
                                placeholder="উদাঃ MBBS, DEM (BIRDEM), MD (Endocrinology)"
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:ring-2 focus:ring-emerald-600 outline-none"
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
                                placeholder="উদাঃ কনসালটেন্ট (এন্ডোক্রাইনোলজি), দিনাজপুর মেডিকেল কলেজ"
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:ring-2 focus:ring-emerald-600 outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1">সেবার ধরন *</label>
                            <select
                                name="serviceType"
                                value={formData.serviceType}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-bold focus:ring-2 focus:ring-emerald-600 outline-none"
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
                                placeholder="01713-XXXXXX"
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:ring-2 focus:ring-emerald-600 outline-none"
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
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:ring-2 focus:ring-emerald-600 outline-none"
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
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:ring-2 focus:ring-emerald-600 outline-none"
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
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:ring-2 focus:ring-emerald-600 outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1">উপজেলা *</label>
                            <select
                                name="upazila"
                                value={formData.upazila}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-bold focus:ring-2 focus:ring-emerald-600 outline-none"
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
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:ring-2 focus:ring-emerald-600 outline-none"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">চেম্বার / ক্লিনিকের পূর্ণাঙ্গ ঠিকানা *</label>
                        <input
                            type="text"
                            name="address"
                            required
                            value={formData.address}
                            onChange={handleChange}
                            placeholder="উদাঃ মেডিক্যাল মোড়, ডায়াবেটিস & থাইরয়েড কেয়ার সেন্টার (২য় তলা), দিনাজপুর সদর"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:ring-2 focus:ring-emerald-600 outline-none"
                        />
                    </div>

                    {/* Specialties Multi-select */}
                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1.5">বিশেষ সেবা ও চিকিৎসাসমূহ সিলেক্ট করুন</label>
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
                                                ? 'bg-emerald-50 border-emerald-300 text-emerald-900 shadow-2xs' 
                                                : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'
                                        }`}
                                    >
                                        <span className="truncate pr-2">{spec}</span>
                                        {isChecked && <FiCheckCircle className="w-4 h-4 text-emerald-700 flex-shrink-0" />}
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
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:ring-2 focus:ring-emerald-600 outline-none"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">বিবরণ / বিস্তারিত পরিচিতি (ঐচ্ছিক)</label>
                        <textarea
                            name="description"
                            rows={3}
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="ডাক্তারের অভিজ্ঞতা, চিকিৎসা সুবিধা ও সেবা সম্পর্কে লিখুন..."
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold focus:ring-2 focus:ring-emerald-600 outline-none"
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
                            className="px-6 py-2.5 rounded-xl bg-emerald-950 hover:bg-slate-900 text-white text-xs font-extrabold shadow-md transition-all flex items-center space-x-2"
                        >
                            {isSubmitting ? 'জমা দেওয়া হচ্ছে...' : 'আবেদন জমা দিন'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
