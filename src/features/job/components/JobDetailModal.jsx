'use client';

import React from 'react';
import { 
    FiX, FiBriefcase, FiMapPin, FiClock, FiDollarSign, 
    FiCalendar, FiUserCheck, FiCheckCircle, FiExternalLink, 
    FiPhone, FiMail, FiStar, FiAward, FiBookOpen, FiShield, FiSend
} from 'react-icons/fi';

export const JobDetailModal = ({ isOpen, onClose, item }) => {
    if (!isOpen || !item) return null;

    const formattedSalary = () => {
        if (item.salaryMin && item.salaryMax) {
            return `৳${Number(item.salaryMin).toLocaleString('bn-BD')} - ৳${Number(item.salaryMax).toLocaleString('bn-BD')} (${item.salaryType || 'মাসিক'})`;
        }
        if (item.salaryMin) {
            return `৳${Number(item.salaryMin).toLocaleString('bn-BD')} (${item.salaryType || 'মাসিক'})`;
        }
        if (item.salary) return item.salary;
        return 'আলোচনা সাপেক্ষে';
    };

    const isDeadlinePassed = () => {
        if (!item.applicationDeadline && !item.deadline) return false;
        const d = new Date(item.applicationDeadline || item.deadline);
        return d < new Date();
    };

    const skillsList = Array.isArray(item.skills) ? item.skills : (typeof item.skills === 'string' ? item.skills.split(',') : []);
    const responsibilitiesList = Array.isArray(item.responsibilities) ? item.responsibilities : (typeof item.responsibilities === 'string' ? item.responsibilities.split(',') : []);
    const benefitsList = Array.isArray(item.benefits) ? item.benefits : (typeof item.benefits === 'string' ? item.benefits.split(',') : []);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden border border-gray-200">
                {/* Header Cover Banner */}
                <div className="relative bg-[#0E7C7B] text-white p-6 shrink-0">
                    <button 
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all"
                        type="button"
                    >
                        <FiX className="text-xl" />
                    </button>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                        <img 
                            src={item.companyLogo || 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400'} 
                            alt={item.companyName || 'Company Logo'} 
                            className="w-20 h-20 rounded-2xl object-cover border-2 border-white/30 shadow bg-white p-1"
                        />
                        <div className="space-y-1 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                                <h2 className="text-2xl font-extrabold text-white">{item.title || item.jobTitle}</h2>
                                {item.isFeatured && (
                                    <span className="bg-white text-[#0E7C7B] text-xs font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                                        <FiStar className="fill-current text-[#0E7C7B]" /> Hot Job
                                    </span>
                                )}
                            </div>
                            <p className="text-teal-100 font-semibold text-base">{item.companyName || item.company}</p>
                            
                            <div className="flex flex-wrap items-center gap-3 text-xs text-white/90 pt-1">
                                <span className="flex items-center gap-1 bg-white/15 px-2.5 py-1 rounded-md">
                                    <FiBriefcase /> {item.jobType || 'ফুল-টাইম'}
                                </span>
                                <span className="flex items-center gap-1 bg-white/15 px-2.5 py-1 rounded-md">
                                    <FiAward /> {item.category || 'সাধারণ'}
                                </span>
                                <span className="flex items-center gap-1 bg-white/15 px-2.5 py-1 rounded-md">
                                    <FiMapPin /> {item.location || 'দিনাজপুর'}
                                </span>
                                <span className="flex items-center gap-1 bg-white/15 px-2.5 py-1 rounded-md">
                                    <FiUserCheck /> পদসংখ্যা: {item.vacancy || 1} জন
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Content Body */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {/* Quick Specs Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-gray-50 rounded-xl border border-gray-200">
                        <div>
                            <span className="text-xs text-gray-500 block">বেতন সীমা</span>
                            <span className="text-sm font-bold text-[#0E7C7B] flex items-center gap-1 mt-0.5">
                                <FiDollarSign /> {formattedSalary()}
                            </span>
                        </div>
                        <div>
                            <span className="text-xs text-gray-500 block">নিয়োগের ধরন</span>
                            <span className="text-sm font-semibold text-[#111111] block mt-0.5">
                                {item.employmentType || 'বেসরকারি'}
                            </span>
                        </div>
                        <div>
                            <span className="text-xs text-gray-500 block">আবেদনের শেষ তারিখ</span>
                            <span className={`text-sm font-semibold block mt-0.5 ${isDeadlinePassed() ? 'text-gray-500 font-bold' : 'text-[#111111]'}`}>
                                {item.applicationDeadline || item.deadline || 'জরুরী'}
                                {isDeadlinePassed() && ' (মেয়াদ শেষ)'}
                            </span>
                        </div>
                        <div>
                            <span className="text-xs text-gray-500 block">বিজ্ঞপ্তি প্রকাশের তারিখ</span>
                            <span className="text-sm font-medium text-gray-600 block mt-0.5">
                                {item.postedDate || 'সম্প্রতি'}
                            </span>
                        </div>
                    </div>

                    {/* Requirements Section */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 border border-gray-200 rounded-xl bg-white shadow-sm">
                            <h3 className="text-sm font-bold text-[#111111] flex items-center gap-2 mb-2">
                                <FiBookOpen className="text-[#0E7C7B]" /> শিক্ষাগত যোগ্যতা
                            </h3>
                            <p className="text-sm text-gray-600">
                                {item.educationRequirement || item.education || 'স্নাতক বা সমমানের ডিগ্রি'}
                            </p>
                        </div>
                        <div className="p-4 border border-gray-200 rounded-xl bg-white shadow-sm">
                            <h3 className="text-sm font-bold text-[#111111] flex items-center gap-2 mb-2">
                                <FiAward className="text-[#0E7C7B]" /> প্রয়োজনীয় অভিজ্ঞতা
                            </h3>
                            <p className="text-sm text-gray-600">
                                {item.experienceRequirement || item.experience || 'প্রযোজ্য নয়'}
                            </p>
                        </div>
                    </div>

                    {/* Description */}
                    {item.description && (
                        <div className="space-y-2">
                            <h3 className="text-base font-bold text-[#111111] border-b border-gray-200 pb-1">
                                চাকরির বিবরণ (Job Description)
                            </h3>
                            <p className="text-sm text-gray-600 whitespace-pre-line leading-relaxed">
                                {item.description}
                            </p>
                        </div>
                    )}

                    {/* Skills Pills */}
                    {skillsList.length > 0 && (
                        <div className="space-y-2">
                            <h3 className="text-base font-bold text-[#111111] border-b border-gray-200 pb-1">
                                প্রয়োজনীয় স্কিলসমূহ (Required Skills)
                            </h3>
                            <div className="flex flex-wrap gap-2 pt-1">
                                {skillsList.map((sk, idx) => (
                                    <span key={idx} className="bg-[#0E7C7B]/10 text-[#0E7C7B] border border-[#0E7C7B]/20 text-xs font-semibold px-3 py-1 rounded-full">
                                        {sk.trim()}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Responsibilities */}
                    {responsibilitiesList.length > 0 && (
                        <div className="space-y-2">
                            <h3 className="text-base font-bold text-[#111111] border-b border-gray-200 pb-1">
                                মূল দায়িত্বসমূহ (Key Responsibilities)
                            </h3>
                            <ul className="space-y-2 pt-1">
                                {responsibilitiesList.map((res, idx) => (
                                    <li key={idx} className="text-sm text-gray-600 flex items-start gap-2">
                                        <FiCheckCircle className="text-[#0E7C7B] text-base shrink-0 mt-0.5" />
                                        <span>{res.trim()}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* Benefits */}
                    {benefitsList.length > 0 && (
                        <div className="space-y-2">
                            <h3 className="text-base font-bold text-[#111111] border-b border-gray-200 pb-1">
                                সুযোগ-সুবিধাসমূহ (Benefits & Perks)
                            </h3>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                                {benefitsList.map((ben, idx) => (
                                    <li key={idx} className="text-sm text-gray-600 flex items-center gap-2 bg-gray-50 p-2.5 rounded-lg border border-gray-200">
                                        <FiCheckCircle className="text-[#0E7C7B] text-base shrink-0" />
                                        <span>{ben.trim()}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* How to Apply & Contact Card */}
                    <div className="p-5 bg-gray-50 rounded-2xl border border-gray-200 space-y-3">
                        <h3 className="text-base font-bold text-[#111111] flex items-center gap-2">
                            <FiSend className="text-[#0E7C7B]" /> আবেদনের নিয়ম ও যোগাযোগ
                        </h3>
                        <p className="text-xs text-gray-500">
                            আবেদনের মাধ্যম: <span className="font-semibold text-[#111111]">{item.applicationMethod || 'অনলাইন লিংক / ইমেইল'}</span>
                        </p>

                        <div className="flex flex-wrap items-center gap-3 pt-2">
                            {item.applicationLink && (
                                <a 
                                    href={item.applicationLink} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="bg-[#0E7C7B] hover:bg-teal-700 text-white font-semibold px-5 py-2.5 rounded-xl shadow-sm transition-all text-sm inline-flex items-center gap-2"
                                >
                                    <FiExternalLink /> অনলাইনে আবেদন করুন
                                </a>
                            )}

                            {item.contactPhone && (
                                <a 
                                    href={`tel:${item.contactPhone}`} 
                                    className="bg-[#111111] hover:bg-black text-white font-medium px-4 py-2.5 rounded-xl transition-all text-sm inline-flex items-center gap-2"
                                >
                                    <FiPhone /> ফোন: {item.contactPhone}
                                </a>
                            )}

                            {item.contactEmail && (
                                <a 
                                    href={`mailto:${item.contactEmail}`} 
                                    className="bg-white text-[#111111] border border-gray-200 hover:bg-gray-100 font-medium px-4 py-2.5 rounded-xl transition-all text-sm inline-flex items-center gap-2"
                                >
                                    <FiMail /> {item.contactEmail}
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default JobDetailModal;
