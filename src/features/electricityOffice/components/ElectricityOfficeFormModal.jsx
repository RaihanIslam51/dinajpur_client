'use client';

import React, { useState, useEffect } from 'react';
import { FiX, FiSave, FiPlus, FiTrash2, FiGlobe, FiPhone, FiMail, FiMapPin, FiZap, FiCheckCircle } from 'react-icons/fi';

export const ElectricityOfficeFormModal = ({ isOpen, onClose, onSubmit, initialData = null, isSubmitting = false }) => {
    const [activeTab, setActiveTab] = useState('basic');
    const [formData, setFormData] = useState({
        name: '',
        officeType: 'নেসকো (NESCO)',
        description: '',
        address: '',
        area: 'দিনাজপুর সদর',
        phone: '',
        emergencyNumber: '16999',
        email: '',
        website: 'https://nesco.gov.bd',
        serviceAreas: ['দিনাজপুর পৌরসভা', 'সুইহারী', 'উপশহর'],
        officeHours: 'সকাল ৯:০০ - বিকেল ৫:০০',
        complaintNumber: '16999',
        services: ['নতুন মিটার সংযোগ', 'প্রিপেইড কার্ড রিচার্জ', 'বিদ্যুৎ বিল প্রদান', 'মিটার সমাধান', 'জরুরি লাইন মেরামত'],
        location: { latitude: 25.6217, longitude: 88.6354 },
        status: 'active'
    });

    const [newArea, setNewArea] = useState('');
    const [newService, setNewService] = useState('');

    const availableOfficeTypes = [
        'নেসকো (NESCO)',
        'পল্লি বিদ্যুৎ (Palli Bidyut)',
        'পাওয়ার গ্রিড (PGCB)',
        'জোনাল ও উপকেন্দ্র অফিস'
    ];

    const commonServices = [
        'নতুন মিটার সংযোগ',
        'স্মার্ট ও প্রিপেইড মিটার রিচার্জ',
        'বিদ্যুৎ বিল জমা ও সংশোধন',
        'মিটার মেরামতি ও ল্যাব টেস্ট',
        'জরুরি লাইন ও ফিউজ মেরামত',
        'ট্রান্সফরমার সংযোগ ও প্রতিস্থাপন',
        'সোলার প্যানেল নেট-মিটারিং'
    ];

    useEffect(() => {
        if (initialData) {
            setFormData({
                name: initialData.name || initialData.title || '',
                officeType: initialData.officeType || 'নেসকো (NESCO)',
                description: initialData.description || '',
                address: initialData.address || '',
                area: initialData.area || 'দিনাজপুর সদর',
                phone: initialData.phone || initialData.contactNumber || '',
                emergencyNumber: initialData.emergencyNumber || initialData.emergencyPhone || '16999',
                email: initialData.email || '',
                website: initialData.website || 'https://nesco.gov.bd',
                serviceAreas: Array.isArray(initialData.serviceAreas) && initialData.serviceAreas.length > 0
                    ? initialData.serviceAreas
                    : ['দিনাজপুর সদর'],
                officeHours: initialData.officeHours || 'সকাল ৯:০০ - বিকেল ৫:০০',
                complaintNumber: initialData.complaintNumber || initialData.hotline || '16999',
                services: Array.isArray(initialData.services) && initialData.services.length > 0
                    ? initialData.services
                    : ['নতুন মিটার সংযোগ', 'বিদ্যুৎ বিল প্রদান'],
                location: {
                    latitude: Number(initialData.location?.latitude) || 25.6217,
                    longitude: Number(initialData.location?.longitude) || 88.6354
                },
                status: initialData.status || 'active'
            });
        }
    }, [initialData, isOpen]);

    if (!isOpen) return null;

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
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

    const handleServiceToggle = (service) => {
        setFormData(prev => ({
            ...prev,
            services: prev.services.includes(service)
                ? prev.services.filter(s => s !== service)
                : [...prev.services, service]
        }));
    };

    const handleAddCustomService = () => {
        if (newService.trim() && !formData.services.includes(newService.trim())) {
            setFormData(prev => ({
                ...prev,
                services: [...prev.services, newService.trim()]
            }));
            setNewService('');
        }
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
                        <FiZap className="text-2xl text-amber-300" />
                        <h2 className="text-xl font-bold">
                            {initialData ? 'বিদ্যুৎ অফিস তথ্য আপডেট করুন' : 'নতুন বিদ্যুৎ অফিস যুক্ত করুন'}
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
                        { id: 'contact', label: 'যোগাযোগ ও জরুরি হটলাইন' },
                        { id: 'services', label: 'সেবাসমূহ ও এলাকা' },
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
                                        অফিসের নাম <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        required
                                        placeholder="যেমন: নেসকো বিক্রয় ও বিতরণ বিভাগ-১"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        অফিসের ধরন
                                    </label>
                                    <select
                                        name="officeType"
                                        value={formData.officeType}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm bg-white"
                                    >
                                        {availableOfficeTypes.map(type => (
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
                                        placeholder="সুইহারী বিদ্যুৎ ভবন, দিনাজপুর সদর"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        এলাকা / জোন (Area)
                                    </label>
                                    <input
                                        type="text"
                                        name="area"
                                        value={formData.area}
                                        onChange={handleInputChange}
                                        placeholder="সুইহারী"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1">
                                    অফিস বিবরণ
                                </label>
                                <textarea
                                    name="description"
                                    rows={3}
                                    value={formData.description}
                                    onChange={handleInputChange}
                                    placeholder="অফিস সংক্রান্ত সংক্ষিপ্ত বিবরণ ও কার্যাবলী..."
                                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1">
                                    অফিস সময় (Office Hours)
                                </label>
                                <input
                                    type="text"
                                    name="officeHours"
                                    value={formData.officeHours}
                                    onChange={handleInputChange}
                                    placeholder="সকাল ৯:০০ - বিকেল ৫:০০"
                                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                />
                            </div>
                        </div>
                    )}

                    {/* TAB 2: CONTACT & HOTLINES */}
                    {activeTab === 'contact' && (
                        <div className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        দাপ্তরিক ফোন নম্বর (Phone) <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        required
                                        placeholder="02589923456"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        জরুরি বিদ্যুৎ আউটজ নম্বর (Emergency Power Outage)
                                    </label>
                                    <input
                                        type="text"
                                        name="emergencyNumber"
                                        value={formData.emergencyNumber}
                                        onChange={handleInputChange}
                                        placeholder="01755600201"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        ২৪ ঘন্টা অভিযোগ কেন্দ্র নম্বর (Complaint Hotline)
                                    </label>
                                    <input
                                        type="text"
                                        name="complaintNumber"
                                        value={formData.complaintNumber}
                                        onChange={handleInputChange}
                                        placeholder="16999"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        ইমেইল (Email)
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        placeholder="snd1.dinajpur@nesco.gov.bd"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1">
                                    অফিসিয়াল ওয়েবসাইট URL (Website)
                                </label>
                                <input
                                    type="url"
                                    name="website"
                                    value={formData.website}
                                    onChange={handleInputChange}
                                    placeholder="https://nesco.gov.bd"
                                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                />
                            </div>
                        </div>
                    )}

                    {/* TAB 3: SERVICES & COVERAGE */}
                    {activeTab === 'services' && (
                        <div className="space-y-5">
                            {/* Service Options Checklist */}
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    প্রদত্ত সেবাসমূহ (Offered Services)
                                </label>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-3">
                                    {commonServices.map((service) => {
                                        const isSelected = formData.services.includes(service);
                                        return (
                                            <button
                                                type="button"
                                                key={service}
                                                onClick={() => handleServiceToggle(service)}
                                                className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-all text-left flex items-center justify-between ${
                                                    isSelected
                                                        ? 'bg-amber-50 border-amber-400 text-amber-900'
                                                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                                                }`}
                                            >
                                                <span>{service}</span>
                                                {isSelected && <FiCheckCircle className="text-amber-600" />}
                                            </button>
                                        );
                                    })}
                                </div>

                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        value={newService}
                                        onChange={(e) => setNewService(e.target.value)}
                                        placeholder="অন্যান্য কাস্টম সেবা লিখুন"
                                        className="flex-1 px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                    <button
                                        type="button"
                                        onClick={handleAddCustomService}
                                        className="px-4 py-2 bg-[#0E7C7B] text-white rounded-xl hover:bg-[#0b6362] transition-colors text-sm font-semibold flex items-center gap-1"
                                    >
                                        <FiPlus /> যোগ করুন
                                    </button>
                                </div>
                            </div>

                            {/* Service Areas */}
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    সেবা প্রদানকৃত এলাকা (Service Areas)
                                </label>
                                <div className="flex gap-2 mb-3">
                                    <input
                                        type="text"
                                        value={newArea}
                                        onChange={(e) => setNewArea(e.target.value)}
                                        placeholder="এলাকার নাম যোগ করুন"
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
                                        <span key={idx} className="bg-slate-100 text-slate-700 border border-slate-300 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5">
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

export default ElectricityOfficeFormModal;
