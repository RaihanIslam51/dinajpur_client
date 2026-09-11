'use client';

import React from 'react';
import { 
    FiBriefcase, FiMapPin, FiClock, FiDollarSign, 
    FiCheckCircle, FiEye, FiEdit, FiTrash2, FiExternalLink, FiStar, FiUserCheck 
} from 'react-icons/fi';

export const JobCard = ({ item, onView, onEdit, onDelete }) => {
    const formattedSalary = () => {
        if (item.salaryMin && item.salaryMax) {
            return `৳${Number(item.salaryMin).toLocaleString('bn-BD')} - ৳${Number(item.salaryMax).toLocaleString('bn-BD')}`;
        }
        if (item.salaryMin) {
            return `৳${Number(item.salaryMin).toLocaleString('bn-BD')}`;
        }
        if (item.salary) return item.salary;
        return 'আলোচনা সাপেক্ষে';
    };

    const isExpired = () => {
        if (!item.applicationDeadline && !item.deadline) return false;
        const d = new Date(item.applicationDeadline || item.deadline);
        return d < new Date();
    };

    const skillsList = Array.isArray(item.skills) ? item.skills : (typeof item.skills === 'string' ? item.skills.split(',') : []);

    return (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md hover:border-[#0E7C7B] transition-all duration-300 flex flex-col justify-between overflow-hidden group">
            {/* Top Bar with Badges */}
            <div className="p-5 pb-3">
                <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                        <img 
                            src={item.companyLogo || 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400'} 
                            alt={item.companyName || 'Company'} 
                            className="w-12 h-12 rounded-xl object-cover border border-gray-200 bg-gray-50 p-0.5 group-hover:border-[#0E7C7B] transition-colors shrink-0"
                        />
                        <div>
                            <h4 className="text-[#0E7C7B] font-bold text-xs uppercase tracking-wider">{item.companyName || item.company || 'অনির্দিষ্ট কোম্পানি'}</h4>
                            <h3 className="text-[#111111] font-extrabold text-base leading-tight group-hover:text-[#0E7C7B] transition-colors line-clamp-1">
                                {item.title || item.jobTitle || 'সাধারণ পদে চাকরির সুযোগ'}
                            </h3>
                        </div>
                    </div>
                    {item.isFeatured && (
                        <span className="bg-[#0E7C7B]/10 text-[#0E7C7B] text-[10px] font-extrabold px-2 py-0.5 rounded-full flex items-center gap-1 border border-[#0E7C7B]/20 shrink-0">
                            <FiStar className="fill-current text-[#0E7C7B]" /> Hot Job
                        </span>
                    )}
                </div>

                {/* Specs Tags */}
                <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="bg-gray-100 text-[#111111] text-xs font-semibold px-2.5 py-1 rounded-md flex items-center gap-1 border border-gray-200">
                        <FiBriefcase className="text-[#0E7C7B]" /> {item.jobType || 'ফুল-টাইম'}
                    </span>
                    <span className="bg-[#0E7C7B]/10 text-[#0E7C7B] text-xs font-semibold px-2.5 py-1 rounded-md border border-[#0E7C7B]/20">
                        {item.category || 'সাধারণ'}
                    </span>
                    <span className="bg-gray-100 text-gray-600 text-xs font-medium px-2 py-1 rounded-md flex items-center gap-1 border border-gray-200">
                        <FiMapPin /> {item.location || 'দিনাজপুর'}
                    </span>
                </div>

                {/* Salary & Vacancy */}
                <div className="bg-gray-50 p-3 rounded-xl border border-gray-200 mb-3 flex items-center justify-between">
                    <div>
                        <span className="text-[11px] text-gray-500 block">বেতন</span>
                        <span className="text-sm font-bold text-[#111111] flex items-center gap-1">
                            <FiDollarSign className="text-[#0E7C7B]" /> {formattedSalary()}
                        </span>
                    </div>
                    <div className="text-right">
                        <span className="text-[11px] text-gray-500 block">পদসংখ্যা</span>
                        <span className="text-xs font-bold text-[#111111] flex items-center gap-1 justify-end">
                            <FiUserCheck className="text-[#0E7C7B]" /> {item.vacancy || 1} জন
                        </span>
                    </div>
                </div>

                {/* Skills tags if available */}
                {skillsList.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-2">
                        {skillsList.slice(0, 3).map((sk, i) => (
                            <span key={i} className="text-[10px] font-medium bg-gray-100 text-gray-700 px-2 py-0.5 rounded border border-gray-200">
                                {sk.trim()}
                            </span>
                        ))}
                        {skillsList.length > 3 && (
                            <span className="text-[10px] text-gray-500 font-medium">+আরও {skillsList.length - 3}টি</span>
                        )}
                    </div>
                )}
            </div>

            {/* Bottom Footer Actions */}
            <div className="bg-gray-50 px-5 py-3 border-t border-gray-200 flex items-center justify-between gap-2">
                <div className="text-xs">
                    {isExpired() ? (
                        <span className="text-gray-500 font-bold text-[11px]">মেয়াদ শেষ</span>
                    ) : (
                        <span className="text-gray-600 text-[11px] flex items-center gap-1">
                            <FiClock className="text-[#0E7C7B]" /> শেষ: {item.applicationDeadline || item.deadline || 'জরুরী'}
                        </span>
                    )}
                </div>

                <div className="flex items-center gap-1.5">
                    <button 
                        onClick={() => onView && onView(item)}
                        className="px-3 py-1.5 bg-[#0E7C7B] hover:bg-teal-700 text-white font-medium text-xs rounded-lg transition-colors flex items-center gap-1 shadow-sm"
                        type="button"
                    >
                        <FiEye /> বিবরণ
                    </button>
                    {onEdit && (
                        <button 
                            onClick={() => onEdit(item)}
                            className="p-1.5 bg-white border border-gray-200 hover:bg-gray-100 text-[#111111] rounded-lg transition-colors text-xs"
                            title="সম্পাদনা"
                            type="button"
                        >
                            <FiEdit />
                        </button>
                    )}
                    {onDelete && (
                        <button 
                            onClick={() => onDelete(item._id || item.id)}
                            className="p-1.5 bg-white border border-gray-200 hover:bg-gray-100 text-gray-600 rounded-lg transition-colors text-xs"
                            title="মুছে ফেলুন"
                            type="button"
                        >
                            <FiTrash2 />
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default JobCard;
