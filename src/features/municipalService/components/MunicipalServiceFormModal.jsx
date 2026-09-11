'use client';
import React, { useState, useEffect } from 'react';
import { FiX, FiCheck, FiInfo, FiFileText, FiMapPin, FiClock, FiDollarSign, FiGlobe } from 'react-icons/fi';

export const MunicipalServiceFormModal = ({ isOpen, onClose, onSubmit, initialData = null, isSubmitting = false }) => {
    const [activeTab, setActiveTab] = useState('basic');

    const [formData, setFormData] = useState({
        name: '',
        serviceType: 'লাইসেন্স ও সনদ',
        officeName: 'দিনাজপুর পৌরসভা কার্যালয়',
        description: '',

        serviceFee: 'বিনামূল্যে',
        processingTime: '৩ - ৫ কর্মদিবস',
        applicationMethod: 'অনলাইন পোর্টাল অথবা পৌরসভার ওয়ান-স্টপ সার্ভিস কাউন্টার',
        requiredDocuments: '',
        onlineApplication: true,

        address: '',
        phone: '',
        hotline: '0531-63100',
        email: '',
        website: '',
        officeHours: 'রবি-বৃহস্পতিবার: সকাল ৯:০০ AM - বিকাল ৪:০০ PM',
        location: '',
        status: 'active'
    });

    useEffect(() => {
        if (initialData) {
            setFormData({
                name: initialData.name || initialData.title || '',
                serviceType: initialData.serviceType || initialData.category || 'লাইসেন্স ও সনদ',
                officeName: initialData.officeName || 'দিনাজপুর পৌরসভা কার্যালয়',
                description: initialData.description || '',

                serviceFee: initialData.serviceFee || 'বিনামূল্যে',
                processingTime: initialData.processingTime || '৩ - ৫ কর্মদিবস',
                applicationMethod: initialData.applicationMethod || '',
                requiredDocuments: Array.isArray(initialData.requiredDocuments) ? initialData.requiredDocuments.join('\n') : '',
                onlineApplication: initialData.onlineApplication !== undefined ? Boolean(initialData.onlineApplication) : true,

                address: initialData.address || '',
                phone: initialData.phone || initialData.contactPhone || '',
                hotline: initialData.hotline || '0531-63100',
                email: initialData.email || '',
                website: initialData.website || '',
                officeHours: initialData.officeHours || 'রবি-বৃহস্পতিবার: সকাল ৯:০০ AM - বিকাল ৪:০০ PM',
                location: initialData.location || '',
                status: initialData.status || 'active'
            });
        } else {
            setFormData({
                name: '',
                serviceType: 'লাইসেন্স ও সনদ',
                officeName: 'দিনাজপুর পৌরসভা কার্যালয়',
                description: '',
                serviceFee: 'বিনামূল্যে',
                processingTime: '৩ - ৫ কর্মদিবস',
                applicationMethod: 'অনলাইন পোর্টাল অথবা পৌরসভার ওয়ান-স্টপ সার্ভিস কাউন্টার',
                requiredDocuments: '',
                onlineApplication: true,
                address: '',
                phone: '',
                hotline: '0531-63100',
                email: '',
                website: '',
                officeHours: 'রবি-বৃহস্পতিবার: সকাল ৯:০০ AM - বিকাল ৪:০০ PM',
                location: '',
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

        const parsedDocs = typeof formData.requiredDocuments === 'string'
            ? formData.requiredDocuments.split('\n').map(s => s.trim()).filter(Boolean)
            : formData.requiredDocuments;

        onSubmit({
            ...formData,
            requiredDocuments: parsedDocs
        });
    };

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white border border-[#0E7C7B]/20 w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
                
                {/* Header */}
                <div className="bg-[#0E7C7B] text-white px-6 py-4 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-white/10 rounded-lg">
                            <FiFileText className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold">
                                {initialData ? 'পৌর সেবা সম্পাদনা' : 'নতুন পৌর সেবা যোগ করুন'}
                            </h2>
                            <p className="text-xs text-teal-100">পৌরসভার ১৭টি ফিল্ডের তথ্য নিখুঁতভাবে প্রদান করুন</p>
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
                        সেবার তথ্য
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('fee')}
                        className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors flex items-center gap-2 border-b-2 ${
                            activeTab === 'fee'
                                ? 'bg-white border-[#0E7C7B] text-[#0E7C7B] font-bold'
                                : 'border-transparent text-gray-500 hover:text-gray-700'
                        }`}
                    >
                        <FiDollarSign className="w-4 h-4" />
                        ফি ও আবেদন প্রক্রিয়া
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
                </div>

                {/* Form Body */}
                <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
                    {activeTab === 'basic' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="md:col-span-2">
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    সেবার নাম (name) *
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    placeholder="e.g. ই-ট্রেড লাইসেন্স ইস্যু ও নবায়ন"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    সেবার ধরণ (serviceType)
                                </label>
                                <select
                                    name="serviceType"
                                    value={formData.serviceType}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                >
                                    <option value="লাইসেন্স ও সনদ">লাইসেন্স ও সনদ (Licenses & Certificates)</option>
                                    <option value="কর ও রাজস্ব">কর ও রাজস্ব (Taxes & Revenues)</option>
                                    <option value="স্বাস্থ্য ও পরিচ্ছন্নতা">স্বাস্থ্য ও পরিচ্ছন্নতা (Health & Sanitation)</option>
                                    <option value="অবকাঠামো ও ওয়াটার">অবকাঠামো ও ওয়াটার (Infrastructure & Water)</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    শাখা / বিভাগ (officeName)
                                </label>
                                <input
                                    type="text"
                                    name="officeName"
                                    value={formData.officeName}
                                    onChange={handleChange}
                                    placeholder="e.g. দিনাজপুর পৌরসভা - কর ও রাজস্ব শাখা"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    বিবরণী ও নিয়মাবলী (description)
                                </label>
                                <textarea
                                    name="description"
                                    rows="4"
                                    value={formData.description}
                                    onChange={handleChange}
                                    placeholder="সেবার উদ্দেশ্য, নিয়মাবলী ও শর্তসমূহ..."
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                ></textarea>
                            </div>
                        </div>
                    )}

                    {activeTab === 'fee' && (
                        <div className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-800 mb-1">
                                        নির্ধারিত সেবা ফি (serviceFee)
                                    </label>
                                    <input
                                        type="text"
                                        name="serviceFee"
                                        value={formData.serviceFee}
                                        onChange={handleChange}
                                        placeholder="e.g. ৳৫০০ + ১৫% ভ্যাট"
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-800 mb-1">
                                        প্রসেসিং সময় (processingTime)
                                    </label>
                                    <input
                                        type="text"
                                        name="processingTime"
                                        value={formData.processingTime}
                                        onChange={handleChange}
                                        placeholder="e.g. ৩-৫ কর্মদিবস"
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                    />
                                </div>

                                <div className="md:col-span-2">
                                    <label className="block text-sm font-semibold text-gray-800 mb-1">
                                        আবেদন পদ্ধতি (applicationMethod)
                                    </label>
                                    <input
                                        type="text"
                                        name="applicationMethod"
                                        value={formData.applicationMethod}
                                        onChange={handleChange}
                                        placeholder="e.g. অনলাইন পোর্টালে আবেদন অথবা ওয়ান স্টপ কাউন্টারে জমার মাধ্যম"
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                    />
                                </div>

                                <div className="md:col-span-2">
                                    <label className="block text-sm font-semibold text-gray-800 mb-1">
                                        প্রয়োজনীয় কাগজপত্রসমূহ [requiredDocuments[]] (প্রতি লাইনে একটি)
                                    </label>
                                    <textarea
                                        name="requiredDocuments"
                                        rows="4"
                                        value={formData.requiredDocuments}
                                        onChange={handleChange}
                                        placeholder="জাতীয় পরিচয়পত্রের ফটোকপি&#10;২ কপি পাসপোর্ট সাইজ ছবি&#10;দোকান ভাড়ার চুক্তিপত্র"
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                    ></textarea>
                                </div>
                            </div>

                            <div className="bg-teal-50/50 p-4 rounded-xl border border-teal-100">
                                <label className="flex items-center gap-2 cursor-pointer text-sm font-semibold text-gray-800">
                                    <input
                                        type="checkbox"
                                        name="onlineApplication"
                                        checked={formData.onlineApplication}
                                        onChange={handleChange}
                                        className="w-4 h-4 text-[#0E7C7B] rounded focus:ring-[#0E7C7B]"
                                    />
                                    <span>অনলাইন আবেদনের সুবিধা আছে (Online Application Supported)</span>
                                </label>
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
                                    placeholder="e.g. পৌরসভা ভবন, পৌরসভা মোড়, দিনাজপুর সদর"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    দায়িত্বপ্রাপ্ত কর্মকর্তার ফোন (phone) *
                                </label>
                                <input
                                    type="text"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    required
                                    placeholder="e.g. 0531-63100"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    জরুরী হটলাইন নম্বর (hotline)
                                </label>
                                <input
                                    type="text"
                                    name="hotline"
                                    value={formData.hotline}
                                    onChange={handleChange}
                                    placeholder="e.g. 01711-445566 / 16100"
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
                                    placeholder="e.g. info@dinajpurpoureshava.gov.bd"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    ই-সেবা পোর্টাল URL (website)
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
                                    অফিস সময় (officeHours)
                                </label>
                                <input
                                    type="text"
                                    name="officeHours"
                                    value={formData.officeHours}
                                    onChange={handleChange}
                                    placeholder="রবি-বৃহস্পতিবার: সকাল ৯:০০ AM - বিকাল ৪:০০ PM"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    জিও লোকেশন / ম্যাপ (location)
                                </label>
                                <input
                                    type="text"
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    placeholder="e.g. পৌরসভা মোড়, দিনাজপুর"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div className="md:col-span-2">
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
                                    <span>{initialData ? 'আপডেট করুন' : 'পৌর সেবা যুক্ত করুন'}</span>
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default MunicipalServiceFormModal;
