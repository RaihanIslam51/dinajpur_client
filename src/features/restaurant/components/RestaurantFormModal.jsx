'use client';
import React, { useState, useEffect } from 'react';
import { FiX, FiCheck, FiUpload, FiStar, FiCoffee, FiMapPin, FiPhone, FiDollarSign, FiInfo } from 'react-icons/fi';

export const RestaurantFormModal = ({ isOpen, onClose, onSubmit, initialData = null, isSubmitting = false }) => {
    const [activeTab, setActiveTab] = useState('basic');

    const [formData, setFormData] = useState({
        name: '',
        cuisineType: 'বাংলা খাবার, কাচ্চি বিরিয়ানি',
        priceRange: '৳১৫০ - ৳১০০০',
        rating: 4.6,
        totalReviews: 120,
        description: '',

        logo: '',
        coverImage: '',
        images: '',

        address: '',
        area: 'দিনাজপুর সদর',
        phone: '',
        email: '',
        website: '',
        openingTime: '10:00 AM',
        closingTime: '10:30 PM',
        location: '',

        menu: '',
        facilities: '',
        paymentMethods: 'ক্যাশ, বিকাশ, নগদ',
        deliveryAvailable: true,
        takeaway: true,
        reservationAvailable: true,

        isFeatured: false,
        isVerified: true,
        status: 'active'
    });

    useEffect(() => {
        if (initialData) {
            setFormData({
                name: initialData.name || initialData.title || '',
                cuisineType: Array.isArray(initialData.cuisineType) ? initialData.cuisineType.join(', ') : (initialData.category || 'বাংলা খাবার'),
                priceRange: initialData.priceRange || '৳১৫০ - ৳১০০০',
                rating: initialData.rating !== undefined ? initialData.rating : 4.6,
                totalReviews: initialData.totalReviews !== undefined ? initialData.totalReviews : 120,
                description: initialData.description || '',

                logo: initialData.logo || '',
                coverImage: initialData.coverImage || '',
                images: Array.isArray(initialData.images) ? initialData.images.join(', ') : (initialData.image || ''),

                address: initialData.address || '',
                area: initialData.area || 'দিনাজপুর সদর',
                phone: initialData.phone || initialData.contactPhone || '',
                email: initialData.email || '',
                website: initialData.website || '',
                openingTime: initialData.openingTime || '10:00 AM',
                closingTime: initialData.closingTime || '10:30 PM',
                location: initialData.location || '',

                menu: Array.isArray(initialData.menu) ? initialData.menu.join('\n') : '',
                facilities: Array.isArray(initialData.facilities) ? initialData.facilities.join('\n') : '',
                paymentMethods: Array.isArray(initialData.paymentMethods) ? initialData.paymentMethods.join(', ') : 'ক্যাশ, বিকাশ',
                deliveryAvailable: initialData.deliveryAvailable !== undefined ? Boolean(initialData.deliveryAvailable) : true,
                takeaway: initialData.takeaway !== undefined ? Boolean(initialData.takeaway) : true,
                reservationAvailable: initialData.reservationAvailable !== undefined ? Boolean(initialData.reservationAvailable) : true,

                isFeatured: Boolean(initialData.isFeatured || initialData.featured),
                isVerified: initialData.isVerified !== undefined ? Boolean(initialData.isVerified) : true,
                status: initialData.status || 'active'
            });
        } else {
            setFormData({
                name: '',
                cuisineType: 'বাংলা খাবার, কাচ্চি বিরিয়ানি',
                priceRange: '৳১৫০ - ৳১০০০',
                rating: 4.6,
                totalReviews: 120,
                description: '',
                logo: '',
                coverImage: '',
                images: '',
                address: '',
                area: 'দিনাজপুর সদর',
                phone: '',
                email: '',
                website: '',
                openingTime: '10:00 AM',
                closingTime: '10:30 PM',
                location: '',
                menu: '',
                facilities: '',
                paymentMethods: 'ক্যাশ, বিকাশ, নগদ',
                deliveryAvailable: true,
                takeaway: true,
                reservationAvailable: true,
                isFeatured: false,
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

        const parsedCuisine = typeof formData.cuisineType === 'string'
            ? formData.cuisineType.split(',').map(s => s.trim()).filter(Boolean)
            : formData.cuisineType;

        const parsedPayment = typeof formData.paymentMethods === 'string'
            ? formData.paymentMethods.split(',').map(s => s.trim()).filter(Boolean)
            : formData.paymentMethods;

        const parsedImages = typeof formData.images === 'string'
            ? formData.images.split(',').map(s => s.trim()).filter(Boolean)
            : formData.images;

        const parsedMenu = typeof formData.menu === 'string'
            ? formData.menu.split('\n').map(s => s.trim()).filter(Boolean)
            : formData.menu;

        const parsedFacilities = typeof formData.facilities === 'string'
            ? formData.facilities.split('\n').map(s => s.trim()).filter(Boolean)
            : formData.facilities;

        onSubmit({
            ...formData,
            cuisineType: parsedCuisine,
            paymentMethods: parsedPayment,
            images: parsedImages,
            menu: parsedMenu,
            facilities: parsedFacilities,
            rating: Number(formData.rating),
            totalReviews: Number(formData.totalReviews)
        });
    };

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white border border-[#0E7C7B]/20 w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
                
                {/* Header */}
                <div className="bg-[#0E7C7B] text-white px-6 py-4 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-white/10 rounded-lg">
                            <FiCoffee className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold">
                                {initialData ? 'রেস্টুরেন্ট তথ্য সম্পাদনা' : 'নতুন রেস্টুরেন্ট যোগ করুন'}
                            </h2>
                            <p className="text-xs text-teal-100">রেস্টুরেন্টের ২৬টি ফিল্ডের তথ্য সঠিকভাবে পূরণ করুন</p>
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
                        ছবি ও ব্যানার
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
                        onClick={() => setActiveTab('menu')}
                        className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors flex items-center gap-2 border-b-2 ${
                            activeTab === 'menu'
                                ? 'bg-white border-[#0E7C7B] text-[#0E7C7B] font-bold'
                                : 'border-transparent text-gray-500 hover:text-gray-700'
                        }`}
                    >
                        <FiStar className="w-4 h-4" />
                        মেনু, সুবিধা ও সার্ভিস
                    </button>
                </div>

                {/* Form Body */}
                <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
                    {activeTab === 'basic' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="md:col-span-2">
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    রেস্টুরেন্টের নাম *
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    placeholder="e.g. রূপসী বাংলা রেস্টুরেন্ট"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    খাবারের ধরনসমূহ [cuisineType[]] (কমা দিয়ে পৃথক করুন)
                                </label>
                                <input
                                    type="text"
                                    name="cuisineType"
                                    value={formData.cuisineType}
                                    onChange={handleChange}
                                    placeholder="বাংলা খাবার, কাচ্চি বিরিয়ানি, চাইনিজ, ফাস্টফুড"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    মূল্য পরিসর (priceRange)
                                </label>
                                <input
                                    type="text"
                                    name="priceRange"
                                    value={formData.priceRange}
                                    onChange={handleChange}
                                    placeholder="e.g. ৳১৫০ - ৳১০০০"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    ইউজার রেটিং (rating 1.0 - 5.0)
                                </label>
                                <input
                                    type="number"
                                    step="0.1"
                                    min="1"
                                    max="5"
                                    name="rating"
                                    value={formData.rating}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    মোট রিভিউ সংখ্যা (totalReviews)
                                </label>
                                <input
                                    type="number"
                                    name="totalReviews"
                                    value={formData.totalReviews}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    বিবরণী ও বিশেষত্ব (description)
                                </label>
                                <textarea
                                    name="description"
                                    rows="4"
                                    value={formData.description}
                                    onChange={handleChange}
                                    placeholder="রেস্টুরেন্টের স্পেশাল রেসিপি, ডাইনিং পরিবেশ ও খাবারের মান..."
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
                                    placeholder="e.g. মডার্ন মোড়, ফুলবাড়ী বাসস্ট্যান্ড সংলগ্ন, দিনাজপুর সদর"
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
                                    placeholder="e.g. মডার্ন মোড়, সুইহারী, পুলহাট"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    ফোন নম্বর (phone) *
                                </label>
                                <input
                                    type="text"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    required
                                    placeholder="e.g. 01712-000000"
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
                                    placeholder="e.g. info@restaurant.com"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    ওয়েবসাইট / ফেসবুক পেজ (website)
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
                                    placeholder="10:00 AM"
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
                                    placeholder="10:30 PM"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    জিপিএস / গুগল ম্যাপ অবস্থান (location)
                                </label>
                                <input
                                    type="text"
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    placeholder="e.g. মডার্ন মোড়, দিনাজপুর সদর"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>
                        </div>
                    )}

                    {activeTab === 'menu' && (
                        <div className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-800 mb-1">
                                        স্পেশাল মেনু ও খাবারের তালিকা [menu[]] (প্রতি লাইনে একটি)
                                    </label>
                                    <textarea
                                        name="menu"
                                        rows="4"
                                        value={formData.menu}
                                        onChange={handleChange}
                                        placeholder="কাচ্চি বিরিয়ানি ডেলাক্স (৳২৮০)&#10;মোরগ পোলাও (৳২৩০)&#10;চিকেন ফ্রাইড রাইস সেট (৳৩৫০)"
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                    ></textarea>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-800 mb-1">
                                        সুবিধাসমূহ [facilities[]] (প্রতি লাইনে একটি)
                                    </label>
                                    <textarea
                                        name="facilities"
                                        rows="4"
                                        value={formData.facilities}
                                        onChange={handleChange}
                                        placeholder="এসি ফ্যামিলি কেবিন&#10;কার পার্কিং&#10;ফ্রি ওয়াই-ফাই&#10;শিশুদের খেলার কর্নার"
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                    ></textarea>
                                </div>

                                <div className="md:col-span-2">
                                    <label className="block text-sm font-semibold text-gray-800 mb-1">
                                        পেমেন্ট মাধ্যমসমূহ [paymentMethods[]] (কমা দিয়ে পৃথক করুন)
                                    </label>
                                    <input
                                        type="text"
                                        name="paymentMethods"
                                        value={formData.paymentMethods}
                                        onChange={handleChange}
                                        placeholder="ক্যাশ, বিকাশ, নগদ, ডেবিট/ক্রেডিট কার্ড"
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                    />
                                </div>
                            </div>

                            {/* Boolean Switches */}
                            <div className="bg-teal-50/50 p-4 rounded-xl border border-teal-100 space-y-3">
                                <h4 className="text-sm font-bold text-[#0E7C7B]">সার্ভিস ও সুবিধাসমূহ</h4>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                    <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-800">
                                        <input
                                            type="checkbox"
                                            name="deliveryAvailable"
                                            checked={formData.deliveryAvailable}
                                            onChange={handleChange}
                                            className="w-4 h-4 text-[#0E7C7B] rounded focus:ring-[#0E7C7B]"
                                        />
                                        <span>হোম ডেলিভারি সুবিধা</span>
                                    </label>

                                    <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-800">
                                        <input
                                            type="checkbox"
                                            name="takeaway"
                                            checked={formData.takeaway}
                                            onChange={handleChange}
                                            className="w-4 h-4 text-[#0E7C7B] rounded focus:ring-[#0E7C7B]"
                                        />
                                        <span>টেক-অ্যাওয়ে (Takeaway)</span>
                                    </label>

                                    <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-800">
                                        <input
                                            type="checkbox"
                                            name="reservationAvailable"
                                            checked={formData.reservationAvailable}
                                            onChange={handleChange}
                                            className="w-4 h-4 text-[#0E7C7B] rounded focus:ring-[#0E7C7B]"
                                        />
                                        <span>টেবিল রেজালভেশন</span>
                                    </label>

                                    <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-800">
                                        <input
                                            type="checkbox"
                                            name="isFeatured"
                                            checked={formData.isFeatured}
                                            onChange={handleChange}
                                            className="w-4 h-4 text-[#0E7C7B] rounded focus:ring-[#0E7C7B]"
                                        />
                                        <span>ফিচার্ড রেস্টুরেন্ট</span>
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
                                    <span>{initialData ? 'আপডেট করুন' : 'রেস্টুরেন্ট প্রকাশ করুন'}</span>
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default RestaurantFormModal;
