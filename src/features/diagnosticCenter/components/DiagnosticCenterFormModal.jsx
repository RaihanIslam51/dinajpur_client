'use client';
import React, { useState, useEffect } from 'react';
import { FiX, FiCheck, FiUpload, FiStar, FiActivity, FiMapPin, FiPhone, FiInfo, FiFileText } from 'react-icons/fi';

export const DiagnosticCenterFormModal = ({ isOpen, onClose, onSubmit, initialData = null, isSubmitting = false }) => {
    const [activeTab, setActiveTab] = useState('basic');

    const [formData, setFormData] = useState({
        name: '',
        description: '',

        logo: '',
        coverImage: '',
        images: '',

        address: '',
        area: 'মেডিকেল মোড়',
        phone: '',
        emergencyPhone: '',
        email: '',
        website: '',
        openingTime: '07:00 AM',
        closingTime: '11:00 PM',
        location: '',

        services: '',
        tests: 'সিবিসি, লিপিড প্রোফাইল, সিরাম ক্রিয়েটিনিন, টিএসএইচ',
        testPackages: '',
        doctors: '',

        homeSampleCollection: true,
        onlineReport: true,
        ambulance: true,
        isVerified: true,
        status: 'active'
    });

    useEffect(() => {
        if (initialData) {
            setFormData({
                name: initialData.name || initialData.title || '',
                description: initialData.description || '',

                logo: initialData.logo || '',
                coverImage: initialData.coverImage || '',
                images: Array.isArray(initialData.images) ? initialData.images.join(', ') : (initialData.image || ''),

                address: initialData.address || '',
                area: initialData.area || 'মেডিকেল মোড়',
                phone: initialData.phone || initialData.contactPhone || '',
                emergencyPhone: initialData.emergencyPhone || '',
                email: initialData.email || '',
                website: initialData.website || '',
                openingTime: initialData.openingTime || '07:00 AM',
                closingTime: initialData.closingTime || '11:00 PM',
                location: initialData.location || '',

                services: Array.isArray(initialData.services) ? initialData.services.join('\n') : '',
                tests: Array.isArray(initialData.tests) ? initialData.tests.join(', ') : '',
                testPackages: Array.isArray(initialData.testPackages) ? initialData.testPackages.join('\n') : '',
                doctors: Array.isArray(initialData.doctors) ? initialData.doctors.join('\n') : '',

                homeSampleCollection: initialData.homeSampleCollection !== undefined ? Boolean(initialData.homeSampleCollection) : true,
                onlineReport: initialData.onlineReport !== undefined ? Boolean(initialData.onlineReport) : true,
                ambulance: initialData.ambulance !== undefined ? Boolean(initialData.ambulance) : true,
                isVerified: initialData.isVerified !== undefined ? Boolean(initialData.isVerified) : true,
                status: initialData.status || 'active'
            });
        } else {
            setFormData({
                name: '',
                description: '',
                logo: '',
                coverImage: '',
                images: '',
                address: '',
                area: 'মেডিকেল মোড়',
                phone: '',
                emergencyPhone: '',
                email: '',
                website: '',
                openingTime: '07:00 AM',
                closingTime: '11:00 PM',
                location: '',
                services: '',
                tests: 'সিবিসি, লিপিড প্রোফাইল, সিরাম ক্রিয়েটিনিন, টিএসএইচ',
                testPackages: '',
                doctors: '',
                homeSampleCollection: true,
                onlineReport: true,
                ambulance: true,
                isVerified: true,
                status: 'active'
            });
        }
    }, [initialData, isOpen]);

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

        const parsedServices = typeof formData.services === 'string'
            ? formData.services.split('\n').map(s => s.trim()).filter(Boolean)
            : formData.services;

        const parsedTests = typeof formData.tests === 'string'
            ? formData.tests.split(',').map(s => s.trim()).filter(Boolean)
            : formData.tests;

        const parsedPackages = typeof formData.testPackages === 'string'
            ? formData.testPackages.split('\n').map(s => s.trim()).filter(Boolean)
            : formData.testPackages;

        const parsedDoctors = typeof formData.doctors === 'string'
            ? formData.doctors.split('\n').map(s => s.trim()).filter(Boolean)
            : formData.doctors;

        const parsedImages = typeof formData.images === 'string'
            ? formData.images.split(',').map(s => s.trim()).filter(Boolean)
            : formData.images;

        onSubmit({
            ...formData,
            services: parsedServices,
            tests: parsedTests,
            testPackages: parsedPackages,
            doctors: parsedDoctors,
            images: parsedImages
        });
    };

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white border border-[#0E7C7B]/20 w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
                
                {/* Header */}
                <div className="bg-[#0E7C7B] text-white px-6 py-4 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-white/10 rounded-lg">
                            <FiActivity className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold">
                                {initialData ? 'ডায়াগনস্টিক সেন্টার তথ্য সম্পাদনা' : 'নতুন ডায়াগনস্টিক সেন্টার যোগ করুন'}
                            </h2>
                            <p className="text-xs text-teal-100">ডায়াগনস্টিক সেন্টারের ২৩টি ফিল্ডের তথ্য সঠিকভাবে প্রদান করুন</p>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="p-2 hover:bg-white/20 rounded-full transition-colors"
                    >
                        <FiX className="w-5 h-5 text-white" />
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex border-b border-gray-200 bg-gray-50 px-6 pt-3 gap-2 overflow-x-auto">
                    <button
                        type="button"
                        onClick={() => setActiveTab('basic')}
                        className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors flex items-center gap-2 border-b-2 ${
                            activeTab === 'basic'
                                ? 'bg-white border-[#0E7C7B] text-[#0E7C7B] font-bold'
                                : 'border-transparent text-gray-500 hover:text-gray-700'
                        }`}
                    >
                        <FiInfo className="w-4 h-4" />
                        মৌলিক তথ্য
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('media')}
                        className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors flex items-center gap-2 border-b-2 ${
                            activeTab === 'media'
                                ? 'bg-white border-[#0E7C7B] text-[#0E7C7B] font-bold'
                                : 'border-transparent text-gray-500 hover:text-gray-700'
                        }`}
                    >
                        <FiUpload className="w-4 h-4" />
                        ছবি ও লোগো
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('contact')}
                        className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors flex items-center gap-2 border-b-2 ${
                            activeTab === 'contact'
                                ? 'bg-white border-[#0E7C7B] text-[#0E7C7B] font-bold'
                                : 'border-transparent text-gray-500 hover:text-gray-700'
                        }`}
                    >
                        <FiMapPin className="w-4 h-4" />
                        ঠিকানা ও সময়সূচী
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('services')}
                        className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors flex items-center gap-2 border-b-2 ${
                            activeTab === 'services'
                                ? 'bg-white border-[#0E7C7B] text-[#0E7C7B] font-bold'
                                : 'border-transparent text-gray-500 hover:text-gray-700'
                        }`}
                    >
                        <FiActivity className="w-4 h-4" />
                        সেবা, টেস্ট ও প্যাকেজ
                    </button>
                </div>

                {/* Form Body */}
                <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
                    {activeTab === 'basic' && (
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    ডায়াগনস্টিক সেন্টারের নাম (name) *
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    placeholder="e.g. পপুলার ডায়াগনস্টিক সেন্টার"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    বিবরণী ও পরিচিতি (description)
                                </label>
                                <textarea
                                    name="description"
                                    rows="5"
                                    value={formData.description}
                                    onChange={handleChange}
                                    placeholder="ডায়াগনস্টিক সেন্টারের সেবা, ল্যাব প্রযুক্তি ও বিশেষত্ব..."
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                ></textarea>
                            </div>
                        </div>
                    )}

                    {activeTab === 'media' && (
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    লোগো চিত্র URL (logo)
                                </label>
                                <input
                                    type="text"
                                    name="logo"
                                    value={formData.logo}
                                    onChange={handleChange}
                                    placeholder="https://..."
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    কভার চিত্র URL (coverImage)
                                </label>
                                <input
                                    type="text"
                                    name="coverImage"
                                    value={formData.coverImage}
                                    onChange={handleChange}
                                    placeholder="https://..."
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    গ্যালারি ছবিসমূহ [images[]] (কমা দিয়ে পৃথক করুন)
                                </label>
                                <textarea
                                    name="images"
                                    rows="3"
                                    value={formData.images}
                                    onChange={handleChange}
                                    placeholder="https://img1.jpg, https://img2.jpg"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                ></textarea>
                            </div>
                        </div>
                    )}

                    {activeTab === 'contact' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="md:col-span-2">
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    ঠিকানা (address) *
                                </label>
                                <input
                                    type="text"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    required
                                    placeholder="e.g. মেডিকেল মোড়, জেল রোড, দিনাজপুর সদর"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    এলাকা (area)
                                </label>
                                <input
                                    type="text"
                                    name="area"
                                    value={formData.area}
                                    onChange={handleChange}
                                    placeholder="e.g. মেডিকেল মোড়, বালুবাড়ী"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    পরীক্ষা সিরিয়াল ফোন নম্বর (phone) *
                                </label>
                                <input
                                    type="text"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    required
                                    placeholder="e.g. 0531-65432"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    জরুরী হটলাইন (emergencyPhone)
                                </label>
                                <input
                                    type="text"
                                    name="emergencyPhone"
                                    value={formData.emergencyPhone}
                                    onChange={handleChange}
                                    placeholder="e.g. 01711-000000"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    ইমেইল (email)
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="e.g. info@diagnostic.com"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    অনলাইন রিপোর্ট পোর্টাল URL (website)
                                </label>
                                <input
                                    type="url"
                                    name="website"
                                    value={formData.website}
                                    onChange={handleChange}
                                    placeholder="https://..."
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    খোলার সময় (openingTime)
                                </label>
                                <input
                                    type="text"
                                    name="openingTime"
                                    value={formData.openingTime}
                                    onChange={handleChange}
                                    placeholder="07:00 AM"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    বন্ধের সময় (closingTime)
                                </label>
                                <input
                                    type="text"
                                    name="closingTime"
                                    value={formData.closingTime}
                                    onChange={handleChange}
                                    placeholder="11:00 PM"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    জিও লোকেশন / ম্যাপ (location)
                                </label>
                                <input
                                    type="text"
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    placeholder="e.g. মেডিকেল মোড়, দিনাজপুর সদর"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>
                        </div>
                    )}

                    {activeTab === 'services' && (
                        <div className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-800 mb-1">
                                        নির্ণয় ও চিকিৎসাসেবাসমূহ [services[]] (প্রতি লাইনে একটি)
                                    </label>
                                    <textarea
                                        name="services"
                                        rows="3"
                                        value={formData.services}
                                        onChange={handleChange}
                                        placeholder="অটোমেটেড প্যাথলজি ল্যাব&#10;১২৮-স্লাইস সিটি স্ক্যান&#10;ডিজিটাল ৪ডি আল্ট্রাসোনোগ্রাফি"
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                    ></textarea>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-800 mb-1">
                                        উপলব্ধ প্যাথলজি টেস্টসমূহ [tests[]] (কমা দিয়ে পৃথক করুন)
                                    </label>
                                    <textarea
                                        name="tests"
                                        rows="3"
                                        value={formData.tests}
                                        onChange={handleChange}
                                        placeholder="সিবিসি, লিপিড প্রোফাইল, সিরাম ক্রিয়েটিনিন, টিএসএইচ, ভিটামিন ডি"
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                    ></textarea>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-800 mb-1">
                                        হেলথ চেকআপ প্যাকেজসমূহ [testPackages[]] (প্রতি লাইনে একটি)
                                    </label>
                                    <textarea
                                        name="testPackages"
                                        rows="3"
                                        value={formData.testPackages}
                                        onChange={handleChange}
                                        placeholder="এক্সিকিউটিভ হেলথ চেকআপ (৳৩৫০০)&#10;ডায়াবেটিস কমপ্লিট কেয়ার (৳১৮০০)"
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                    ></textarea>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-800 mb-1">
                                        বিশেষজ্ঞ কনসালট্যান্ট ও প্যাথলজিস্ট [doctors[]] (প্রতি লাইনে একটি)
                                    </label>
                                    <textarea
                                        name="doctors"
                                        rows="3"
                                        value={formData.doctors}
                                        onChange={handleChange}
                                        placeholder="অধ্যাপক ডা: মো: রফিকুল ইসলাম (মেডিসিন)&#10;ডা: ফারহানা ইয়াসমিন (গাইনি)"
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                    ></textarea>
                                </div>
                            </div>

                            {/* Boolean Switches */}
                            <div className="bg-teal-50/50 p-4 rounded-xl border border-teal-100 space-y-3">
                                <h4 className="text-sm font-bold text-[#0E7C7B]">বিশেষ সুবিধাসমূহ</h4>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                    <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-800">
                                        <input
                                            type="checkbox"
                                            name="homeSampleCollection"
                                            checked={formData.homeSampleCollection}
                                            onChange={handleChange}
                                            className="w-4 h-4 text-[#0E7C7B] rounded focus:ring-[#0E7C7B]"
                                        />
                                        <span>বাসা থেকে স্যাম্পল সংগ্রহ</span>
                                    </label>

                                    <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-800">
                                        <input
                                            type="checkbox"
                                            name="onlineReport"
                                            checked={formData.onlineReport}
                                            onChange={handleChange}
                                            className="w-4 h-4 text-[#0E7C7B] rounded focus:ring-[#0E7C7B]"
                                        />
                                        <span>অনলাইন রিপোর্ট ডাউনলোড</span>
                                    </label>

                                    <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-800">
                                        <input
                                            type="checkbox"
                                            name="ambulance"
                                            checked={formData.ambulance}
                                            onChange={handleChange}
                                            className="w-4 h-4 text-[#0E7C7B] rounded focus:ring-[#0E7C7B]"
                                        />
                                        <span>২৪/৭ এম্বুলেন্স সুবিধা</span>
                                    </label>

                                    <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-800">
                                        <input
                                            type="checkbox"
                                            name="isVerified"
                                            checked={formData.isVerified}
                                            onChange={handleChange}
                                            className="w-4 h-4 text-[#0E7C7B] rounded focus:ring-[#0E7C7B]"
                                        />
                                        <span>স্মার্ট সিটি যাচাইকৃত</span>
                                    </label>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    স্ট্যাটাস (status)
                                </label>
                                <select
                                    name="status"
                                    value={formData.status}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                >
                                    <option value="active">সক্রিয় (active)</option>
                                    <option value="pending">পেন্ডিং (pending)</option>
                                    <option value="archived">আর্কাইভড (archived)</option>
                                </select>
                            </div>
                        </div>
                    )}

                    {/* Submit Bar */}
                    <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-5 py-2.5 border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-100 transition-colors font-medium text-sm"
                        >
                            বাতিল করুন
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="px-6 py-2.5 bg-[#0E7C7B] text-white rounded-xl hover:bg-[#095756] transition-colors font-bold text-sm flex items-center gap-2 shadow-md disabled:opacity-50"
                        >
                            {isSubmitting ? (
                                <span>সংরক্ষণ হচ্ছে...</span>
                            ) : (
                                <>
                                    <FiCheck className="w-5 h-5" />
                                    <span>{initialData ? 'আপডেট করুন' : 'ডায়াগনস্টিক যোগ করুন'}</span>
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default DiagnosticCenterFormModal;
