'use client';

import React, { useState, useEffect } from 'react';
import { FiX, FiSave, FiPlus, FiTrash2, FiUser, FiBriefcase, FiAward, FiGlobe, FiFacebook, FiInstagram, FiYoutube } from 'react-icons/fi';

export const EntrepreneurFormModal = ({ isOpen, onClose, onSubmit, initialData = null, isSubmitting = false }) => {
    const [activeTab, setActiveTab] = useState('basic');
    const [formData, setFormData] = useState({
        name: '',
        profileImage: '',
        businessName: '',
        businessCategory: 'হস্তশিল্প ও কুটির শিল্প',
        logo: '',
        coverImage: '',
        description: '',
        story: '',
        products: ['হস্তশিল্প পণ্য', 'নকশী কাঁথা'],
        services: ['পাইকারি সরবরাহ', 'অনলাইন অর্ডার'],
        phone: '',
        email: '',
        website: '',
        socialLinks: { facebook: '', instagram: '', youtube: '' },
        address: '',
        location: { latitude: 25.6217, longitude: 88.6354 },
        establishedYear: '২০১৯',
        teamSize: '১৫ জন',
        achievements: ['জয়িতা পুরস্কার ২০২০'],
        isFeatured: true,
        isVerified: true,
        status: 'active'
    });

    const [newProduct, setNewProduct] = useState('');
    const [newService, setNewService] = useState('');
    const [newAchievement, setNewAchievement] = useState('');

    const availableCategories = [
        'হস্তশিল্প ও কুটির শিল্প',
        'কৃষি প্রক্রিয়াজাতকরণ',
        'ই-কমার্স ও ফ্যাশন',
        'খাদ্য ও পানীয়',
        'আইটি ও ফ্রিল্যান্সিং',
        'শিক্ষা ও ট্রেনিং'
    ];

    useEffect(() => {
        if (initialData) {
            setFormData({
                name: initialData.name || initialData.title || '',
                profileImage: initialData.profileImage || '',
                businessName: initialData.businessName || initialData.name || '',
                businessCategory: initialData.businessCategory || 'হস্তশিল্প ও কুটির শিল্প',
                logo: initialData.logo || '',
                coverImage: initialData.coverImage || '',
                description: initialData.description || '',
                story: initialData.story || '',
                products: Array.isArray(initialData.products) && initialData.products.length > 0 
                    ? initialData.products 
                    : ['হস্তশিল্প পণ্য'],
                services: Array.isArray(initialData.services) && initialData.services.length > 0 
                    ? initialData.services 
                    : ['অনলাইন অর্ডার'],
                phone: initialData.phone || initialData.contactPhone || '',
                email: initialData.email || '',
                website: initialData.website || '',
                socialLinks: typeof initialData.socialLinks === 'object' && initialData.socialLinks !== null
                    ? { facebook: initialData.socialLinks.facebook || '', instagram: initialData.socialLinks.instagram || '', youtube: initialData.socialLinks.youtube || '' }
                    : { facebook: '', instagram: '', youtube: '' },
                address: initialData.address || '',
                location: {
                    latitude: Number(initialData.location?.latitude) || 25.6217,
                    longitude: Number(initialData.location?.longitude) || 88.6354
                },
                establishedYear: initialData.establishedYear || '২০১৯',
                teamSize: initialData.teamSize || '১০ জন',
                achievements: Array.isArray(initialData.achievements) ? initialData.achievements : [],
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

    const handleSocialChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            socialLinks: {
                ...prev.socialLinks,
                [name]: value
            }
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

    const handleAddProduct = () => {
        if (newProduct.trim() && !formData.products.includes(newProduct.trim())) {
            setFormData(prev => ({ ...prev, products: [...prev.products, newProduct.trim()] }));
            setNewProduct('');
        }
    };

    const handleRemoveProduct = (prod) => {
        setFormData(prev => ({ ...prev, products: prev.products.filter(p => p !== prod) }));
    };

    const handleAddService = () => {
        if (newService.trim() && !formData.services.includes(newService.trim())) {
            setFormData(prev => ({ ...prev, services: [...prev.services, newService.trim()] }));
            setNewService('');
        }
    };

    const handleRemoveService = (serv) => {
        setFormData(prev => ({ ...prev, services: prev.services.filter(s => s !== serv) }));
    };

    const handleAddAchievement = () => {
        if (newAchievement.trim() && !formData.achievements.includes(newAchievement.trim())) {
            setFormData(prev => ({ ...prev, achievements: [...prev.achievements, newAchievement.trim()] }));
            setNewAchievement('');
        }
    };

    const handleRemoveAchievement = (ach) => {
        setFormData(prev => ({ ...prev, achievements: prev.achievements.filter(a => a !== ach) }));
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
                        <FiBriefcase className="text-2xl" />
                        <h2 className="text-xl font-bold">
                            {initialData ? 'উদ্যোক্তা তথ্য আপডেট করুন' : 'নতুন উদ্যোক্তা যুক্ত করুন'}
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
                        { id: 'basic', label: 'উদ্যোক্তা ও উদ্যোগের নাম' },
                        { id: 'products', label: 'পণ্য ও সেবাসমূহ' },
                        { id: 'story', label: 'গল্প ও অর্জনসমূহ' },
                        { id: 'contacts', label: 'সোশ্যাল লিংক ও লোকেশন' }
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
                    {/* TAB 1: BASIC INFO */}
                    {activeTab === 'basic' && (
                        <div className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        উদ্যোক্তার নাম <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        required
                                        placeholder="যেমন: মোছাঃ ফরিদা পারভীন"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        উদ্যোগ / ব্যবসার নাম <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="businessName"
                                        value={formData.businessName}
                                        onChange={handleInputChange}
                                        required
                                        placeholder="যেমন: দিনাজপুরি হস্তশিল্প ও বুটিকস"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        ব্যবসার ধরন (Business Category)
                                    </label>
                                    <select
                                        name="businessCategory"
                                        value={formData.businessCategory}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm bg-white"
                                    >
                                        {availableCategories.map(cat => (
                                            <option key={cat} value={cat}>{cat}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        উদ্যোক্তার ছবি URL (Profile Image)
                                    </label>
                                    <input
                                        type="url"
                                        name="profileImage"
                                        value={formData.profileImage}
                                        onChange={handleInputChange}
                                        placeholder="https://example.com/profile.jpg"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        ব্যবসার লোগো URL
                                    </label>
                                    <input
                                        type="url"
                                        name="logo"
                                        value={formData.logo}
                                        onChange={handleInputChange}
                                        placeholder="https://example.com/logo.png"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        কভার ফটো URL
                                    </label>
                                    <input
                                        type="url"
                                        name="coverImage"
                                        value={formData.coverImage}
                                        onChange={handleInputChange}
                                        placeholder="https://example.com/cover.jpg"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1">
                                    উদ্যোগের সংক্ষিপ্ত বিবরণ
                                </label>
                                <textarea
                                    name="description"
                                    rows={3}
                                    value={formData.description}
                                    onChange={handleInputChange}
                                    placeholder="উদ্যোগের লক্ষ্য ও কার্যাবলী..."
                                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        প্রতিষ্ঠার বছর (Established Year)
                                    </label>
                                    <input
                                        type="text"
                                        name="establishedYear"
                                        value={formData.establishedYear}
                                        onChange={handleInputChange}
                                        placeholder="২০১৯"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        টিমের আকার / কর্মীবাহিনী (Team Size)
                                    </label>
                                    <input
                                        type="text"
                                        name="teamSize"
                                        value={formData.teamSize}
                                        onChange={handleInputChange}
                                        placeholder="১৫ জন কর্মী"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* TAB 2: PRODUCTS & SERVICES */}
                    {activeTab === 'products' && (
                        <div className="space-y-5">
                            {/* Products */}
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    উৎপাদিত পণ্যসামগ্রীর তালিকা (Products)
                                </label>
                                <div className="flex gap-2 mb-3">
                                    <input
                                        type="text"
                                        value={newProduct}
                                        onChange={(e) => setNewProduct(e.target.value)}
                                        placeholder="পণ্যের নাম যোগ করুন (যেমন: নকশী কাঁথা)"
                                        className="flex-1 px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                    <button
                                        type="button"
                                        onClick={handleAddProduct}
                                        className="px-4 py-2 bg-[#0E7C7B] text-white rounded-xl hover:bg-[#0b6362] transition-colors text-sm font-semibold flex items-center gap-1"
                                    >
                                        <FiPlus /> যোগ করুন
                                    </button>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {formData.products.map((prod, idx) => (
                                        <span key={idx} className="bg-emerald-50 text-[#0E7C7B] border border-emerald-200 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5">
                                            {prod}
                                            <button
                                                type="button"
                                                onClick={() => handleRemoveProduct(prod)}
                                                className="hover:text-red-500"
                                            >
                                                &times;
                                            </button>
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Services */}
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    প্রদত্ত সেবাসমূহ (Services)
                                </label>
                                <div className="flex gap-2 mb-3">
                                    <input
                                        type="text"
                                        value={newService}
                                        onChange={(e) => setNewService(e.target.value)}
                                        placeholder="সেবার নাম যোগ করুন (যেমন: পাইকারি সরবরাহ)"
                                        className="flex-1 px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                    <button
                                        type="button"
                                        onClick={handleAddService}
                                        className="px-4 py-2 bg-[#0E7C7B] text-white rounded-xl hover:bg-[#0b6362] transition-colors text-sm font-semibold flex items-center gap-1"
                                    >
                                        <FiPlus /> যোগ করুন
                                    </button>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {formData.services.map((serv, idx) => (
                                        <span key={idx} className="bg-slate-100 text-slate-700 border border-slate-300 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5">
                                            {serv}
                                            <button
                                                type="button"
                                                onClick={() => handleRemoveService(serv)}
                                                className="hover:text-red-500"
                                            >
                                                &times;
                                            </button>
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* TAB 3: STORY & ACHIEVEMENTS */}
                    {activeTab === 'story' && (
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1">
                                    উদ্যোক্তার সাফল্যের গল্প (Success Story)
                                </label>
                                <textarea
                                    name="story"
                                    rows={5}
                                    value={formData.story}
                                    onChange={handleInputChange}
                                    placeholder="উদ্যোক্তা হিসেবে শুরুর গল্প, অনুপ্রেরণা ও অগ্রযাত্রার ইতিহাস..."
                                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                />
                            </div>

                            {/* Achievements */}
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    পুরস্কার ও অর্জনসমূহ (Achievements & Awards)
                                </label>
                                <div className="flex gap-2 mb-3">
                                    <input
                                        type="text"
                                        value={newAchievement}
                                        onChange={(e) => setNewAchievement(e.target.value)}
                                        placeholder="পুরস্কারের নাম যোগ করুন (যেমন: জয়িতা পুরস্কার ২০২০)"
                                        className="flex-1 px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                    <button
                                        type="button"
                                        onClick={handleAddAchievement}
                                        className="px-4 py-2 bg-[#0E7C7B] text-white rounded-xl hover:bg-[#0b6362] transition-colors text-sm font-semibold flex items-center gap-1"
                                    >
                                        <FiPlus /> যোগ করুন
                                    </button>
                                </div>
                                <div className="space-y-2">
                                    {formData.achievements.map((ach, idx) => (
                                        <div key={idx} className="flex items-center justify-between bg-amber-50 text-amber-900 border border-amber-200 p-2.5 rounded-xl text-xs font-semibold">
                                            <span className="flex items-center gap-2">
                                                <FiAward className="text-amber-600 text-sm" /> {ach}
                                            </span>
                                            <button
                                                type="button"
                                                onClick={() => handleRemoveAchievement(ach)}
                                                className="text-red-500 hover:text-red-700"
                                            >
                                                <FiTrash2 />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* TAB 4: CONTACTS, SOCIAL & LOCATION */}
                    {activeTab === 'contacts' && (
                        <div className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        ফোন নম্বর <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        required
                                        placeholder="01711223344"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        ইমেইল
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        placeholder="entrepreneur@gmail.com"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        ওয়েবসাইট / শপ লিংক
                                    </label>
                                    <input
                                        type="url"
                                        name="website"
                                        value={formData.website}
                                        onChange={handleInputChange}
                                        placeholder="https://shop.com"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        ফেসবুক পেজ URL
                                    </label>
                                    <input
                                        type="url"
                                        name="facebook"
                                        value={formData.socialLinks.facebook}
                                        onChange={handleSocialChange}
                                        placeholder="https://facebook.com/page"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1">
                                    শোরুম / কারখানা ও অফিশিয়াল ঠিকানা <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleInputChange}
                                    required
                                    placeholder="সুইহারী মির্জাপুর রোড, দিনাজপুর সদর, দিনাজপুর"
                                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                />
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

                            {/* Status & Flags */}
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
                                        <span className="text-sm font-semibold text-slate-800">ফিচার্ড উদ্যোক্তা</span>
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

export default EntrepreneurFormModal;
