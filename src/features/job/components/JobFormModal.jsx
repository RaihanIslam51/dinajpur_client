'use client';

import React, { useState, useEffect } from 'react';
import { 
    FiX, FiSave, FiUpload, FiBriefcase, FiDollarSign, 
    FiMapPin, FiCalendar, FiCheckCircle, FiStar, FiUser, 
    FiGlobe, FiPhone, FiMail, FiExternalLink, FiShield, FiAward, FiLayers
} from 'react-icons/fi';

const JOB_CATEGORIES = [
    'আইটি ও সফটওয়্যার',
    'ব্যাংক ও ফাইন্যান্স',
    'শিক্ষকতা',
    'এনজিও / উন্নয়ন সংস্থা',
    'মার্কেটিং ও সেলস',
    'অ্যাকাউন্টিং ও ফাইন্যান্স',
    'মেডিকেল ও হেলথকেয়ার',
    'প্রকৌশল ও আর্কিটেকচার',
    'প্রশাসন ও অফিস ম্যানেজমেন্ট',
    'অন্যান্য'
];

const JOB_TYPES = ['ফুল-টাইম', 'পার্ট-টাইম', 'চুক্তিভিত্তিক', 'ইন্টার্নশিপ', 'দূরবর্তী / রিমোট', 'পার্ট টাইম / টিউটরিং'];
const EMPLOYMENT_TYPES = ['বেসরকারি', 'সরকারি', 'এনজিও', 'ব্যাংক', 'স্বায়ত্তশাসিত', 'চুক্তিভিত্তিক'];
const SALARY_TYPES = ['মাসিক', 'বার্ষিক', 'দৈনিক', 'আলোচনা সাপেক্ষে', 'প্রজেক্ট ভিত্তিক'];
const APPLICATION_METHODS = ['অনলাইন লিংক', 'ইমেইল', 'সরাসরি জমা / ডাকযোগে', 'ফোন কল'];

export const JobFormModal = ({ isOpen, onClose, onSubmit, initialData = null, isSubmitting = false }) => {
    const [activeTab, setActiveTab] = useState('basic');
    const [formData, setFormData] = useState({
        title: '',
        companyName: '',
        companyLogo: '',
        description: '',
        jobType: 'ফুল-টাইম',
        employmentType: 'বেসরকারি',
        category: 'আইটি ও সফটওয়্যার',
        salaryMin: '',
        salaryMax: '',
        salaryType: 'মাসিক',
        location: 'দিনাজপুর সদর',
        vacancy: 1,
        educationRequirement: '',
        experienceRequirement: '',
        skills: '',
        responsibilities: '',
        benefits: '',
        applicationDeadline: '',
        applicationMethod: 'অনলাইন লিংক',
        applicationLink: '',
        contactEmail: '',
        contactPhone: '',
        postedDate: new Date().toISOString().split('T')[0],
        isFeatured: false,
        status: 'Active'
    });

    useEffect(() => {
        if (initialData) {
            setFormData({
                title: initialData.title || initialData.jobTitle || '',
                companyName: initialData.companyName || initialData.company || '',
                companyLogo: initialData.companyLogo || (Array.isArray(initialData.images) && initialData.images[0]) || '',
                description: initialData.description || '',
                jobType: initialData.jobType || 'ফুল-টাইম',
                employmentType: initialData.employmentType || 'বেসরকারি',
                category: initialData.category || 'আইটি ও সফটওয়্যার',
                salaryMin: initialData.salaryMin || '',
                salaryMax: initialData.salaryMax || '',
                salaryType: initialData.salaryType || 'মাসিক',
                location: initialData.location || initialData.address || 'দিনাজপুর সদর',
                vacancy: initialData.vacancy || 1,
                educationRequirement: initialData.educationRequirement || initialData.education || '',
                experienceRequirement: initialData.experienceRequirement || initialData.experience || '',
                skills: Array.isArray(initialData.skills) ? initialData.skills.join(', ') : (initialData.skills || ''),
                responsibilities: Array.isArray(initialData.responsibilities) ? initialData.responsibilities.join(', ') : (initialData.responsibilities || ''),
                benefits: Array.isArray(initialData.benefits) ? initialData.benefits.join(', ') : (initialData.benefits || ''),
                applicationDeadline: initialData.applicationDeadline || initialData.deadline || '',
                applicationMethod: initialData.applicationMethod || 'অনলাইন লিংক',
                applicationLink: initialData.applicationLink || '',
                contactEmail: initialData.contactEmail || '',
                contactPhone: initialData.contactPhone || '',
                postedDate: initialData.postedDate || new Date().toISOString().split('T')[0],
                isFeatured: Boolean(initialData.isFeatured || initialData.featured),
                status: initialData.status || 'Active'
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
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden border border-gray-200">
                {/* Modal Header */}
                <div className="bg-[#0E7C7B] text-white p-5 flex justify-between items-center shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="bg-white/20 p-2.5 rounded-xl">
                            <FiBriefcase className="text-2xl text-white" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold">
                                {initialData ? 'চাকরির তথ্য সংশোধন করুন' : 'নতুন চাকরির বিজ্ঞপ্তি পোস্ট করুন'}
                            </h2>
                            <p className="text-xs text-teal-100">প্রয়োজনীয় ২৪টি ফিল্ড সহ চাকরির সকল তথ্য প্রদান করুন</p>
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

                {/* Modal Tabs Header */}
                <div className="flex border-b border-gray-200 bg-gray-50 px-4 pt-3 gap-2 shrink-0 overflow-x-auto">
                    <button
                        type="button"
                        onClick={() => setActiveTab('basic')}
                        className={`px-4 py-2.5 rounded-t-xl font-medium text-sm transition-all flex items-center gap-2 ${
                            activeTab === 'basic' 
                                ? 'bg-white text-[#0E7C7B] border-t-2 border-[#0E7C7B] shadow-sm font-semibold' 
                                : 'text-gray-600 hover:text-[#111111] hover:bg-gray-100'
                        }`}
                    >
                        <FiBriefcase className="text-base" />
                        ১. পদবী ও প্রতিষ্ঠান
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('requirements')}
                        className={`px-4 py-2.5 rounded-t-xl font-medium text-sm transition-all flex items-center gap-2 ${
                            activeTab === 'requirements' 
                                ? 'bg-white text-[#0E7C7B] border-t-2 border-[#0E7C7B] shadow-sm font-semibold' 
                                : 'text-gray-600 hover:text-[#111111] hover:bg-gray-100'
                        }`}
                    >
                        <FiAward className="text-base" />
                        ২. বেতন ও যোগ্যতা
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('details')}
                        className={`px-4 py-2.5 rounded-t-xl font-medium text-sm transition-all flex items-center gap-2 ${
                            activeTab === 'details' 
                                ? 'bg-white text-[#0E7C7B] border-t-2 border-[#0E7C7B] shadow-sm font-semibold' 
                                : 'text-gray-600 hover:text-[#111111] hover:bg-gray-100'
                        }`}
                    >
                        <FiLayers className="text-base" />
                        ৩. বিবরণ ও দায়িত্ব
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('apply')}
                        className={`px-4 py-2.5 rounded-t-xl font-medium text-sm transition-all flex items-center gap-2 ${
                            activeTab === 'apply' 
                                ? 'bg-white text-[#0E7C7B] border-t-2 border-[#0E7C7B] shadow-sm font-semibold' 
                                : 'text-gray-600 hover:text-[#111111] hover:bg-gray-100'
                        }`}
                    >
                        <FiGlobe className="text-base" />
                        ৪. আবেদন ও যোগাযোগ
                    </button>
                </div>

                {/* Form Body */}
                <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
                    {/* Tab 1: Basic Info */}
                    {activeTab === 'basic' && (
                        <div className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-[#111111] mb-1">
                                        চাকরির পদবী (Job Title) <span className="text-[#0E7C7B]">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="title"
                                        value={formData.title}
                                        onChange={handleChange}
                                        required
                                        placeholder="যেমন: সিনিয়র সফটওয়্যার ইঞ্জিনিয়ার"
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-[#111111] mb-1">
                                        প্রতিষ্ঠানের নাম (Company Name) <span className="text-[#0E7C7B]">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="companyName"
                                        value={formData.companyName}
                                        onChange={handleChange}
                                        required
                                        placeholder="যেমন: টেকদিনাজপুর আইটি"
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-[#111111] mb-1">
                                        কোম্পানি লোগো URL (Logo Image Link)
                                    </label>
                                    <input
                                        type="url"
                                        name="companyLogo"
                                        value={formData.companyLogo}
                                        onChange={handleChange}
                                        placeholder="https://example.com/logo.png"
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-[#111111] mb-1">
                                        চাকরির ক্যাটাগরি (Category)
                                    </label>
                                    <select
                                        name="category"
                                        value={formData.category}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]"
                                    >
                                        {JOB_CATEGORIES.map(cat => (
                                            <option key={cat} value={cat}>{cat}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-[#111111] mb-1">
                                        চাকরির ধরন (Job Type)
                                    </label>
                                    <select
                                        name="jobType"
                                        value={formData.jobType}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]"
                                    >
                                        {JOB_TYPES.map(jt => (
                                            <option key={jt} value={jt}>{jt}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-[#111111] mb-1">
                                        প্রতিষ্ঠানের ধরন (Employment Type)
                                    </label>
                                    <select
                                        name="employmentType"
                                        value={formData.employmentType}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]"
                                    >
                                        {EMPLOYMENT_TYPES.map(et => (
                                            <option key={et} value={et}>{et}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-[#111111] mb-1">
                                        পদসংখ্যা (Vacancy Count)
                                    </label>
                                    <input
                                        type="number"
                                        min="1"
                                        name="vacancy"
                                        value={formData.vacancy}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-[#111111] mb-1">
                                        কর্মস্থল (Work Location)
                                    </label>
                                    <input
                                        type="text"
                                        name="location"
                                        value={formData.location}
                                        onChange={handleChange}
                                        placeholder="যেমন: দিনাজপুর সদর / রিমোট"
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]"
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Tab 2: Salary & Requirements */}
                    {activeTab === 'requirements' && (
                        <div className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-[#111111] mb-1">
                                        সর্বনিম্ন বেতন (Salary Min BDT)
                                    </label>
                                    <input
                                        type="number"
                                        name="salaryMin"
                                        value={formData.salaryMin}
                                        onChange={handleChange}
                                        placeholder="যেমন: ২৫০০০"
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-[#111111] mb-1">
                                        সর্বোচ্চ বেতন (Salary Max BDT)
                                    </label>
                                    <input
                                        type="number"
                                        name="salaryMax"
                                        value={formData.salaryMax}
                                        onChange={handleChange}
                                        placeholder="যেমন: ৩৫০০০"
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-[#111111] mb-1">
                                        বেতনের ধরন (Salary Type)
                                    </label>
                                    <select
                                        name="salaryType"
                                        value={formData.salaryType}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]"
                                    >
                                        {SALARY_TYPES.map(st => (
                                            <option key={st} value={st}>{st}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                                <div>
                                    <label className="block text-sm font-medium text-[#111111] mb-1">
                                        শিক্ষাগত যোগ্যতা (Education Requirement)
                                    </label>
                                    <input
                                        type="text"
                                        name="educationRequirement"
                                        value={formData.educationRequirement}
                                        onChange={handleChange}
                                        placeholder="যেমন: B.Sc in Computer Science"
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-[#111111] mb-1">
                                        অভিজ্ঞতা (Experience Requirement)
                                    </label>
                                    <input
                                        type="text"
                                        name="experienceRequirement"
                                        value={formData.experienceRequirement}
                                        onChange={handleChange}
                                        placeholder="যেমন: ২-৩ বছরের কাজের অভিজ্ঞতা"
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#111111] mb-1">
                                    প্রয়োজনীয় স্কিলসমূহ (Required Skills - কমা দিয়ে লিখুন)
                                </label>
                                <input
                                    type="text"
                                    name="skills"
                                    value={formData.skills}
                                    onChange={handleChange}
                                    placeholder="React.js, Node.js, MongoDB, Git"
                                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]"
                                />
                                <p className="text-xs text-gray-500 mt-1">প্রতিটি স্কিলের পর কমা দিয়ে আলাদা করুন</p>
                            </div>
                        </div>
                    )}

                    {/* Tab 3: Description & Duties */}
                    {activeTab === 'details' && (
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-[#111111] mb-1">
                                    চাকরির বিবরণ (Job Description)
                                </label>
                                <textarea
                                    name="description"
                                    rows="4"
                                    value={formData.description}
                                    onChange={handleChange}
                                    placeholder="চাকরি এবং প্রতিষ্ঠানের পদ সংক্রান্ত বিস্তারিত বিবরণ লিখুন..."
                                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#111111] mb-1">
                                    দায়িত্বসমূহ (Responsibilities - কমা দিয়ে লিখুন)
                                </label>
                                <textarea
                                    name="responsibilities"
                                    rows="3"
                                    value={formData.responsibilities}
                                    onChange={handleChange}
                                    placeholder="ওয়েব অ্যাপ্লিকেশন ডেভেলপ করা, কোড রিভিউ করা, সার্ভার ডেপ্লয়মেন্ট"
                                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#111111] mb-1">
                                    সুযোগ-সুবিধাসমূহ (Benefits & Compensation - কমা দিয়ে লিখুন)
                                </label>
                                <textarea
                                    name="benefits"
                                    rows="3"
                                    value={formData.benefits}
                                    onChange={handleChange}
                                    placeholder="উৎসব বোনাস, প্রভিডেন্ট ফান্ড, ফ্রি লাঞ্চ, বাৎসরিক ট্যুর"
                                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]"
                                />
                            </div>
                        </div>
                    )}

                    {/* Tab 4: Application & Contact */}
                    {activeTab === 'apply' && (
                        <div className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-[#111111] mb-1">
                                        আবেদনের শেষ তারিখ (Application Deadline)
                                    </label>
                                    <input
                                        type="date"
                                        name="applicationDeadline"
                                        value={formData.applicationDeadline}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-[#111111] mb-1">
                                        আবেদনের প্রক্রিয়া (Application Method)
                                    </label>
                                    <select
                                        name="applicationMethod"
                                        value={formData.applicationMethod}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]"
                                    >
                                        {APPLICATION_METHODS.map(am => (
                                            <option key={am} value={am}>{am}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-[#111111] mb-1">
                                        অনলাইন আবেদন লিংক (Application Portal URL)
                                    </label>
                                    <input
                                        type="url"
                                        name="applicationLink"
                                        value={formData.applicationLink}
                                        onChange={handleChange}
                                        placeholder="https://company.com/apply"
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-[#111111] mb-1">
                                        যোগাযোগের ইমেইল (Contact Email)
                                    </label>
                                    <input
                                        type="email"
                                        name="contactEmail"
                                        value={formData.contactEmail}
                                        onChange={handleChange}
                                        placeholder="hr@company.com"
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-[#111111] mb-1">
                                        যোগাযোগের ফোন/হটলাইন (Contact Phone)
                                    </label>
                                    <input
                                        type="text"
                                        name="contactPhone"
                                        value={formData.contactPhone}
                                        onChange={handleChange}
                                        placeholder="01711-223344"
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-[#111111] mb-1">
                                        বিজ্ঞপ্তি প্রকাশের তারিখ (Posted Date)
                                    </label>
                                    <input
                                        type="date"
                                        name="postedDate"
                                        value={formData.postedDate}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                                <div>
                                    <label className="block text-sm font-medium text-[#111111] mb-1">
                                        বিজ্ঞপ্তির স্ট্যাটাস (Status)
                                    </label>
                                    <select
                                        name="status"
                                        value={formData.status}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]"
                                    >
                                        <option value="Active">Active (সক্রিয়)</option>
                                        <option value="Expired">Expired (মেয়াদউত্তীর্ণ)</option>
                                        <option value="Draft">Draft (খসড়া)</option>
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
                                        ফিচার্ড জব (Hot Job Badge)
                                    </label>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Modal Action Buttons */}
                    <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                        <div className="flex gap-2">
                            {activeTab !== 'basic' && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        if (activeTab === 'requirements') setActiveTab('basic');
                                        else if (activeTab === 'details') setActiveTab('requirements');
                                        else if (activeTab === 'apply') setActiveTab('details');
                                    }}
                                    className="px-4 py-2 border border-gray-200 rounded-lg text-[#111111] hover:bg-gray-100 transition-colors text-sm font-medium"
                                >
                                    পূর্ববর্তী ধাপ
                                </button>
                            )}
                            {activeTab !== 'apply' && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        if (activeTab === 'basic') setActiveTab('requirements');
                                        else if (activeTab === 'requirements') setActiveTab('details');
                                        else if (activeTab === 'details') setActiveTab('apply');
                                    }}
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

export default JobFormModal;
