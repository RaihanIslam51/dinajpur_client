'use client';
import React, { useState, useEffect } from 'react';
import { FiX, FiCheck, FiUpload, FiStar, FiUser, FiMapPin, FiPhone, FiDollarSign, FiInfo, FiBookOpen } from 'react-icons/fi';

export const TeacherFormModal = ({ isOpen, onClose, onSubmit, initialData = null, isSubmitting = false }) => {
    const [activeTab, setActiveTab] = useState('basic');

    const [formData, setFormData] = useState({
        name: '',
        profileImage: '',
        gender: 'পুরুষ',
        subject: 'গণিত ও পদার্থবিজ্ঞান',
        institution: 'হাজী দানেশ বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয় (HSTU)',
        experience: '৩ বছর+',
        specialization: '',

        qualification: '',
        teachingLevel: '৯ম-১০ম শ্রেণি (SSC), একাদশ-দ্বাদশ শ্রেণি (HSC)',
        monthlyFee: '৳৩৫০০ - ৳৫০০০',
        perClassFee: '৳৪০০',
        rating: 4.8,
        totalReviews: 25,

        phone: '',
        email: '',
        address: '',
        area: 'দিনাজপুর সদর',
        availableDays: 'সপ্তাহে ৩ দিন, সপ্তাহে ৪ দিন',
        availableTime: 'বিকাল ৪:০০ PM - রাত ৮:০০ PM',

        onlineTeaching: true,
        homeTutoring: true,
        isVerified: true,
        status: 'active'
    });

    useEffect(() => {
        if (initialData) {
            setFormData({
                name: initialData.name || initialData.title || '',
                profileImage: initialData.profileImage || initialData.image || '',
                gender: initialData.gender || 'পুরুষ',
                subject: initialData.subject || initialData.category || 'গণিত ও পদার্থবিজ্ঞান',
                institution: initialData.institution || '',
                experience: initialData.experience || '১ বছর+',
                specialization: initialData.specialization || '',

                qualification: Array.isArray(initialData.qualification) ? initialData.qualification.join('\n') : '',
                teachingLevel: Array.isArray(initialData.teachingLevel) ? initialData.teachingLevel.join(', ') : '',
                monthlyFee: initialData.monthlyFee || '৳৩৫০০ - ৳৫০০০',
                perClassFee: initialData.perClassFee || '৳৪০০',
                rating: initialData.rating !== undefined ? initialData.rating : 4.8,
                totalReviews: initialData.totalReviews !== undefined ? initialData.totalReviews : 25,

                phone: initialData.phone || initialData.contactPhone || '',
                email: initialData.email || '',
                address: initialData.address || '',
                area: initialData.area || 'দিনাজপুর সদর',
                availableDays: Array.isArray(initialData.availableDays) ? initialData.availableDays.join(', ') : 'সপ্তাহে ৩ দিন',
                availableTime: initialData.availableTime || 'বিকাল ৪:০০ PM - রাত ৮:০০ PM',

                onlineTeaching: initialData.onlineTeaching !== undefined ? Boolean(initialData.onlineTeaching) : true,
                homeTutoring: initialData.homeTutoring !== undefined ? Boolean(initialData.homeTutoring) : true,
                isVerified: initialData.isVerified !== undefined ? Boolean(initialData.isVerified) : true,
                status: initialData.status || 'active'
            });
        } else {
            setFormData({
                name: '',
                profileImage: '',
                gender: 'পুরুষ',
                subject: 'গণিত ও পদার্থবিজ্ঞান',
                institution: 'হাজী দানেশ বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয় (HSTU)',
                experience: '৩ বছর+',
                specialization: '',
                qualification: '',
                teachingLevel: '৯ম-১০ম শ্রেণি (SSC), একাদশ-দ্বাদশ শ্রেণি (HSC)',
                monthlyFee: '৳৩৫০০ - ৳৫০০০',
                perClassFee: '৳৪০০',
                rating: 4.8,
                totalReviews: 25,
                phone: '',
                email: '',
                address: '',
                area: 'দিনাজপুর সদর',
                availableDays: 'সপ্তাহে ৩ দিন, সপ্তাহে ৪ দিন',
                availableTime: 'বিকাল ৪:০০ PM - রাত ৮:০০ PM',
                onlineTeaching: true,
                homeTutoring: true,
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

        const parsedQual = typeof formData.qualification === 'string'
            ? formData.qualification.split('\n').map(s => s.trim()).filter(Boolean)
            : formData.qualification;

        const parsedTeachLvl = typeof formData.teachingLevel === 'string'
            ? formData.teachingLevel.split(',').map(s => s.trim()).filter(Boolean)
            : formData.teachingLevel;

        const parsedDays = typeof formData.availableDays === 'string'
            ? formData.availableDays.split(',').map(s => s.trim()).filter(Boolean)
            : formData.availableDays;

        onSubmit({
            ...formData,
            qualification: parsedQual,
            teachingLevel: parsedTeachLvl,
            availableDays: parsedDays,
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
                            <FiBookOpen className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold">
                                {initialData ? 'শিক্ষক / টিউটর তথ্য সম্পাদনা' : 'নতুন শিক্ষক নিবন্ধিত করুন'}
                            </h2>
                            <p className="text-xs text-teal-100">শিক্ষক প্রফেশনের ২৩টি ফিল্ডের তথ্য সঠিকভাবে পূরণ করুন</p>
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
                        <FiUser className="w-4 h-4" />
                        শিক্ষক পরিচয়
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('qual')}
                        className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors flex items-center gap-2 border-b-2 ${
                            activeTab === 'qual'
                                ? 'bg-white border-[#0E7C7B] text-[#0E7C7B] font-bold'
                                : 'border-transparent text-gray-500 hover:text-gray-700'
                        }`}
                    >
                        <FiBookOpen className="w-4 h-4" />
                        ডিগ্রি ও ফি
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('schedule')}
                        className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors flex items-center gap-2 border-b-2 ${
                            activeTab === 'schedule'
                                ? 'bg-white border-[#0E7C7B] text-[#0E7C7B] font-bold'
                                : 'border-transparent text-gray-500 hover:text-gray-700'
                        }`}
                    >
                        <FiMapPin className="w-4 h-4" />
                        স্থান ও সময়সূচী
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('service')}
                        className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors flex items-center gap-2 border-b-2 ${
                            activeTab === 'service'
                                ? 'bg-white border-[#0E7C7B] text-[#0E7C7B] font-bold'
                                : 'border-transparent text-gray-500 hover:text-gray-700'
                        }`}
                    >
                        <FiStar className="w-4 h-4" />
                        সার্ভিস ও স্ট্যাটাস
                    </button>
                </div>

                {/* Form Body */}
                <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
                    {activeTab === 'basic' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    শিক্ষকের নাম *
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    placeholder="e.g. তানভীর আহমেদ"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    প্রোফাইল ছবি URL (profileImage)
                                </label>
                                <input
                                    type="text"
                                    name="profileImage"
                                    value={formData.profileImage}
                                    onChange={handleChange}
                                    placeholder="https://..."
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    লিঙ্গ (gender)
                                </label>
                                <select
                                    name="gender"
                                    value={formData.gender}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                >
                                    <option value="পুরুষ">পুরুষ (Male)</option>
                                    <option value="নারী">নারী (Female)</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    পঠিত বিষয় / মূল বিষয় (subject) *
                                </label>
                                <input
                                    type="text"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    required
                                    placeholder="e.g. গণিত ও পদার্থবিজ্ঞান"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    বর্তমান প্রতিষ্ঠান / বিশ্ববিদ্যালয় (institution)
                                </label>
                                <input
                                    type="text"
                                    name="institution"
                                    value={formData.institution}
                                    onChange={handleChange}
                                    placeholder="e.g. হাজী দানেশ বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয় (HSTU)"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    অভিজ্ঞতা (experience)
                                </label>
                                <input
                                    type="text"
                                    name="experience"
                                    value={formData.experience}
                                    onChange={handleChange}
                                    placeholder="e.g. ৪ বছর+"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    বিশেষত্ব (specialization)
                                </label>
                                <textarea
                                    name="specialization"
                                    rows="3"
                                    value={formData.specialization}
                                    onChange={handleChange}
                                    placeholder="e.g. এসএসসি ও এইচএসসি ফিজিক্স ও হায়ার ম্যাথ সলভ ক্লাস..."
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                ></textarea>
                            </div>
                        </div>
                    )}

                    {activeTab === 'qual' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    শিক্ষাগত যোগ্যতা [qualification[]] (প্রতি লাইনে একটি)
                                </label>
                                <textarea
                                    name="qualification"
                                    rows="4"
                                    value={formData.qualification}
                                    onChange={handleChange}
                                    placeholder="বিএসসি (সিএসই), এইচএসটিইউ&#10;এইচএসসি - জিপিএ ৫.০০"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                ></textarea>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    পড়ানোর স্তরসমূহ [teachingLevel[]] (কমা দিয়ে পৃথক করুন)
                                </label>
                                <textarea
                                    name="teachingLevel"
                                    rows="4"
                                    value={formData.teachingLevel}
                                    onChange={handleChange}
                                    placeholder="৬ষ্ঠ-৮ম শ্রেণি, ৯১০ম শ্রেণি (SSC), একাদশ-দ্বাদশ (HSC), বিশ্ববিদ্যালয় ভর্তি"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                ></textarea>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    মাসিক বেতন (monthlyFee)
                                </label>
                                <input
                                    type="text"
                                    name="monthlyFee"
                                    value={formData.monthlyFee}
                                    onChange={handleChange}
                                    placeholder="e.g. ৳৩৫০০ - ৳৫০০০ / মাস"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    ক্লাস প্রতি ফি (perClassFee)
                                </label>
                                <input
                                    type="text"
                                    name="perClassFee"
                                    value={formData.perClassFee}
                                    onChange={handleChange}
                                    placeholder="e.g. ৳৪০০ / ক্লাস"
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
                                    মোট অভিভাবক মতামত (totalReviews)
                                </label>
                                <input
                                    type="number"
                                    name="totalReviews"
                                    value={formData.totalReviews}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>
                        </div>
                    )}

                    {activeTab === 'schedule' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                                    placeholder="e.g. tanvir@gmail.com"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    বর্তমান ঠিকানা (address) *
                                </label>
                                <input
                                    type="text"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    required
                                    placeholder="e.g. উপশহর ৪ নম্বর ব্লক, দিনাজপুর সদর"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    টিউশনের এলাকা (area)
                                </label>
                                <input
                                    type="text"
                                    name="area"
                                    value={formData.area}
                                    onChange={handleChange}
                                    placeholder="e.g. সুইহারী, উপশহর, কেবিএম মোড়"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    সপ্তাহে পড়ানোর দিনসমূহ [availableDays[]]
                                </label>
                                <input
                                    type="text"
                                    name="availableDays"
                                    value={formData.availableDays}
                                    onChange={handleChange}
                                    placeholder="সপ্তাহে ৩ দিন, সপ্তাহে ৪ দিন"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    পড়ানোর সময়সূচী (availableTime)
                                </label>
                                <input
                                    type="text"
                                    name="availableTime"
                                    value={formData.availableTime}
                                    onChange={handleChange}
                                    placeholder="e.g. বিকাল ৪:০০ PM - রাত ৯:০০ PM"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>
                        </div>
                    )}

                    {activeTab === 'service' && (
                        <div className="space-y-4">
                            <div className="bg-teal-50/50 p-4 rounded-xl border border-teal-100 space-y-3">
                                <h4 className="text-sm font-bold text-[#0E7C7B]">টিউশন সার্ভিস সুবিধাসমূহ</h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    <label className="flex items-center gap-2 cursor-pointer text-sm font-semibold text-gray-800">
                                        <input
                                            type="checkbox"
                                            name="onlineTeaching"
                                            checked={formData.onlineTeaching}
                                            onChange={handleChange}
                                            className="w-4 h-4 text-[#0E7C7B] rounded focus:ring-[#0E7C7B]"
                                        />
                                        <span>অনলাইন ক্লাসের সুবিধা (Online Teaching)</span>
                                    </label>

                                    <label className="flex items-center gap-2 cursor-pointer text-sm font-semibold text-gray-800">
                                        <input
                                            type="checkbox"
                                            name="homeTutoring"
                                            checked={formData.homeTutoring}
                                            onChange={handleChange}
                                            className="w-4 h-4 text-[#0E7C7B] rounded focus:ring-[#0E7C7B]"
                                        />
                                        <span>বাসায় গিয়ে পড়ানোর সুবিধা (Home Tutoring)</span>
                                    </label>

                                    <label className="flex items-center gap-2 cursor-pointer text-sm font-semibold text-gray-800">
                                        <input
                                            type="checkbox"
                                            name="isVerified"
                                            checked={formData.isVerified}
                                            onChange={handleChange}
                                            className="w-4 h-4 text-[#0E7C7B] rounded focus:ring-[#0E7C7B]"
                                        />
                                        <span>স্মার্ট সিটি যাচাইকৃত শিক্ষক (Verified Teacher)</span>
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
                                    <span>{initialData ? 'আপডেট করুন' : 'শিক্ষক রেজিস্টার করুন'}</span>
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default TeacherFormModal;
