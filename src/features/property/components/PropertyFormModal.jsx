'use client';

import React, { useState, useEffect } from 'react';
import { FiX, FiSave, FiPlus, FiTrash2, FiHome, FiCheckCircle } from 'react-icons/fi';

export const PropertyFormModal = ({ isOpen, onClose, onSubmit, initialData = null, isSubmitting = false }) => {
    const [activeTab, setActiveTab] = useState('basic');
    const [formData, setFormData] = useState({
        title: '',
        propertyType: 'ফ্ল্যাট / অপার্টমেন্ট',
        listingType: 'বিক্রি (For Sale)',
        description: '',
        images: ['https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80'],
        address: '',
        area: 'উপশহর',
        location: { latitude: 25.6217, longitude: 88.6354 },
        size: '১৪৫০ বর্গফুট',
        price: '৬৫,০০,০০০ টাকা',
        pricePerUnit: '৪,৪৮২ টাকা/বর্গফুট',
        bedrooms: 3,
        bathrooms: 2,
        floor: '৪র্থ তলা',
        parking: true,
        facing: 'দক্ষিণমুখী',
        roadWidth: '২০ ফুট রাস্তা',
        landType: 'বাস্তুবাড়ী',
        ownerName: '',
        ownerPhone: '',
        agentName: '',
        agentPhone: '',
        documentsAvailable: true,
        utilities: ['বিদ্যুৎ সংযোগ', 'ওয়াসা পানি', 'লিফট', 'সিসিটিভি নিরাপত্তা'],
        postedDate: new Date().toISOString().split('T')[0],
        isFeatured: true,
        isVerified: true,
        status: 'active'
    });

    const [newImageUrl, setNewImageUrl] = useState('');

    const availablePropertyTypes = [
        'ফ্ল্যাট / অপার্টমেন্ট',
        'আবাসিক জমি',
        'প্লট',
        'বাণিজ্যিক জমি',
        'বাণিজ্যিক স্পেস / শোরুম',
        'ইন্ডাস্ট্রিয়াল প্রপার্টি'
    ];

    const availableListingTypes = [
        'বিক্রি (For Sale)',
        'ভাড়া (For Rent)',
        'লিজ (Lease)'
    ];

    const commonUtilities = [
        'বিদ্যুৎ সংযোগ',
        'ওয়াসা বিশুদ্ধ পানি',
        'ডিপ টিউবওয়েল',
        'তিতাস গ্যাস লাইন',
        'আধুনিক লিফট',
        'আলাদা জেনারেটর ব্যাকআপ',
        '২৪/৭ সিসিটিভি গার্ড',
        'গ্যারেজ পার্কিং'
    ];

    useEffect(() => {
        if (initialData) {
            setFormData({
                title: initialData.title || initialData.name || '',
                propertyType: initialData.propertyType || 'ফ্ল্যাট / অপার্টমেন্ট',
                listingType: initialData.listingType || 'বিক্রি (For Sale)',
                description: initialData.description || '',
                images: Array.isArray(initialData.images) && initialData.images.length > 0 
                    ? initialData.images 
                    : ['https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80'],
                address: initialData.address || '',
                area: initialData.area || 'উপশহর',
                location: {
                    latitude: Number(initialData.location?.latitude) || 25.6217,
                    longitude: Number(initialData.location?.longitude) || 88.6354
                },
                size: initialData.size || '',
                price: initialData.price || '',
                pricePerUnit: initialData.pricePerUnit || '',
                bedrooms: Number(initialData.bedrooms) || 0,
                bathrooms: Number(initialData.bathrooms) || 0,
                floor: initialData.floor || '',
                parking: initialData.parking !== undefined ? Boolean(initialData.parking) : true,
                facing: initialData.facing || 'দক্ষিণমুখী',
                roadWidth: initialData.roadWidth || '',
                landType: initialData.landType || '',
                ownerName: initialData.ownerName || '',
                ownerPhone: initialData.ownerPhone || initialData.phone || '',
                agentName: initialData.agentName || '',
                agentPhone: initialData.agentPhone || '',
                documentsAvailable: initialData.documentsAvailable !== undefined ? Boolean(initialData.documentsAvailable) : true,
                utilities: Array.isArray(initialData.utilities) ? initialData.utilities : ['বিদ্যুৎ সংযোগ'],
                postedDate: initialData.postedDate || new Date().toISOString().split('T')[0],
                isFeatured: initialData.isFeatured !== undefined ? Boolean(initialData.isFeatured) : true,
                isVerified: initialData.isVerified !== undefined ? Boolean(initialData.isVerified) : true,
                status: initialData.status || 'active'
            });
        }
    }, [initialData, isOpen]);

    if (!isOpen) return null;

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleLocationChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            location: {
                ...prev.location,
                [name]: parseFloat(value) || 0
            }
        }));
    };

    const handleAddImage = () => {
        if (newImageUrl.trim() && !formData.images.includes(newImageUrl.trim())) {
            setFormData(prev => ({
                ...prev,
                images: [...prev.images, newImageUrl.trim()]
            }));
            setNewImageUrl('');
        }
    };

    const handleRemoveImage = (index) => {
        setFormData(prev => ({
            ...prev,
            images: prev.images.filter((_, i) => i !== index)
        }));
    };

    const handleUtilityToggle = (utility) => {
        setFormData(prev => ({
            ...prev,
            utilities: prev.utilities.includes(utility)
                ? prev.utilities.filter(u => u !== utility)
                : [...prev.utilities, utility]
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
            <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden border border-slate-200">
                {/* Header */}
                <div className="bg-[#0E7C7B] text-white p-5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <FiHome className="text-2xl" />
                        <h2 className="text-xl font-bold">
                            {initialData ? 'প্রপার্টি তথ্য আপডেট করুন' : 'নতুন ফ্ল্যাট / জমি যোগ করুন'}
                        </h2>
                    </div>
                    <button 
                        onClick={onClose}
                        className="p-2 hover:bg-white/20 rounded-full transition-colors"
                    >
                        <FiX className="text-xl" />
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex border-b border-slate-200 bg-slate-50 px-5 gap-2 pt-3">
                    {[
                        { id: 'basic', label: 'প্রাথমিক ও টাইপ' },
                        { id: 'specs', label: 'সাইজ, মূল্য ও মেজারমেন্ট' },
                        { id: 'contacts', label: 'মালিক ও এজেন্ট কন্ট্রাক্ট' },
                        { id: 'features', label: 'সুবিধাসমূহ, ছবি ও অবস্থান' }
                    ].map(tab => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => setActiveTab(tab.id)}
                            className={`pb-3 px-4 text-sm font-semibold border-b-2 transition-colors ${
                                activeTab === tab.id
                                    ? 'border-[#0E7C7B] text-[#0E7C7B]'
                                    : 'border-transparent text-slate-600 hover:text-slate-900'
                            }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Form Body */}
                <form onSubmit={handleSubmit} className="p-6 overflow-y-auto flex-1 space-y-5">
                    {/* TAB 1: BASIC INFO & TYPE */}
                    {activeTab === 'basic' && (
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1">
                                    বিজ্ঞাপনের শিরোনাম (Title) <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleInputChange}
                                    required
                                    placeholder="যেমন: উপশহরে ৩ বেডরুমের আল্ট্রা লাক্সারি ফ্ল্যাট বিক্রি"
                                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        সম্পত্তির ধরন (Property Type)
                                    </label>
                                    <select
                                        name="propertyType"
                                        value={formData.propertyType}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm bg-white"
                                    >
                                        {availablePropertyTypes.map(type => (
                                            <option key={type} value={type}>{type}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        বিজ্ঞাপনের ধরন (Listing Type)
                                    </label>
                                    <select
                                        name="listingType"
                                        value={formData.listingType}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm bg-white"
                                    >
                                        {availableListingTypes.map(type => (
                                            <option key={type} value={type}>{type}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        ঠিকানা (Address) <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="address"
                                        value={formData.address}
                                        onChange={handleInputChange}
                                        required
                                        placeholder="ব্লক-৪, উপশহর প্রধান সড়ক, দিনাজপুর"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        এলাকা / লোকেশন (Area)
                                    </label>
                                    <input
                                        type="text"
                                        name="area"
                                        value={formData.area}
                                        onChange={handleInputChange}
                                        placeholder="উপশহর"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1">
                                    বিস্তারিত বিবরণ (Description)
                                </label>
                                <textarea
                                    name="description"
                                    rows={3}
                                    value={formData.description}
                                    onChange={handleInputChange}
                                    placeholder="সম্পত্তি সংক্রান্ত বিস্তারিত তথ্য ও সুবিধা..."
                                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                />
                            </div>
                        </div>
                    )}

                    {/* TAB 2: SPECS, PRICING & MEASUREMENT */}
                    {activeTab === 'specs' && (
                        <div className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        মোট মূল্য (Total Price) <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="price"
                                        value={formData.price}
                                        onChange={handleInputChange}
                                        required
                                        placeholder="যেমন: ৬৫,০০,০০০ টাকা"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        প্রতি এককের মূল্য (Price / Unit)
                                    </label>
                                    <input
                                        type="text"
                                        name="pricePerUnit"
                                        value={formData.pricePerUnit}
                                        onChange={handleInputChange}
                                        placeholder="যেমন: ৪,৪৮২ টাকা/বর্গফুট"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        আকার / আয়তন (Size)
                                    </label>
                                    <input
                                        type="text"
                                        name="size"
                                        value={formData.size}
                                        onChange={handleInputChange}
                                        placeholder="যেমন: ১৪৫০ বর্গফুট / ৫ শতাংশ"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        বেডরুম সংখ্যা
                                    </label>
                                    <input
                                        type="number"
                                        name="bedrooms"
                                        value={formData.bedrooms}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        বাথরুম সংখ্যা
                                    </label>
                                    <input
                                        type="number"
                                        name="bathrooms"
                                        value={formData.bathrooms}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        ফ্লোর লেভেল / তলা
                                    </label>
                                    <input
                                        type="text"
                                        name="floor"
                                        value={formData.floor}
                                        onChange={handleInputChange}
                                        placeholder="৪র্থ তলা"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        দিক / ফেসিং (Facing)
                                    </label>
                                    <input
                                        type="text"
                                        name="facing"
                                        value={formData.facing}
                                        onChange={handleInputChange}
                                        placeholder="দক্ষিণমুখী"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        রাস্তার চওড়া (Road Width)
                                    </label>
                                    <input
                                        type="text"
                                        name="roadWidth"
                                        value={formData.roadWidth}
                                        onChange={handleInputChange}
                                        placeholder="২০ ফুট রাস্তা"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        জমির শ্রেণি (Land Type)
                                    </label>
                                    <input
                                        type="text"
                                        name="landType"
                                        value={formData.landType}
                                        onChange={handleInputChange}
                                        placeholder="বাস্তুবাড়ী / নাল / বাণিজ্যিক"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                </div>
                            </div>

                            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex items-center justify-between">
                                <label className="flex items-center gap-3 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        name="parking"
                                        checked={formData.parking}
                                        onChange={handleInputChange}
                                        className="w-4 h-4 text-[#0E7C7B] rounded focus:ring-[#0E7C7B]"
                                    />
                                    <span className="text-sm font-semibold text-slate-800">গ্যারেজ / পার্কিং সুবিধা রয়েছে</span>
                                </label>
                            </div>
                        </div>
                    )}

                    {/* TAB 3: CONTACTS & DOCUMENTS */}
                    {activeTab === 'contacts' && (
                        <div className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        মালিকের নাম (Owner Name) <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="ownerName"
                                        value={formData.ownerName}
                                        onChange={handleInputChange}
                                        required
                                        placeholder="হাজী মোঃ রফিকুল ইসলাম"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        মালিকের ফোন নম্বর (Owner Phone) <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="ownerPhone"
                                        value={formData.ownerPhone}
                                        onChange={handleInputChange}
                                        required
                                        placeholder="01711998877"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        এজেন্ট / মিডিয়ার নাম (Agent Name)
                                    </label>
                                    <input
                                        type="text"
                                        name="agentName"
                                        value={formData.agentName}
                                        onChange={handleInputChange}
                                        placeholder="দিনাজপুর রিয়েল এস্টেট এজেন্ট"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        এজেন্টের ফোন নম্বর (Agent Phone)
                                    </label>
                                    <input
                                        type="text"
                                        name="agentPhone"
                                        value={formData.agentPhone}
                                        onChange={handleInputChange}
                                        placeholder="01712887766"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                </div>
                            </div>

                            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                                <label className="flex items-center gap-3 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        name="documentsAvailable"
                                        checked={formData.documentsAvailable}
                                        onChange={handleInputChange}
                                        className="w-4 h-4 text-[#0E7C7B] rounded focus:ring-[#0E7C7B]"
                                    />
                                    <div>
                                        <span className="text-sm font-semibold text-slate-800">খতিয়ান, নামজারি ও সকল বৈধ কাগজপত্র সম্পূর্ণ তৈরি</span>
                                        <p className="text-xs text-slate-500">নিষ্কণ্টক জমি/ফ্ল্যাট যাচাইকৃত স্ট্যাটাস প্রদর্শন করবে</p>
                                    </div>
                                </label>
                            </div>
                        </div>
                    )}

                    {/* TAB 4: FEATURES, IMAGES & LOCATION */}
                    {activeTab === 'features' && (
                        <div className="space-y-5">
                            {/* Images Gallery Manager */}
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    ছবি গ্যালারি (Image URLs)
                                </label>
                                <div className="flex gap-2 mb-3">
                                    <input
                                        type="url"
                                        value={newImageUrl}
                                        onChange={(e) => setNewImageUrl(e.target.value)}
                                        placeholder="https://example.com/property.jpg"
                                        className="flex-1 px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                    <button
                                        type="button"
                                        onClick={handleAddImage}
                                        className="px-4 py-2 bg-[#0E7C7B] text-white rounded-xl hover:bg-[#0b6362] transition-colors text-sm font-semibold flex items-center gap-1"
                                    >
                                        <FiPlus /> যোগ করুন
                                    </button>
                                </div>
                                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                                    {formData.images.map((img, idx) => (
                                        <div key={idx} className="relative group rounded-xl overflow-hidden border border-slate-200 h-20 bg-slate-100">
                                            <img src={img} alt={`Property ${idx}`} className="w-full h-full object-cover" />
                                            <button
                                                type="button"
                                                onClick={() => handleRemoveImage(idx)}
                                                className="absolute top-1 right-1 bg-red-600 text-white p-1 rounded-full text-xs shadow hover:bg-red-700"
                                            >
                                                <FiTrash2 />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Utilities checklist */}
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    ইউটিলিটি ও আনুষঙ্গিক সুবিধাসমূহ (Utilities)
                                </label>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                                    {commonUtilities.map((utility) => {
                                        const isSelected = formData.utilities.includes(utility);
                                        return (
                                            <button
                                                type="button"
                                                key={utility}
                                                onClick={() => handleUtilityToggle(utility)}
                                                className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-all text-left flex items-center justify-between ${
                                                    isSelected
                                                        ? 'bg-emerald-50 border-[#0E7C7B] text-[#0E7C7B]'
                                                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                                                }`}
                                            >
                                                <span>{utility}</span>
                                                {isSelected && <FiCheckCircle className="text-[#0E7C7B]" />}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Location Coordinates */}
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    গুগল ম্যাপ স্থানাঙ্ক (Coordinates)
                                </label>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <span className="text-xs text-slate-500 block mb-1">Latitude</span>
                                        <input
                                            type="number"
                                            step="any"
                                            name="latitude"
                                            value={formData.location.latitude}
                                            onChange={handleLocationChange}
                                            className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                        />
                                    </div>
                                    <div>
                                        <span className="text-xs text-slate-500 block mb-1">Longitude</span>
                                        <input
                                            type="number"
                                            step="any"
                                            name="longitude"
                                            value={formData.location.longitude}
                                            onChange={handleLocationChange}
                                            className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Status & Badges */}
                            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                                <div className="flex items-center gap-6">
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            name="isFeatured"
                                            checked={formData.isFeatured}
                                            onChange={handleInputChange}
                                            className="w-4 h-4 text-[#0E7C7B] rounded"
                                        />
                                        <span className="text-sm font-semibold text-slate-800">ফিচার্ড প্রপার্টি</span>
                                    </label>

                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            name="isVerified"
                                            checked={formData.isVerified}
                                            onChange={handleInputChange}
                                            className="w-4 h-4 text-[#0E7C7B] rounded"
                                        />
                                        <span className="text-sm font-semibold text-slate-800">স্মার্ট সিটি ভেরিফাইড</span>
                                    </label>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        স্ট্যাটাস
                                    </label>
                                    <select
                                        name="status"
                                        value={formData.status}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm bg-white"
                                    >
                                        <option value="active">সক্রিয় (Active)</option>
                                        <option value="inactive">নিষ্ক্রিয় (Inactive)</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Submit Footer */}
                    <div className="pt-4 border-t border-slate-200 flex justify-end gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-5 py-2.5 border border-slate-300 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors text-sm font-semibold"
                        >
                            বাতিল
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="px-6 py-2.5 bg-[#0E7C7B] text-white rounded-xl hover:bg-[#0b6362] transition-colors text-sm font-semibold flex items-center gap-2 shadow-md disabled:opacity-50"
                        >
                            <FiSave />
                            {isSubmitting ? 'সংরক্ষণ হচ্ছে...' : (initialData ? 'আপডেট করুন' : 'সংরক্ষণ করুন')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default PropertyFormModal;
