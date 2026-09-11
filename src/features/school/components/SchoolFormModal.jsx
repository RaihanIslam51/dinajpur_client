'use client';
import React, { useState } from 'react';
import { FiX, FiCheck } from 'react-icons/fi';

const UPAZILAS = [
    'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const SUBCATEGORIES = [
    'স্কুল',
    'কলেজ',
    'মাদ্রাসা',
    'কোচিং সেন্টার',
    'প্রশিক্ষণ কেন্দ্র'
];

const HEAD_TITLES = [
    'প্রধান শিক্ষক',
    'প্রধান শিক্ষিকা',
    'অধ্যক্ষ',
    'পরিচালক',
    'সুপারিনটেনডেন্ট'
];

export default function SchoolFormModal({ isOpen, onClose, onSubmit, isSubmitting }) {
    const [formData, setFormData] = useState({
        name: '',
        subcategory: 'স্কুল',
        address: '',
        upazila: 'দিনাজপুর সদর',
        latitude: 25.6279,
        longitude: 88.6332,
        established_year: '',
        head_name: '',
        head_title: 'প্রধান শিক্ষক',
        contact_number: '',
        email: '',
        website: '',
        logo: '',
        cover_image: '',
        description: ''
    });

    if (!isOpen) return null;

    const handleChange = (e) => {
        const { name, value } = e.target;
        
        // Auto update head_title when subcategory changes if user hasn't modified it manually
        if (name === 'subcategory') {
            let defaultHeadTitle = 'প্রধান শিক্ষক';
            if (value === 'কলেজ') defaultHeadTitle = 'অধ্যক্ষ';
            else if (value === 'মাদ্রাসা') defaultHeadTitle = 'সুপারিনটেনডেন্ট';
            else if (value === 'কোচিং সেন্টার' || value === 'প্রশিক্ষণ কেন্দ্র') defaultHeadTitle = 'পরিচালক';
            
            setFormData(prev => ({ ...prev, [name]: value, head_title: defaultHeadTitle }));
            return;
        }

        setFormData(prev => ({ ...prev, [name]: value }));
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
                <div className="bg-gradient-to-r from-slate-950 via-indigo-950 to-blue-900 text-white p-6 relative">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full transition-colors"
                    >
                        <FiX className="w-5 h-5" />
                    </button>
                    <h2 className="text-lg font-black text-white">
                        নতুন শিক্ষা প্রতিষ্ঠান / স্কুল যুক্ত করুন
                    </h2>
                    <p className="text-xs text-indigo-200 mt-1">
                        স্কুল, কলেজ বা প্রতিষ্ঠানের সঠিক তথ্য ও যোগাযোগের নম্বর প্রদান করুন।
                    </p>
                </div>

                {/* Form Body */}
                <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto text-xs">
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block font-bold text-gray-700 mb-1">প্রতিষ্ঠানের নাম (Name) *</label>
                            <input
                                type="text"
                                name="name"
                                required
                                placeholder="যেমন: দিনাজপুর জিলা স্কুল"
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-800"
                            />
                        </div>

                        <div>
                            <label className="block font-bold text-gray-700 mb-1">ক্যাটাগরি / ধরন *</label>
                            <select
                                name="subcategory"
                                value={formData.subcategory}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-800 bg-white font-bold"
                            >
                                {SUBCATEGORIES.map((sub) => (
                                    <option key={sub} value={sub}>{sub}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block font-bold text-gray-700 mb-1">প্রধান কর্মকর্তা/হেডের পদবী</label>
                            <select
                                name="head_title"
                                value={formData.head_title}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-800 bg-white"
                            >
                                {HEAD_TITLES.map((t) => (
                                    <option key={t} value={t}>{t}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block font-bold text-gray-700 mb-1">প্রধান কর্মকর্তা/হেডের নাম (Head Name) *</label>
                            <input
                                type="text"
                                name="head_name"
                                required
                                placeholder="যেমন: মো: আব্দুর রাজ্জাক"
                                value={formData.head_name}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-800"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block font-bold text-gray-700 mb-1">যোগাযোগের নম্বর (Contact Number) *</label>
                            <input
                                type="text"
                                name="contact_number"
                                required
                                placeholder="01711-XXXXXX"
                                value={formData.contact_number}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-800"
                            />
                        </div>

                        <div>
                            <label className="block font-bold text-gray-700 mb-1">প্রতিষ্ঠিত সন (Established Year)</label>
                            <input
                                type="text"
                                name="established_year"
                                placeholder="যেমন: 1854"
                                value={formData.established_year}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-800"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block font-bold text-gray-700 mb-1">ইমেইল (Email)</label>
                            <input
                                type="email"
                                name="email"
                                placeholder="info@school.edu.bd"
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-800"
                            />
                        </div>

                        <div>
                            <label className="block font-bold text-gray-700 mb-1">ওয়েবসাইট (Website)</label>
                            <input
                                type="text"
                                name="website"
                                placeholder="https://school.edu.bd"
                                value={formData.website}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-800"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block font-bold text-gray-700 mb-1">ঠিকানা (Address) *</label>
                            <input
                                type="text"
                                name="address"
                                required
                                placeholder="যেমন: জিলা স্কুল রোড, কালীতলা, দিনাজপুর সদর"
                                value={formData.address}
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
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-800 bg-white font-bold"
                            >
                                {UPAZILAS.map((up) => (
                                    <option key={up} value={up}>{up}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Map Coordinates */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block font-bold text-gray-700 mb-1">Latitude (অক্ষরেখা)</label>
                            <input
                                type="number"
                                step="any"
                                name="latitude"
                                placeholder="25.6279"
                                value={formData.latitude}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-800"
                            />
                        </div>

                        <div>
                            <label className="block font-bold text-gray-700 mb-1">Longitude (দ্রাঘিমারেখা)</label>
                            <input
                                type="number"
                                step="any"
                                name="longitude"
                                placeholder="88.6332"
                                value={formData.longitude}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-800"
                            />
                        </div>
                    </div>

                    {/* Media URLs */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block font-bold text-gray-700 mb-1">লোগো ইউআরএল (Logo Image)</label>
                            <input
                                type="text"
                                name="logo"
                                placeholder="https://..."
                                value={formData.logo}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-800"
                            />
                        </div>

                        <div>
                            <label className="block font-bold text-gray-700 mb-1">কভার ফটো ইউআরএল (Cover Image)</label>
                            <input
                                type="text"
                                name="cover_image"
                                placeholder="https://..."
                                value={formData.cover_image}
                                onChange={handleChange}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-800"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block font-bold text-gray-700 mb-1">বিস্তারিত বিবরণ (Description)</label>
                        <textarea
                            name="description"
                            rows={3}
                            placeholder="প্রতিষ্ঠানের শাখা, ফলাফল, সুবিধা ইত্যাদি বিবরণ লিখুন..."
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
