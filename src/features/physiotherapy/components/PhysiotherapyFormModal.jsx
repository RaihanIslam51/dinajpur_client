'use client';
import React, { useState } from 'react';
import { FiX, FiCheck, FiPlus, FiTrash2 } from 'react-icons/fi';

const UPAZILAS = [
    'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const SERVICE_TYPES = [
    'কনসালটেন্ট ফিজিওথেরাপিস্ট ও নিউরো-রিহ্যাব স্পেশালিস্ট',
    'স্ট্রোক প্যারালাইসিস ও নিউরো কেয়ার',
    'কোমর, ঘাড় ও হাঁটু ব্যথার ম্যানুয়াল থেরাপি',
    'স্পোর্টস ইনজুরি ও জয়েন্ট রিহ্যাবিলিটেশন',
    'প্রতিবন্ধী শিশু ও বিকাশজনিত ফিজিওথেরাপি'
];

export default function PhysiotherapyFormModal({ isOpen, onClose, onSubmit, isSubmitting }) {
    const [formData, setFormData] = useState({
        name: '',
        degrees: '',
        hospitalAffiliation: '',
        phone: '',
        alternatePhone: '',
        photo: '',
        serviceType: 'কনসালটেন্ট ফিজিওথেরাপিস্ট ও নিউরো-রিহ্যাব স্পেশালিস্ট',
        experienceYears: 10,
        visitingFee: 600,
        chamberTime: '',
        upazila: 'দিনাজপুর সদর',
        address: '',
        description: '',
        specialties: [
            'স্ট্রোক প্যারালাইসিস রিহ্যাব',
            'কোমর ও ঘাড় ব্যথা ম্যানুয়াল থেরাপি',
            'ইলেক্ট্রোথেরাপি ও ট্র্যাকশন'
        ]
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
                className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-cyan-100 transform transition-all"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="bg-gradient-to-r from-slate-950 via-cyan-950 to-blue-900 text-white p-6 relative">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full transition-colors"
                    >
                        <FiX className="w-5 h-5" />
                    </button>
                    <h2 className="text-lg font-black text-white">
                        ফিজিওথেরাপিস্ট / রিহ্যাব সেন্টার যুক্ত করুন
                    </h2>
                    <p className="text-xs text-cyan-200 mt-1">
                        আপনার বা আপনার ফিজিওথেরাপি সেন্টারের সঠিক তথ্য প্রদান করুন।
                    </p>
                </div>

                {/* Form Body */}
                <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto text-xs">
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block font-bold text-gray-700 mb-1">ফিজিওথেরাপিস্টের নাম *</label>
                            <input
                                type="text"
                                name="name"
                                required
                                placeholder="যেমন: ড. মো: মাহমুদুল হাসান"
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-800"
                            />
                        </div>

                        <div>
                            <label className="block font-bold text-gray-700 mb-1">সেবার ধরন / ক্যাটাগরি *</label>
                            <select
                                name="serviceType"
                                value={formData.serviceType}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-800 bg-white"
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
                                placeholder="যেমন: BPT (DU), MPT (Musculoskeletal)"
                                value={formData.degrees}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-800"
                            />
                        </div>

                        <div>
                            <label className="block font-bold text-gray-700 mb-1">কর্মস্থল / পদবী</label>
                            <input
                                type="text"
                                name="hospitalAffiliation"
                                placeholder="যেমন: প্রধান কনসালটেন্ট, এম আব্দুর রহিম মেডিকেল কলেজ"
                                value={formData.hospitalAffiliation}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-800"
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
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-800"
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
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-800"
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
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-800"
                            />
                        </div>

                        <div>
                            <label className="block font-bold text-gray-700 mb-1">পরামর্শ / সেশন ফি (টাকা)</label>
                            <input
                                type="number"
                                name="visitingFee"
                                value={formData.visitingFee}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-800"
                            />
                        </div>

                        <div>
                            <label className="block font-bold text-gray-700 mb-1">উপজেলা *</label>
                            <select
                                name="upazila"
                                value={formData.upazila}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-800 bg-white"
                            >
                                {UPAZILAS.map((up) => (
                                    <option key={up} value={up}>{up}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block font-bold text-gray-700 mb-1">চেম্বার সময়সূচী</label>
                        <input
                            type="text"
                            name="chamberTime"
                            placeholder="যেমন: বিকাল ৩:৩০ - রাত ৮:৩০ (শুক্রবার বন্ধ)"
                            value={formData.chamberTime}
                            onChange={handleChange}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-800"
                        />
                    </div>

                    <div>
                        <label className="block font-bold text-gray-700 mb-1">বিস্তারিত ঠিকানা (চেম্বার / সেন্টার) *</label>
                        <input
                            type="text"
                            name="address"
                            required
                            placeholder="যেমন: দিনাজপুর ফিজিওথেরাপি অ্যান্ড রিহ্যাব সেন্টার, কেবি রোড, সুইহারী, দিনাজপুর সদর"
                            value={formData.address}
                            onChange={handleChange}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-800"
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
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-800"
                        />
                    </div>

                    {/* Specialties Multi-Add */}
                    <div>
                        <label className="block font-bold text-gray-700 mb-1">বিশেষায়িত থেরাপি সেবাসমূহ</label>
                        <div className="flex space-x-2 mb-2">
                            <input
                                type="text"
                                placeholder="যেমন: প্যারালাইসিস রিহ্যাব ও ড্রাই নিডলিং"
                                value={newSpecialty}
                                onChange={(e) => setNewSpecialty(e.target.value)}
                                className="flex-1 px-3.5 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-800"
                            />
                            <button
                                type="button"
                                onClick={handleAddSpecialty}
                                className="px-4 py-2 bg-slate-950 text-white font-bold rounded-xl hover:bg-cyan-950 transition-colors flex items-center space-x-1"
                            >
                                <FiPlus className="w-4 h-4" />
                                <span>যুক্ত করুন</span>
                            </button>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                            {formData.specialties.map((spec, i) => (
                                <span key={i} className="inline-flex items-center space-x-1 px-2.5 py-1 bg-cyan-50 text-cyan-900 rounded-lg text-xs font-bold border border-cyan-200">
                                    <span>{spec}</span>
                                    <button type="button" onClick={() => handleRemoveSpecialty(i)} className="text-cyan-600 hover:text-red-700">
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
                            placeholder="বিশেষ সেশন, হোম ফিজিওথেরাপি সার্ভিস ইত্যাদি বিবরণ লিখুন..."
                            value={formData.description}
                            onChange={handleChange}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-800"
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
                            className="px-6 py-2.5 rounded-xl bg-slate-950 hover:bg-cyan-950 text-white font-extrabold shadow-md hover:shadow-lg transition-all disabled:opacity-50 flex items-center space-x-1.5"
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
