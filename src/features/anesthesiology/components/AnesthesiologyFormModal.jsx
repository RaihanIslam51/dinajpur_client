'use client';
import React, { useState } from 'react';
import { FiX, FiCheck, FiPlus, FiTrash2 } from 'react-icons/fi';

const UPAZILAS = [
    'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const SERVICE_TYPES = [
    'অ্যানেস্থেসিওলজি & ক্রিটিক্যাল কেয়ার',
    'জেনারেল & রিজিওনাল অ্যানেস্থেসিয়া',
    'পেইন-ফ্রি ডেলিভারি (Epidural Analgesia)',
    'নিউরো & অর্থোপেডিক অ্যানেস্থেসিয়া',
    'আইসিইউ & পোস্ট-অপারেটিভ ক্রিটিক্যাল কেয়ার'
];

export default function AnesthesiologyFormModal({ isOpen, onClose, onSubmit, isSubmitting }) {
    const [formData, setFormData] = useState({
        name: '',
        degrees: '',
        hospitalAffiliation: '',
        phone: '',
        alternatePhone: '',
        photo: '',
        serviceType: 'অ্যানেস্থেসিওলজি & ক্রিটিক্যাল কেয়ার',
        experienceYears: 10,
        visitingFee: 800,
        chamberTime: '',
        upazila: 'দিনাজপুর সদর',
        address: '',
        description: '',
        specialties: ['জেনারেল অ্যানেস্থেসিয়া', 'স্পাইনাল ও এপিডিউরাল ব্লক', 'আইসিইউ ভেন্টিলেটর কেয়ার']
    });

    const [newSpecialty, setNewSpecialty] = useState('');

    if (!isOpen) return null;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleAddSpecialty = () => {
        if (newSpecialty.trim() && !formData.specialties.includes(newSpecialty.trim())) {
            setFormData(prev => ({
                ...prev,
                specialties: [...prev.specialties, newSpecialty.trim()]
            }));
            setNewSpecialty('');
        }
    };

    const handleRemoveSpecialty = (index) => {
        setFormData(prev => ({
            ...prev,
            specialties: prev.specialties.filter((_, i) => i !== index)
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (onSubmit) {
            onSubmit(formData);
        }
    };

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6">
            <div 
                className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-indigo-100 transform transition-all"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="bg-gradient-to-r from-slate-950 via-indigo-950 to-violet-900 text-white p-6 relative">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full transition-colors"
                    >
                        <FiX className="w-5 h-5" />
                    </button>
                    <h2 className="text-lg font-black text-white">
                        অ্যানেস্থেসিওলজিস্ট / আইসিইউ কনসালটেন্ট যুক্ত করুন
                    </h2>
                    <p className="text-xs text-indigo-200 mt-1">
                        আপনার বা আপনার ক্রিটিক্যাল কেয়ার সেন্টারের সঠিক তথ্য প্রদান করুন।
                    </p>
                </div>

                {/* Form Body */}
                <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto text-xs">
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block font-bold text-gray-700 mb-1">চিকিৎসকের নাম *</label>
                            <input
                                type="text"
                                name="name"
                                required
                                placeholder="যেমন: প্রফেসর ডা. মো: আহসানুল কবীর"
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-800"
                            />
                        </div>

                        <div>
                            <label className="block font-bold text-gray-700 mb-1">সেবার ধরন / ক্যাটাগরি *</label>
                            <select
                                name="serviceType"
                                value={formData.serviceType}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-800 bg-white"
                            >
                                {SERVICE_TYPES.map((type) => (
                                    <option key={type} value={type}>{type}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block font-bold text-gray-700 mb-1">ডিগ্রী ও শিক্ষাগত যোগ্যতা</label>
                            <input
                                type="text"
                                name="degrees"
                                placeholder="যেমন: MBBS, DA, FCPS (Anesthesiology)"
                                value={formData.degrees}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-800"
                            />
                        </div>

                        <div>
                            <label className="block font-bold text-gray-700 mb-1">কর্মস্থল / হাসপাতাল পদবী</label>
                            <input
                                type="text"
                                name="hospitalAffiliation"
                                placeholder="যেমন: অধ্যাপক ও বিভাগীয় প্রধান, দিনাজপুর এম আব্দুর রহিম মেডিকেল কলেজ"
                                value={formData.hospitalAffiliation}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-800"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block font-bold text-gray-700 mb-1">মোবাইল নম্বর *</label>
                            <input
                                type="text"
                                name="phone"
                                required
                                placeholder="01711-XXXXXX"
                                value={formData.phone}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-800"
                            />
                        </div>

                        <div>
                            <label className="block font-bold text-gray-700 mb-1">বিকল্প সিরিয়াল নম্বর</label>
                            <input
                                type="text"
                                name="alternatePhone"
                                placeholder="01811-XXXXXX"
                                value={formData.alternatePhone}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-800"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                            <label className="block font-bold text-gray-700 mb-1">অভিজ্ঞতা (বছর)</label>
                            <input
                                type="number"
                                name="experienceYears"
                                value={formData.experienceYears}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-800"
                            />
                        </div>

                        <div>
                            <label className="block font-bold text-gray-700 mb-1">কনসালটেশন ফি (টাকা)</label>
                            <input
                                type="number"
                                name="visitingFee"
                                value={formData.visitingFee}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-800"
                            />
                        </div>

                        <div>
                            <label className="block font-bold text-gray-700 mb-1">উপজেলা *</label>
                            <select
                                name="upazila"
                                value={formData.upazila}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-800 bg-white"
                            >
                                {UPAZILAS.map((up) => (
                                    <option key={up} value={up}>{up}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block font-bold text-gray-700 mb-1">ওটি / চেম্বার সময়সূচী</label>
                        <input
                            type="text"
                            name="chamberTime"
                            placeholder="যেমন: বিকাল ৪:০০ - রাত ৯:০০ (ওটি ও আইসিইউ অন-কল)"
                            value={formData.chamberTime}
                            onChange={handleChange}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-800"
                        />
                    </div>

                    <div>
                        <label className="block font-bold text-gray-700 mb-1">বিস্তারিত ঠিকানা (চেম্বার / হাসপাতাল) *</label>
                        <input
                            type="text"
                            name="address"
                            required
                            placeholder="যেমন: মেডিকেল কলেজ রোড, কেবি রোড, দিনাজপুর সদর"
                            value={formData.address}
                            onChange={handleChange}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-800"
                        />
                    </div>

                    <div>
                        <label className="block font-bold text-gray-700 mb-1">প্রোফাইল ছবি ইউআরএল (ঐচ্ছিক)</label>
                        <input
                            type="text"
                            name="photo"
                            placeholder="https://..."
                            value={formData.photo}
                            onChange={handleChange}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-800"
                        />
                    </div>

                    {/* Specialties Multi-Add */}
                    <div>
                        <label className="block font-bold text-gray-700 mb-1">বিশেষায়িত অ্যানেস্থেসিয়া ও আইসিইউ সেবাসমূহ</label>
                        <div className="flex space-x-2 mb-2">
                            <input
                                type="text"
                                placeholder="যেমন: পেইন-ফ্রি ডেলিভারি (Epidural Analgesia)"
                                value={newSpecialty}
                                onChange={(e) => setNewSpecialty(e.target.value)}
                                className="flex-1 px-3.5 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-800"
                            />
                            <button
                                type="button"
                                onClick={handleAddSpecialty}
                                className="px-4 py-2 bg-slate-950 text-white font-bold rounded-xl hover:bg-indigo-950 transition-colors flex items-center space-x-1"
                            >
                                <FiPlus className="w-4 h-4" />
                                <span>যুক্ত করুন</span>
                            </button>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                            {formData.specialties.map((spec, i) => (
                                <span key={i} className="inline-flex items-center space-x-1 px-2.5 py-1 bg-indigo-50 text-indigo-900 rounded-lg text-xs font-bold border border-indigo-200">
                                    <span>{spec}</span>
                                    <button type="button" onClick={() => handleRemoveSpecialty(i)} className="text-indigo-600 hover:text-red-700">
                                        <FiTrash2 className="w-3 h-3" />
                                    </button>
                                </span>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="block font-bold text-gray-700 mb-1">অতিরিক্ত বিবরণ</label>
                        <textarea
                            name="description"
                            rows={3}
                            placeholder="বিশেষ অভিজ্ঞতা বা অন-কল সুবিধা লিখুন..."
                            value={formData.description}
                            onChange={handleChange}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-800"
                        />
                    </div>

                    {/* Submit Buttons */}
                    <div className="pt-4 border-t border-gray-100 flex items-center justify-end space-x-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-5 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold transition-colors"
                        >
                            বাতিল
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="px-6 py-2.5 rounded-xl bg-slate-950 hover:bg-indigo-950 text-white font-extrabold shadow-md hover:shadow-lg transition-all disabled:opacity-50 flex items-center space-x-1.5"
                        >
                            {isSubmitting ? (
                                <span>জমা হচ্ছে...</span>
                            ) : (
                                <>
                                    <FiCheck className="w-4 h-4" />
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
