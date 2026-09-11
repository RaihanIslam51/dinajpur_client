'use client';
/**
 * ShoppingStore / Product Form Modal Component
 * 4-Tab Form supporting all 20 fields with strict 3-Color Palette (#FFFFFF, #111111, #0E7C7B)
 */
import React, { useState, useEffect } from 'react';
import { FiX, FiShoppingBag, FiMapPin, FiPhone, FiGlobe, FiClock, FiImage, FiGrid, FiList, FiCheckCircle, FiStar, FiAlertCircle } from 'react-icons/fi';
import Swal from 'sweetalert2';

export const ProductFormModal = ({ isOpen, onClose, onSubmit, initialData = null, isSubmitting = false }) => {
    const [activeTab, setActiveTab] = useState(1);
    const [formData, setFormData] = useState({
        name: '',
        category: 'পোশাক ও ফ্যাশন',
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
        closingTime: '09:30 PM',
        products: '',
        services: '',
        paymentMethods: ['ক্যাশ', 'বিকাশ', 'নগদ'],
        location: '',
        isFeatured: false,
        isVerified: true,
        status: 'active'
    });

    const categoryOptions = [
        'পোশাক ও ফ্যাশন',
        'সুপারশপ & গ্রোসারি',
        'কম্পিউটার ও ইলেকট্রনিক্স',
        'জুয়েলারি ও অলংকার',
        'ফার্নিচার ও হোম ডেকোর',
        'কসমেটিক্স & বিউটি',
        'বই ও স্টেশনারি',
        'জুতো ও চামড়াজাত পণ্য',
        'খেলাধুলা ও জিম',
        'অন্যান্য'
    ];

    const areaOptions = [
        'দিনাজপুর সদর',
        'উপশহর',
        'গনেশতলা',
        'সুইহারী',
        'পুলহাট',
        'বালুবাড়ী',
        'বিরল',
        'বোচাগঞ্জ',
        'ফুলবাড়ী',
        'পার্বতীপুর',
        'অন্যান্য'
    ];

    const availablePaymentMethods = ['ক্যাশ', 'বিকাশ', 'নগদ', 'রকেট', 'ডেবিট/ক্রেডিট কার্ড', 'পস (POS)'];

    useEffect(() => {
        if (initialData) {
            setFormData({
                name: initialData.name || initialData.shopName || initialData.title || '',
                category: initialData.category || 'পোশাক ও ফ্যাশন',
                description: initialData.description || '',
                logo: initialData.logo || '',
                coverImage: initialData.coverImage || '',
                images: Array.isArray(initialData.images) ? initialData.images.join(', ') : (initialData.images || ''),
                address: initialData.address || '',
                area: initialData.area || 'দিনাজপুর সদর',
                phone: initialData.phone || initialData.contactPhone || '',
                email: initialData.email || '',
                website: initialData.website || '',
                openingTime: initialData.openingTime || '10:00 AM',
                closingTime: initialData.closingTime || '09:30 PM',
                products: Array.isArray(initialData.products) ? initialData.products.join(', ') : (initialData.products || ''),
                services: Array.isArray(initialData.services) ? initialData.services.join(', ') : (initialData.services || ''),
                paymentMethods: Array.isArray(initialData.paymentMethods) ? initialData.paymentMethods : ['ক্যাশ', 'বিকাশ', 'নগদ'],
                location: initialData.location || '',
                isFeatured: Boolean(initialData.isFeatured || initialData.featured),
                isVerified: initialData.isVerified !== undefined ? Boolean(initialData.isVerified) : true,
                status: initialData.status || 'active'
            });
        } else {
            setFormData({
                name: '',
                category: 'পোশাক ও ফ্যাশন',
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
                closingTime: '09:30 PM',
                products: '',
                services: '',
                paymentMethods: ['ক্যাশ', 'বিকাশ', 'নগদ'],
                location: '',
                isFeatured: false,
                isVerified: true,
                status: 'active'
            });
        }
        setActiveTab(1);
    }, [initialData, isOpen]);

    if (!isOpen) return null;

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handlePaymentMethodToggle = (method) => {
        setFormData(prev => {
            const current = [...prev.paymentMethods];
            if (current.includes(method)) {
                return { ...prev, paymentMethods: current.filter(m => m !== method) };
            } else {
                return { ...prev, paymentMethods: [...current, method] };
            }
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.name.trim()) {
            Swal.fire({
                icon: 'warning',
                title: 'নাম আবশ্যক',
                text: 'দয়া করে প্রতিষ্ঠানের নাম লিখুন।',
                confirmButtonColor: '#0E7C7B'
            });
            setActiveTab(1);
            return;
        }
        if (!formData.phone.trim()) {
            Swal.fire({
                icon: 'warning',
                title: 'ফোন নম্বর আবশ্যক',
                text: 'দয়া করে যোগাযোগের ফোন নম্বর লিখুন।',
                confirmButtonColor: '#0E7C7B'
            });
            setActiveTab(1);
            return;
        }

        const payload = {
            ...formData,
            productName: formData.name,
            productType: 'নতুন পণ্য',
            images: typeof formData.images === 'string' ? formData.images.split(',').map(s => s.trim()).filter(Boolean) : formData.images,
            products: typeof formData.products === 'string' ? formData.products.split(',').map(s => s.trim()).filter(Boolean) : formData.products,
            services: typeof formData.services === 'string' ? formData.services.split(',').map(s => s.trim()).filter(Boolean) : formData.services
        };

        onSubmit(payload);
    };


    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
            <div className="bg-white border border-gray-200 rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl my-8 relative flex flex-col max-h-[90vh]">
                
                {/* Modal Header */}
                <div className="px-6 py-4 bg-white border-b border-gray-200 flex items-center justify-between shrink-0">
                    <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-[#0E7C7B]/10 text-[#0E7C7B] flex items-center justify-center text-lg font-bold">
                            <FiShoppingBag />
                        </div>
                        <div>
                            <h2 className="text-lg font-extrabold text-[#111111]">
                                {initialData ? 'কেনাকাটা শপ তথ্য সম্পাদনা' : 'নতুন কেনাকাটা শপ যুক্ত করুন'}
                            </h2>
                            <p className="text-xs text-gray-500">দিনাজপুর স্মার্ট সিটি কেনাকাটা ডিরেক্টরি</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition-colors"
                    >
                        <FiX />
                    </button>
                </div>

                {/* Modal Tab Navigation */}
                <div className="flex border-b border-gray-200 bg-gray-50 text-xs font-semibold shrink-0">
                    <button
                        type="button"
                        onClick={() => setActiveTab(1)}
                        className={`flex-1 py-3 px-3 text-center border-b-2 transition-colors flex items-center justify-center gap-1.5 ${activeTab === 1 ? 'border-[#0E7C7B] text-[#0E7C7B] bg-white font-bold' : 'border-transparent text-gray-600 hover:text-[#111111]'}`}
                    >
                        ১. মৌলিক তথ্য
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab(2)}
                        className={`flex-1 py-3 px-3 text-center border-b-2 transition-colors flex items-center justify-center gap-1.5 ${activeTab === 2 ? 'border-[#0E7C7B] text-[#0E7C7B] bg-white font-bold' : 'border-transparent text-gray-600 hover:text-[#111111]'}`}
                    >
                        ২. ছবি ও সময়সূচী
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab(3)}
                        className={`flex-1 py-3 px-3 text-center border-b-2 transition-colors flex items-center justify-center gap-1.5 ${activeTab === 3 ? 'border-[#0E7C7B] text-[#0E7C7B] bg-white font-bold' : 'border-transparent text-gray-600 hover:text-[#111111]'}`}
                    >
                        ৩. পণ্য ও সেবাসমূহ
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab(4)}
                        className={`flex-1 py-3 px-3 text-center border-b-2 transition-colors flex items-center justify-center gap-1.5 ${activeTab === 4 ? 'border-[#0E7C7B] text-[#0E7C7B] bg-white font-bold' : 'border-transparent text-gray-600 hover:text-[#111111]'}`}
                    >
                        ৪. অবস্থান ও স্ট্যাটাস
                    </button>
                </div>

                {/* Form Body */}
                <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-4 text-xs text-[#111111]">
                    
                    {/* TAB 1: Basic Info */}
                    {activeTab === 1 && (
                        <div className="space-y-4">
                            <div>
                                <label className="block font-bold mb-1.5 text-[#111111]">
                                    প্রতিষ্ঠানের নাম <span className="text-[#0E7C7B]">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="e.g. দিনাজপুর ড্রেস পার্ক & ফ্যাশন"
                                    required
                                    className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl focus:outline-none focus:border-[#0E7C7B] focus:ring-1 focus:ring-[#0E7C7B] text-xs"
                                />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block font-bold mb-1.5 text-[#111111]">ক্যাটাগরি</label>
                                    <select
                                        name="category"
                                        value={formData.category}
                                        onChange={handleChange}
                                        className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl focus:outline-none focus:border-[#0E7C7B] text-xs"
                                    >
                                        {categoryOptions.map((cat, idx) => (
                                            <option key={idx} value={cat}>{cat}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block font-bold mb-1.5 text-[#111111]">
                                        ফোন নম্বর <span className="text-[#0E7C7B]">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="e.g. 01712-889900"
                                        required
                                        className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl focus:outline-none focus:border-[#0E7C7B] text-xs"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block font-bold mb-1.5 text-[#111111]">ইমেইল ঠিকানা</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="e.g. info@dresspark.com"
                                        className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl focus:outline-none focus:border-[#0E7C7B] text-xs"
                                    />
                                </div>

                                <div>
                                    <label className="block font-bold mb-1.5 text-[#111111]">ওয়েবসাইট / ফেসবুক পেজ</label>
                                    <input
                                        type="text"
                                        name="website"
                                        value={formData.website}
                                        onChange={handleChange}
                                        placeholder="https://facebook.com/dresspark"
                                        className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl focus:outline-none focus:border-[#0E7C7B] text-xs"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block font-bold mb-1.5 text-[#111111]">বিস্তারিত বিবরণ</label>
                                <textarea
                                    name="description"
                                    rows="4"
                                    value={formData.description}
                                    onChange={handleChange}
                                    placeholder="প্রতিষ্ঠানের পরিচিতি, পণ্যের ধরন এবং বিশেষত্ব সংক্ষেপে লিখুন..."
                                    className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl focus:outline-none focus:border-[#0E7C7B] text-xs"
                                />
                            </div>
                        </div>
                    )}

                    {/* TAB 2: Images & Hours */}
                    {activeTab === 2 && (
                        <div className="space-y-4">
                            <div>
                                <label className="block font-bold mb-1.5 text-[#111111]">লোগো URL (Logo Image)</label>
                                <input
                                    type="text"
                                    name="logo"
                                    value={formData.logo}
                                    onChange={handleChange}
                                    placeholder="https://example.com/logo.jpg"
                                    className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl focus:outline-none focus:border-[#0E7C7B] text-xs"
                                />
                            </div>

                            <div>
                                <label className="block font-bold mb-1.5 text-[#111111]">কভার পিকচার URL (Cover Image)</label>
                                <input
                                    type="text"
                                    name="coverImage"
                                    value={formData.coverImage}
                                    onChange={handleChange}
                                    placeholder="https://example.com/cover.jpg"
                                    className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl focus:outline-none focus:border-[#0E7C7B] text-xs"
                                />
                            </div>

                            <div>
                                <label className="block font-bold mb-1.5 text-[#111111]">অতিরিক্ত গ্যালারি ছবি (কমা দিয়ে একাধিক URL লিখুন)</label>
                                <textarea
                                    name="images"
                                    rows="2"
                                    value={formData.images}
                                    onChange={handleChange}
                                    placeholder="https://img1.jpg, https://img2.jpg"
                                    className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl focus:outline-none focus:border-[#0E7C7B] text-xs"
                                />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-gray-100 pt-3">
                                <div>
                                    <label className="block font-bold mb-1.5 text-[#111111]">খোলার সময় (Opening Time)</label>
                                    <input
                                        type="text"
                                        name="openingTime"
                                        value={formData.openingTime}
                                        onChange={handleChange}
                                        placeholder="e.g. 10:00 AM"
                                        className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl focus:outline-none focus:border-[#0E7C7B] text-xs"
                                    />
                                </div>

                                <div>
                                    <label className="block font-bold mb-1.5 text-[#111111]">বন্ধের সময় (Closing Time)</label>
                                    <input
                                        type="text"
                                        name="closingTime"
                                        value={formData.closingTime}
                                        onChange={handleChange}
                                        placeholder="e.g. 09:30 PM"
                                        className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl focus:outline-none focus:border-[#0E7C7B] text-xs"
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* TAB 3: Products & Services */}
                    {activeTab === 3 && (
                        <div className="space-y-4">
                            <div>
                                <label className="block font-bold mb-1.5 text-[#111111]">প্রধান পণ্য ক্যাটালগ (কমা দিয়ে পৃথক করুন)</label>
                                <textarea
                                    name="products"
                                    rows="3"
                                    value={formData.products}
                                    onChange={handleChange}
                                    placeholder="e.g. প্রিমিয়াম পাঞ্জাবি, বেনারসী শাড়ি, ফরমাল শার্ট, থ্রি-পিস"
                                    className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl focus:outline-none focus:border-[#0E7C7B] text-xs"
                                />
                            </div>

                            <div>
                                <label className="block font-bold mb-1.5 text-[#111111]">প্রদত্ত সেবাসমূহ (কমা দিয়ে পৃথক করুন)</label>
                                <textarea
                                    name="services"
                                    rows="3"
                                    value={formData.services}
                                    onChange={handleChange}
                                    placeholder="e.g. ট্রায়াল রুম সুবিধা, হোম ডেলিভারি, সাইজ এক্সচেঞ্জ, ফিটিং"
                                    className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl focus:outline-none focus:border-[#0E7C7B] text-xs"
                                />
                            </div>

                            <div>
                                <label className="block font-bold mb-2 text-[#111111]">গ্রহণযোগ্য পেমেন্ট পদ্ধতি</label>
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 bg-gray-50 p-3 rounded-xl border border-gray-200">
                                    {availablePaymentMethods.map((method, idx) => (
                                        <label key={idx} className="flex items-center gap-2 cursor-pointer text-xs select-none">
                                            <input
                                                type="checkbox"
                                                checked={formData.paymentMethods.includes(method)}
                                                onChange={() => handlePaymentMethodToggle(method)}
                                                className="w-4 h-4 accent-[#0E7C7B] rounded"
                                            />
                                            <span className="text-gray-800">{method}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* TAB 4: Location & Status */}
                    {activeTab === 4 && (
                        <div className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block font-bold mb-1.5 text-[#111111]">এলাকা / উপজেলা</label>
                                    <select
                                        name="area"
                                        value={formData.area}
                                        onChange={handleChange}
                                        className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl focus:outline-none focus:border-[#0E7C7B] text-xs"
                                    >
                                        {areaOptions.map((ar, idx) => (
                                            <option key={idx} value={ar}>{ar}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block font-bold mb-1.5 text-[#111111]">স্ট্যাটাস</label>
                                    <select
                                        name="status"
                                        value={formData.status}
                                        onChange={handleChange}
                                        className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl focus:outline-none focus:border-[#0E7C7B] text-xs"
                                    >
                                        <option value="active">Active (সচল)</option>
                                        <option value="inactive">Inactive (অসচল)</option>
                                        <option value="pending">Pending (অপেক্ষমান)</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block font-bold mb-1.5 text-[#111111]">পূর্ণাঙ্গ ঠিকানা (Street Address)</label>
                                <input
                                    type="text"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    placeholder="e.g. মালদহ পট্টি মার্কেট রোড, দিনাজপুর সদর"
                                    className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl focus:outline-none focus:border-[#0E7C7B] text-xs"
                                />
                            </div>

                            <div>
                                <label className="block font-bold mb-1.5 text-[#111111]">গুগল ম্যাপ লিংক (Google Maps Location URL)</label>
                                <input
                                    type="text"
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    placeholder="https://maps.google.com/?q=25.6265,88.6360"
                                    className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl focus:outline-none focus:border-[#0E7C7B] text-xs"
                                />
                            </div>

                            <div className="space-y-3 pt-3 border-t border-gray-100">
                                <label className="flex items-center gap-3 cursor-pointer p-3 bg-gray-50 rounded-xl border border-gray-200">
                                    <input
                                        type="checkbox"
                                        name="isFeatured"
                                        checked={formData.isFeatured}
                                        onChange={handleChange}
                                        className="w-4 h-4 accent-[#0E7C7B] rounded"
                                    />
                                    <div>
                                        <span className="font-bold text-[#111111] block">স্পেশাল/প্রিমিয়াম ডিরেক্টরি (Featured)</span>
                                        <span className="text-gray-500 text-[11px]">হোমপেজ ও শীর্ষে প্রাধান্য দিয়ে প্রদর্শন করুন</span>
                                    </div>
                                </label>

                                <label className="flex items-center gap-3 cursor-pointer p-3 bg-gray-50 rounded-xl border border-gray-200">
                                    <input
                                        type="checkbox"
                                        name="isVerified"
                                        checked={formData.isVerified}
                                        onChange={handleChange}
                                        className="w-4 h-4 accent-[#0E7C7B] rounded"
                                    />
                                    <div>
                                        <span className="font-bold text-[#111111] block">স্মার্ট সিটি ভেরিফাইড প্রতিষ্ঠান (Verified)</span>
                                        <span className="text-gray-500 text-[11px]">ভেরিফাইড ব্যাজ প্রদর্শন করা হবে</span>
                                    </div>
                                </label>
                            </div>
                        </div>
                    )}

                    {/* Footer Submit Buttons */}
                    <div className="pt-4 border-t border-gray-200 flex items-center justify-between gap-3">
                        {activeTab > 1 ? (
                            <button
                                type="button"
                                onClick={() => setActiveTab(prev => prev - 1)}
                                className="px-4 py-2.5 bg-white text-[#111111] border border-gray-300 hover:bg-gray-100 rounded-xl text-xs font-semibold transition-colors"
                            >
                                পূর্ববর্তী ধাপ
                            </button>
                        ) : <div />}

                        <div className="flex items-center gap-3">
                            <button
                                type="button"
                                onClick={onClose}
                                className="px-4 py-2.5 bg-white text-[#111111] border border-gray-300 hover:bg-gray-100 rounded-xl text-xs font-semibold transition-colors"
                            >
                                বাতিল
                            </button>

                            {activeTab < 4 ? (
                                <button
                                    type="button"
                                    onClick={() => setActiveTab(prev => prev + 1)}
                                    className="px-5 py-2.5 bg-[#0E7C7B] text-white hover:bg-[#0E7C7B]/90 rounded-xl text-xs font-bold transition-all"
                                >
                                    পরবর্তী ধাপ
                                </button>
                            ) : (
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="px-6 py-2.5 bg-[#0E7C7B] text-white hover:bg-[#0E7C7B]/90 rounded-xl text-xs font-bold transition-all shadow flex items-center gap-1.5 disabled:opacity-50"
                                >
                                    {isSubmitting ? 'সংরক্ষণ হচ্ছে...' : (initialData ? 'হালনাগাদ করুন' : 'যোগ করুন')}
                                </button>
                            )}
                        </div>
                    </div>
                </form>

            </div>
        </div>
    );
};

export default ProductFormModal;
