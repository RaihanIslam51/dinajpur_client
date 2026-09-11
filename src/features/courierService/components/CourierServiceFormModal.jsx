'use client';

import React, { useState, useEffect } from 'react';
import { FiX, FiSave, FiPlus, FiTrash2, FiGlobe, FiPhone, FiMail, FiMapPin, FiTruck, FiCheckCircle } from 'react-icons/fi';

export const CourierServiceFormModal = ({ isOpen, onClose, onSubmit, initialData = null, isSubmitting = false }) => {
    const [activeTab, setActiveTab] = useState('basic');
    const [formData, setFormData] = useState({
        companyName: '',
        logo: '',
        description: '',
        address: '',
        phone: '',
        email: '',
        website: '',
        serviceAreas: ['দিনাজপুর শহর', 'সারা বাংলাদেশ'],
        deliveryTypes: ['হোম ডেলিভারি', 'ব্রাঞ্চ পিকআপ'],
        deliveryCharge: [
            { areaType: 'দিনাজপুর শহরের ভেতরে', charge: '৬০ টাকা' },
            { areaType: 'দিনাজপুর জেলার বাইরে', charge: '১৩০ টাকা' }
        ],
        estimatedDeliveryTime: '২৪ - ৪৮ ঘণ্টা',
        cashOnDelivery: true,
        trackingAvailable: true,
        trackingUrl: '',
        pickupService: true,
        officeHours: 'সকাল ৯:০০ - রাত ৮:০০',
        location: { latitude: 25.6217, longitude: 88.6354 },
        isVerified: true,
        status: 'active'
    });

    const [newArea, setNewArea] = useState('');

    const availableDeliveryTypes = [
        'হোম ডেলিভারি',
        'ব্রাঞ্চ পিকআপ',
        'এক্সপ্রেস ডেলিভারি',
        'ডকুমেন্ট পার্সেল',
        'ভারী মালামাল পরিবহন',
        'ডোরস্টেপ পিকআপ',
        'রিটার্ন পার্সেল সার্ভিস'
    ];

    useEffect(() => {
        if (initialData) {
            setFormData({
                companyName: initialData.companyName || initialData.name || '',
                logo: initialData.logo || '',
                description: initialData.description || '',
                address: initialData.address || '',
                phone: initialData.phone || initialData.contactNumber || '',
                email: initialData.email || '',
                website: initialData.website || '',
                serviceAreas: Array.isArray(initialData.serviceAreas) 
                    ? initialData.serviceAreas 
                    : (Array.isArray(initialData.deliveryAreas) ? initialData.deliveryAreas : ['দিনাজপুর শহর', 'সারা বাংলাদেশ']),
                deliveryTypes: Array.isArray(initialData.deliveryTypes) 
                    ? initialData.deliveryTypes 
                    : (initialData.serviceType ? [initialData.serviceType] : ['হোম ডেলিভারি', 'ব্রাঞ্চ পিকআপ']),
                deliveryCharge: Array.isArray(initialData.deliveryCharge) && initialData.deliveryCharge.length > 0 
                    ? initialData.deliveryCharge 
                    : [
                        { areaType: 'দিনাজপুর শহরের ভেতরে', charge: '৬০ টাকা' },
                        { areaType: 'দিনাজপুর জেলার বাইরে', charge: '১৩০ টাকা' }
                    ],
                estimatedDeliveryTime: initialData.estimatedDeliveryTime || initialData.deliveryTime || '২৪ - ৪৮ ঘণ্টা',
                cashOnDelivery: initialData.cashOnDelivery !== undefined ? Boolean(initialData.cashOnDelivery) : true,
                trackingAvailable: initialData.trackingAvailable !== undefined ? Boolean(initialData.trackingAvailable) : true,
                trackingUrl: initialData.trackingUrl || '',
                pickupService: initialData.pickupService !== undefined ? Boolean(initialData.pickupService) : true,
                officeHours: initialData.officeHours || 'সকাল ৯:০০ - রাত ৮:০০',
                location: {
                    latitude: Number(initialData.location?.latitude) || 25.6217,
                    longitude: Number(initialData.location?.longitude) || 88.6354
                },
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

    const handleDeliveryTypeToggle = (type) => {
        setFormData(prev => ({
            ...prev,
            deliveryTypes: prev.deliveryTypes.includes(type)
                ? prev.deliveryTypes.filter(t => t !== type)
                : [...prev.deliveryTypes, type]
        }));
    };

    const handleAddArea = () => {
        if (newArea.trim() && !formData.serviceAreas.includes(newArea.trim())) {
            setFormData(prev => ({
                ...prev,
                serviceAreas: [...prev.serviceAreas, newArea.trim()]
            }));
            setNewArea('');
        }
    };

    const handleRemoveArea = (areaToRemove) => {
        setFormData(prev => ({
            ...prev,
            serviceAreas: prev.serviceAreas.filter(a => a !== areaToRemove)
        }));
    };

    const handleChargeChange = (index, field, value) => {
        const updatedCharges = [...formData.deliveryCharge];
        updatedCharges[index][field] = value;
        setFormData(prev => ({ ...prev, deliveryCharge: updatedCharges }));
    };

    const handleAddChargeRow = () => {
        setFormData(prev => ({
            ...prev,
            deliveryCharge: [...prev.deliveryCharge, { areaType: '', charge: '' }]
        }));
    };

    const handleRemoveChargeRow = (index) => {
        setFormData(prev => ({
            ...prev,
            deliveryCharge: prev.deliveryCharge.filter((_, i) => i !== index)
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
                        <FiTruck className="text-2xl" />
                        <h2 className="text-xl font-bold">
                            {initialData ? 'কুরিয়ার সেবা আপডেট করুন' : 'নতুন কুরিয়ার সেবা যুক্ত করুন'}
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
                        { id: 'basic', label: 'প্রাথমিক তথ্য' },
                        { id: 'delivery', label: 'ডেলিভারি এলাকা ও চার্জ' },
                        { id: 'features', label: 'সুবিধাসমূহ ও সার্ভিস' },
                        { id: 'location', label: 'লোকেশন ও স্ট্যাটাস' }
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
                                        কোম্পানির নাম <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="companyName"
                                        value={formData.companyName}
                                        onChange={handleInputChange}
                                        required
                                        placeholder="যেমন: সুন্দরবন কুরিয়ার সার্ভিস"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        লোগো (Image URL)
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
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
                                        placeholder="01700000000"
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
                                        placeholder="info@courier.com"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        ওয়েবসাইট
                                    </label>
                                    <input
                                        type="url"
                                        name="website"
                                        value={formData.website}
                                        onChange={handleInputChange}
                                        placeholder="https://courier.com"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1">
                                    প্রধান শাখার / অফিশিয়াল ঠিকানা <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleInputChange}
                                    required
                                    placeholder="স্টেশন রোড, দিনাজপুর সদর, দিনাজপুর"
                                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1">
                                    বিবরণ
                                </label>
                                <textarea
                                    name="description"
                                    rows={3}
                                    value={formData.description}
                                    onChange={handleInputChange}
                                    placeholder="কুরিয়ার সেবা সংক্রান্ত সংক্ষিপ্ত বিবরণ..."
                                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1">
                                    অফিস সময়
                                </label>
                                <input
                                    type="text"
                                    name="officeHours"
                                    value={formData.officeHours}
                                    onChange={handleInputChange}
                                    placeholder="সকাল ৯:০০ - রাত ৮:০০"
                                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                />
                            </div>
                        </div>
                    )}

                    {/* TAB 2: DELIVERY & CHARGES */}
                    {activeTab === 'delivery' && (
                        <div className="space-y-5">
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1">
                                    আনুমানিক ডেলিভারি সময়
                                </label>
                                <input
                                    type="text"
                                    name="estimatedDeliveryTime"
                                    value={formData.estimatedDeliveryTime}
                                    onChange={handleInputChange}
                                    placeholder="২৪ - ৪৮ ঘণ্টা"
                                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                />
                            </div>

                            {/* Service Areas */}
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    সার্ভিস কভারেজ এলাকা (Service Areas)
                                </label>
                                <div className="flex gap-2 mb-3">
                                    <input
                                        type="text"
                                        value={newArea}
                                        onChange={(e) => setNewArea(e.target.value)}
                                        placeholder="নতুন এলাকা নাম লিখুন"
                                        className="flex-1 px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                    <button
                                        type="button"
                                        onClick={handleAddArea}
                                        className="px-4 py-2 bg-[#0E7C7B] text-white rounded-xl hover:bg-[#0b6362] transition-colors text-sm font-semibold flex items-center gap-1"
                                    >
                                        <FiPlus /> যোগ করুন
                                    </button>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {formData.serviceAreas.map((area, idx) => (
                                        <span key={idx} className="bg-emerald-50 text-[#0E7C7B] border border-emerald-200 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5">
                                            {area}
                                            <button
                                                type="button"
                                                onClick={() => handleRemoveArea(area)}
                                                className="hover:text-red-500"
                                            >
                                                &times;
                                            </button>
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Delivery Charge Table */}
                            <div>
                                <div className="flex items-center justify-between mb-2">
                                    <label className="block text-sm font-semibold text-slate-700">
                                        ডেলিভারি চার্জ তালিকা (Delivery Charges)
                                    </label>
                                    <button
                                        type="button"
                                        onClick={handleAddChargeRow}
                                        className="text-xs font-semibold text-[#0E7C7B] hover:underline flex items-center gap-1"
                                    >
                                        <FiPlus /> নতুন চার্জ যোগ করুন
                                    </button>
                                </div>
                                <div className="space-y-2">
                                    {formData.deliveryCharge.map((item, index) => (
                                        <div key={index} className="flex gap-2 items-center bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                                            <input
                                                type="text"
                                                placeholder="এলাকার ধরন (যেমন: শহরের ভেতরে)"
                                                value={item.areaType}
                                                onChange={(e) => handleChargeChange(index, 'areaType', e.target.value)}
                                                className="flex-1 px-3 py-1.5 border border-slate-300 rounded-lg text-sm"
                                            />
                                            <input
                                                type="text"
                                                placeholder="চার্জ (যেমন: ৬০ টাকা)"
                                                value={item.charge}
                                                onChange={(e) => handleChargeChange(index, 'charge', e.target.value)}
                                                className="w-40 px-3 py-1.5 border border-slate-300 rounded-lg text-sm"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => handleRemoveChargeRow(index)}
                                                className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                            >
                                                <FiTrash2 />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* TAB 3: FEATURES & SERVICES */}
                    {activeTab === 'features' && (
                        <div className="space-y-5">
                            {/* Delivery Types */}
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    ডেলিভারির ধরন (Delivery Types)
                                </label>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                                    {availableDeliveryTypes.map((type) => {
                                        const isSelected = formData.deliveryTypes.includes(type);
                                        return (
                                            <button
                                                type="button"
                                                key={type}
                                                onClick={() => handleDeliveryTypeToggle(type)}
                                                className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-all text-left flex items-center justify-between ${
                                                    isSelected
                                                        ? 'bg-emerald-50 border-[#0E7C7B] text-[#0E7C7B]'
                                                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                                                }`}
                                            >
                                                <span>{type}</span>
                                                {isSelected && <FiCheckCircle className="text-[#0E7C7B]" />}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Boolean Features */}
                            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                                <label className="flex items-center gap-3 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        name="cashOnDelivery"
                                        checked={formData.cashOnDelivery}
                                        onChange={handleInputChange}
                                        className="w-4 h-4 text-[#0E7C7B] rounded focus:ring-[#0E7C7B]"
                                    />
                                    <div>
                                        <span className="text-sm font-semibold text-slate-800">ক্যাশ অন ডেলিভারি (Cash On Delivery)</span>
                                        <p className="text-xs text-slate-500">গ্রাহক পণ্য হাতে পেয়ে মূল্য পরিশোধ করতে পারবেন</p>
                                    </div>
                                </label>

                                <label className="flex items-center gap-3 cursor-pointer pt-2 border-t border-slate-200">
                                    <input
                                        type="checkbox"
                                        name="trackingAvailable"
                                        checked={formData.trackingAvailable}
                                        onChange={handleInputChange}
                                        className="w-4 h-4 text-[#0E7C7B] rounded focus:ring-[#0E7C7B]"
                                    />
                                    <div>
                                        <span className="text-sm font-semibold text-slate-800">অনলাইন পার্সেল ট্র্যাকিং (Parcel Tracking)</span>
                                        <p className="text-xs text-slate-500">গ্রাহকরা অনলাইনে ট্র্যাক করতে পারবেন</p>
                                    </div>
                                </label>

                                <label className="flex items-center gap-3 cursor-pointer pt-2 border-t border-slate-200">
                                    <input
                                        type="checkbox"
                                        name="pickupService"
                                        checked={formData.pickupService}
                                        onChange={handleInputChange}
                                        className="w-4 h-4 text-[#0E7C7B] rounded focus:ring-[#0E7C7B]"
                                    />
                                    <div>
                                        <span className="text-sm font-semibold text-slate-800">ডোরস্টেপ পিকআপ সুবিধা (Pickup Service)</span>
                                        <p className="text-xs text-slate-500">বাসা বা অফিস থেকে পার্সেল সংগ্রহের সুবিধা</p>
                                    </div>
                                </label>
                            </div>

                            {formData.trackingAvailable && (
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        অনলাইন ট্র্যাকিং লিংক / URL
                                    </label>
                                    <input
                                        type="url"
                                        name="trackingUrl"
                                        value={formData.trackingUrl}
                                        onChange={handleInputChange}
                                        placeholder="https://courier.com/tracking"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                </div>
                            )}
                        </div>
                    )}

                    {/* TAB 4: LOCATION & STATUS */}
                    {activeTab === 'location' && (
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    গুগল ম্যাপ স্থানাঙ্ক (Location Coordinates)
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

                            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                                <label className="flex items-center gap-3 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        name="isVerified"
                                        checked={formData.isVerified}
                                        onChange={handleInputChange}
                                        className="w-4 h-4 text-[#0E7C7B] rounded focus:ring-[#0E7C7B]"
                                    />
                                    <span className="text-sm font-semibold text-slate-800">স্মার্ট সিটি ভেরিফাইড (Verified Badge)</span>
                                </label>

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

export default CourierServiceFormModal;
