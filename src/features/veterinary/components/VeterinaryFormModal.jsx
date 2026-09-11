'use client';
import React, { useState } from 'react';
import { FiX, FiCheck, FiPlus, FiTrash2 } from 'react-icons/fi';

const UPAZILAS = [
    'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const SERVICE_TYPES = [
    'পশু চিকিৎসক & ভেটেরিনারি সার্জন',
    'গবাদিপশু (গরু, ছাগল ও মহিষ) কেয়ার',
    'পেট এনিমেল (বিড়াল, কুকুর ও পাখি) চিকিৎসা',
    'পোল্ট্রি খামার রোগ নির্ণয় & ভ্যাকসিনেশান',
    'কৃত্রিম প্রজনন & অ্যানিমেল অ্যাল্ট্রাসোনোগ্রাফি'
];

export default function VeterinaryFormModal({ isOpen, onClose, onSubmit, isSubmitting }) {
    const [formData, setFormData] = useState({
        name: '',
        degrees: '',
        hospitalAffiliation: '',
        phone: '',
        alternatePhone: '',
        photo: '',
        serviceType: 'পশু চিকিৎসক & ভেটেরিনারি সার্জন',
        experienceYears: 10,
        visitingFee: 500,
        chamberTime: '',
        upazila: 'দিনাজপুর সদর',
        address: '',
        description: '',
        specialties: ['গরু ও ছাগলের সার্জারি', 'পেট ডগ ও ক্যাট চিকিৎসা', 'কৃত্রিম প্রজনন ও টিকাদান']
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
                className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-emerald-100 transform transition-all"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="bg-gradient-to-r from-slate-950 via-emerald-950 to-teal-900 text-white p-6 relative">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full transition-colors"
                    >
                        <FiX className="w-5 h-5" />
                    </button>
                    <h2 className="text-lg font-black text-white">
                        পশু চিকিৎসক / পেট এন্ড লাইভস্টক ক্লিনিক যুক্ত করুন
                    </h2>
                    <p className="text-xs text-emerald-200 mt-1">
                        আপনার বা আপনার পশু হাসপাতালের সঠিক তথ্য প্রদান করুন।
                    </p>
                </div>

                {/* Form Body */}
                <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto text-xs">
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block font-bold text-gray-700 mb-1">ডাক্তার / সেন্টারের নাম *</label>
                            <input
                                type="text"
                                name="name"
                                required
                                placeholder="যেমন: ড. মো: গোলাম রব্বানী"
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-800"
                            />
                        </div>

                        <div>
                            <label className="block font-bold text-gray-700 mb-1">সেবার ধরন / ক্যাটাগরি *</label>
                            <select
                                name="serviceType"
                                value={formData.serviceType}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-800 bg-white"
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
                                placeholder="যেমন: DVM (BAU), MS in Veterinary Surgery"
                                value={formData.degrees}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-800"
                            />
                        </div>

                        <div>
                            <label className="block font-bold text-gray-700 mb-1">কর্মস্থল / হাসপাতাল পদবী</label>
                            <input
                                type="text"
                                name="hospitalAffiliation"
                                placeholder="যেমন: উপজেলা প্রাণিসম্পদ কর্মকর্তা, দিনাজপুর জেলা পশু হাসপাতাল"
                                value={formData.hospitalAffiliation}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-800"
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
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-800"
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
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-800"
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
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-800"
                            />
                        </div>

                        <div>
                            <label className="block font-bold text-gray-700 mb-1">পরামর্শ ফি (টাকা)</label>
                            <input
                                type="number"
                                name="visitingFee"
                                value={formData.visitingFee}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-800"
                            />
                        </div>

                        <div>
                            <label className="block font-bold text-gray-700 mb-1">উপজেলা *</label>
                            <select
                                name="upazila"
                                value={formData.upazila}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-800 bg-white"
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
                            placeholder="যেমন: বিকাল ৪:০০ - রাত ৮:৩০ (শুক্রবার বন্ধ)"
                            value={formData.chamberTime}
                            onChange={handleChange}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-800"
                        />
                    </div>

                    <div>
                        <label className="block font-bold text-gray-700 mb-1">বিস্তারিত ঠিকানা (চেম্বার / পশু হাসপাতাল) *</label>
                        <input
                            type="text"
                            name="address"
                            required
                            placeholder="যেমন: পশু হাসপাতাল রোড, বালুবাড়ী, দিনাজপুর সদর"
                            value={formData.address}
                            onChange={handleChange}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-800"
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
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-800"
                        />
                    </div>

                    {/* Specialties Multi-Add */}
                    <div>
                        <label className="block font-bold text-gray-700 mb-1">বিশেষায়িত পশু সেবাসমূহ</label>
                        <div className="flex space-x-2 mb-2">
                            <input
                                type="text"
                                placeholder="যেমন: সিজারিয়ান সার্জারি ও কৃত্রিম প্রজনন"
                                value={newSpecialty}
                                onChange={(e) => setNewSpecialty(e.target.value)}
                                className="flex-1 px-3.5 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-800"
                            />
                            <button
                                type="button"
                                onClick={handleAddSpecialty}
                                className="px-4 py-2 bg-slate-950 text-white font-bold rounded-xl hover:bg-emerald-950 transition-colors flex items-center space-x-1"
                            >
                                <FiPlus className="w-4 h-4" />
                                <span>যুক্ত করুন</span>
                            </button>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                            {formData.specialties.map((spec, i) => (
                                <span key={i} className="inline-flex items-center space-x-1 px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg text-xs font-bold border border-emerald-200">
                                    <span>{spec}</span>
                                    <button type="button" onClick={() => handleRemoveSpecialty(i)} className="text-emerald-600 hover:text-red-700">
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
                            placeholder="বিশেষ অভিজ্ঞতা বা অন্যান্য তথ্য লিখুন..."
                            value={formData.description}
                            onChange={handleChange}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-800"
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
                            className="px-6 py-2.5 rounded-xl bg-slate-950 hover:bg-emerald-950 text-white font-extrabold shadow-md hover:shadow-lg transition-all disabled:opacity-50 flex items-center space-x-1.5"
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
