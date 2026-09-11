'use client';

import React, { useState, useEffect } from 'react';
import { 
    FiX, FiSave, FiAlertCircle, FiPhone, FiMapPin, 
    FiClock, FiCheckCircle, FiShield, FiStar, FiGlobe, FiLayers
} from 'react-icons/fi';

const SERVICE_TYPES = [
    'ফায়ার সার্ভিস',
    'এ্যাম্বুলেন্স সেবা',
    'জাতীয় জরুরি সেবা ৯৯৯',
    'বিদ্যুৎ সেবা',
    'গ্যাস জরুরি সেবা',
    'পুলিশ কন্ট্রোল রুম',
    'উদ্ধার টিম / রেসকিউ',
    'অন্যান্য জরুরি সেবা'
];

export const FireServiceFormModal = ({ isOpen, onClose, onSubmit, initialData = null, isSubmitting = false }) => {
    const [activeTab, setActiveTab] = useState('basic');
    const [formData, setFormData] = useState({
        name: '',
        serviceType: 'ফায়ার সার্ভিস',
        description: '',
        phone: '',
        hotline: '৯৯৯',
        alternativePhone: '',
        address: '',
        area: 'দিনাজপুর সদর',
        available24Hours: true,
        responseTime: '৫-১০ মিনিট',
        serviceAreas: '',
        location: '',
        status: 'Active',
        isFeatured: false
    });

    useEffect(() => {
        if (initialData) {
            setFormData({
                name: initialData.name || initialData.stationName || '',
                serviceType: initialData.serviceType || initialData.stationType || 'ফায়ার সার্ভিস',
                description: initialData.description || '',
                phone: initialData.phone || initialData.officeNumber || '',
                hotline: initialData.hotline || initialData.emergencyNumber || '৯৯৯',
                alternativePhone: initialData.alternativePhone || '',
                address: initialData.address || '',
                area: initialData.area || initialData.location || 'দিনাজপুর সদর',
                available24Hours: initialData.available24Hours !== undefined ? Boolean(initialData.available24Hours) : true,
                responseTime: initialData.responseTime || initialData.avgResponseTime || '৫-১০ মিনিট',
                serviceAreas: Array.isArray(initialData.serviceAreas) ? initialData.serviceAreas.join(', ') : (initialData.serviceAreas || initialData.coverageArea || ''),
                location: initialData.location || '',
                status: initialData.status || 'Active',
                isFeatured: Boolean(initialData.isFeatured || initialData.featured)
            });
        }
    }, [initialData]);

    if (!isOpen) return null;

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden border border-gray-200">
                {/* Modal Header */}
                <div className="bg-[#0E7C7B] text-white p-5 flex justify-between items-center shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="bg-white/20 p-2.5 rounded-xl">
                            <FiAlertCircle className="text-2xl text-white" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold">
                                {initialData ? 'জরুরি সেবার তথ্য সংশোধন করুন' : 'নতুন জরুরি সেবা যুক্ত করুন'}
                            </h2>
                            <p className="text-xs text-teal-100">প্রয়োজনীয় ১৩টি ফিল্ড সহ জরুরি সেবার সঠিক তথ্য প্রদান করুন</p>
                        </div>
                    </div>
                    <button 
                        onClick={onClose}
                        className="p-2 hover:bg-white/20 rounded-full transition-colors text-white"
                        type="button"
                    >
                        <FiX className="text-xl" />
                    </button>
                </div>

                {/* Tabs Header */}
                <div className="flex border-b border-gray-200 bg-gray-50 px-4 pt-3 gap-2 shrink-0">
                    <button
                        type="button"
                        onClick={() => setActiveTab('basic')}
                        className={`px-4 py-2.5 rounded-t-xl font-medium text-sm transition-all flex items-center gap-2 ${
                            activeTab === 'basic' 
                                ? 'bg-white text-[#0E7C7B] border-t-2 border-[#0E7C7B] shadow-sm font-semibold' 
                                : 'text-gray-600 hover:text-[#111111] hover:bg-gray-100'
                        }`}
                    >
                        <FiPhone className="text-base" />
                        ১. সেবার তথ্য ও নম্বর
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('location')}
                        className={`px-4 py-2.5 rounded-t-xl font-medium text-sm transition-all flex items-center gap-2 ${
                            activeTab === 'location' 
                                ? 'bg-white text-[#0E7C7B] border-t-2 border-[#0E7C7B] shadow-sm font-semibold' 
                                : 'text-gray-600 hover:text-[#111111] hover:bg-gray-100'
                        }`}
                    >
                        <FiMapPin className="text-base" />
                        ২. অবস্থান ও কাভারেজ
                    </button>
                </div>

                {/* Form Body */}
                <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
                    {/* Tab 1: Basic Info & Phone Numbers */}
                    {activeTab === 'basic' && (
                        <div className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-[#111111] mb-1">
                                        সেবার/প্রতিষ্ঠানের নাম (Service Name) <span className="text-[#0E7C7B]">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        placeholder="যেমন: দিনাজপুর ফায়ার স্টেশন"
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-[#111111] mb-1">
                                        সেবার ধরন (Service Type)
                                    </label>
                                    <select
                                        name="serviceType"
                                        value={formData.serviceType}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]"
                                    >
                                        {SERVICE_TYPES.map(st => (
                                            <option key={st} value={st}>{st}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-[#111111] mb-1">
                                        জরুরি হটলাইন নম্বর (Hotline) <span className="text-[#0E7C7B]">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="hotline"
                                        value={formData.hotline}
                                        onChange={handleChange}
                                        required
                                        placeholder="যেমন: ৯৯৯ বা ১৬১৬৩"
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E7C7B] font-bold text-[#0E7C7B]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-[#111111] mb-1">
                                        অফিস ফোন নম্বর (Phone)
                                    </label>
                                    <input
                                        type="text"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="যেমন: ০৫৩১-৬৫১২৩"
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-[#111111] mb-1">
                                        বিকল্প ফোন নম্বর (Alternative Phone)
                                    </label>
                                    <input
                                        type="text"
                                        name="alternativePhone"
                                        value={formData.alternativePhone}
                                        onChange={handleChange}
                                        placeholder="যেমন: ০১৭৩০-০০২২৩৩"
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-[#111111] mb-1">
                                        গড় রেসপন্স টাইম (Response Time)
                                    </label>
                                    <input
                                        type="text"
                                        name="responseTime"
                                        value={formData.responseTime}
                                        onChange={handleChange}
                                        placeholder="যেমন: ৫-১০ মিনিট"
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]"
                                    />
                                </div>
                            </div>

                            <div className="pt-2">
                                <label className="flex items-center gap-2 cursor-pointer font-semibold text-sm text-[#111111] bg-gray-50 p-3 rounded-lg border border-gray-200">
                                    <input
                                        type="checkbox"
                                        name="available24Hours"
                                        checked={formData.available24Hours}
                                        onChange={handleChange}
                                        className="w-4 h-4 text-[#0E7C7B] border-gray-300 rounded focus:ring-[#0E7C7B]"
                                    />
                                    <FiClock className="text-[#0E7C7B]" />
                                    ২৪ ঘণ্টা খোলা/জরুরি সার্ভিস চালু রয়েছে (Available 24 Hours)
                                </label>
                            </div>
                        </div>
                    )}

                    {/* Tab 2: Location & Coverage */}
                    {activeTab === 'location' && (
                        <div className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-[#111111] mb-1">
                                        সম্পূর্ণ ঠিকানা (Address)
                                    </label>
                                    <input
                                        type="text"
                                        name="address"
                                        value={formData.address}
                                        onChange={handleChange}
                                        placeholder="যেমন: কেবি রোড, জেল রোড সংলগ্ন, দিনাজপুর"
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-[#111111] mb-1">
                                        এলাকা / অঞ্চল (Area)
                                    </label>
                                    <input
                                        type="text"
                                        name="area"
                                        value={formData.area}
                                        onChange={handleChange}
                                        placeholder="যেমন: দিনাজপুর সদর / বোচাগঞ্জ"
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#111111] mb-1">
                                    সেবা প্রদানকৃত এলাকা (Service Areas - কমা দিয়ে লিখুন)
                                </label>
                                <input
                                    type="text"
                                    name="serviceAreas"
                                    value={formData.serviceAreas}
                                    onChange={handleChange}
                                    placeholder="দিনাজপুর সদর, সুইহারী, কাঞ্চন সেতু, ফুলবাড়ী মোড়"
                                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]"
                                />
                                <p className="text-xs text-gray-500 mt-1">কভারেজ প্রাপ্ত এলাকাগুলোর নাম কমা দিয়ে আলাদা করুন</p>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#111111] mb-1">
                                    গুগল ম্যাপস লোকেশন URL (Google Maps Link)
                                </label>
                                <input
                                    type="url"
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    placeholder="https://maps.google.com/?q=..."
                                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#111111] mb-1">
                                    সেবার বিবরণ (Description)
                                </label>
                                <textarea
                                    name="description"
                                    rows="3"
                                    value={formData.description}
                                    onChange={handleChange}
                                    placeholder="জরুরি সেবার কার্যক্রম ও প্রয়োজনীয় তথ্য লিখুন..."
                                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-gray-200">
                                <div>
                                    <label className="block text-sm font-medium text-[#111111] mb-1">
                                        স্ট্যাটাস (Status)
                                    </label>
                                    <select
                                        name="status"
                                        value={formData.status}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]"
                                    >
                                        <option value="Active">Active (সক্রিয়)</option>
                                        <option value="Inactive">Inactive (নিষ্ক্রিয়)</option>
                                    </select>
                                </div>

                                <div className="flex items-center pt-6">
                                    <label className="flex items-center gap-2 cursor-pointer font-medium text-sm text-[#111111]">
                                        <input
                                            type="checkbox"
                                            name="isFeatured"
                                            checked={formData.isFeatured}
                                            onChange={handleChange}
                                            className="w-4 h-4 text-[#0E7C7B] border-gray-300 rounded focus:ring-[#0E7C7B]"
                                        />
                                        <FiStar className="text-[#0E7C7B]" />
                                        ফিচার্ড সেবা (Hotline Highlight)
                                    </label>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                        <div className="flex gap-2">
                            {activeTab === 'location' && (
                                <button
                                    type="button"
                                    onClick={() => setActiveTab('basic')}
                                    className="px-4 py-2 border border-gray-200 rounded-lg text-[#111111] hover:bg-gray-100 transition-colors text-sm font-medium"
                                >
                                    পূর্ববর্তী ধাপ
                                </button>
                            )}
                            {activeTab === 'basic' && (
                                <button
                                    type="button"
                                    onClick={() => setActiveTab('location')}
                                    className="px-4 py-2 bg-[#111111] text-white rounded-lg hover:bg-black transition-colors text-sm font-medium"
                                >
                                    পরবর্তী ধাপ
                                </button>
                            )}
                        </div>

                        <div className="flex gap-3">
                            <button
                                type="button"
                                onClick={onClose}
                                className="px-4 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors text-sm font-medium"
                            >
                                বাতিল
                            </button>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="px-6 py-2 bg-[#0E7C7B] hover:bg-teal-700 text-white font-semibold rounded-lg shadow-sm transition-all text-sm flex items-center gap-2 disabled:opacity-50"
                            >
                                <FiSave />
                                {isSubmitting ? 'সংরক্ষণ হচ্ছে...' : 'সংরক্ষণ করুন'}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default FireServiceFormModal;
