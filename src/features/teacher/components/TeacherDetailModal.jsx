import React from 'react';
import { 
    FiX, FiPhone, FiMail, FiMapPin, FiStar, FiCheckCircle, 
    FiClock, FiBookOpen, FiDollarSign, FiCheck, FiUser, 
    FiAward, FiBriefcase, FiVideo, FiHome
} from 'react-icons/fi';

export const TeacherDetailModal = ({ item, isOpen, onClose }) => {
    if (!isOpen || !item) return null;

    const qualList = Array.isArray(item.qualification) ? item.qualification : 
        (typeof item.qualification === 'string' ? item.qualification.split('\n').map(s => s.trim()) : []);

    const teachLvlList = Array.isArray(item.teachingLevel) ? item.teachingLevel : 
        (typeof item.teachingLevel === 'string' ? item.teachingLevel.split(',').map(s => s.trim()) : []);

    const daysList = Array.isArray(item.availableDays) ? item.availableDays : 
        (typeof item.availableDays === 'string' ? item.availableDays.split(',').map(s => s.trim()) : []);

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white border border-[#0E7C7B]/20 w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
                
                {/* Header */}
                <div className="bg-[#0E7C7B] text-white p-6 relative">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors"
                    >
                        <FiX className="w-5 h-5" />
                    </button>

                    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
                        <img 
                            src={item.profileImage || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80'} 
                            alt={item.name} 
                            className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-xl bg-white flex-shrink-0"
                        />
                        <div className="flex-1">
                            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                                <span className="bg-teal-900/60 text-teal-100 text-xs font-bold px-3 py-1 rounded-full">
                                    {item.subject || 'সাধারণ বিষয়'}
                                </span>
                                {item.gender && (
                                    <span className="bg-white/20 text-white text-xs font-medium px-2.5 py-0.5 rounded-full">
                                        {item.gender}
                                    </span>
                                )}
                            </div>

                            <div className="flex items-center justify-center sm:justify-start gap-2 mt-2">
                                <h2 className="text-2xl font-extrabold text-white leading-tight">
                                    {item.name}
                                </h2>
                                {item.isVerified && (
                                    <FiCheckCircle className="w-6 h-6 text-teal-300 flex-shrink-0" title="স্মার্ট সিটি যাচাইকৃত শিক্ষক" />
                                )}
                            </div>

                            <p className="text-teal-100 text-xs mt-1 flex items-center justify-center sm:justify-start gap-1">
                                <FiBriefcase className="w-3.5 h-3.5 text-teal-200" />
                                <span>{item.institution || 'বিশ্ববিদ্যালয় / কলেজ'} ({item.experience || 'অভিজ্ঞ'})</span>
                            </p>
                        </div>

                        <div className="text-right hidden sm:block">
                            <div className="flex items-center gap-1 bg-amber-400 text-black font-extrabold text-sm px-3 py-1 rounded-lg shadow">
                                <FiStar className="fill-current" />
                                <span>{item.rating || 4.8} / 5.0</span>
                            </div>
                            <p className="text-[11px] text-teal-100 mt-1">({item.totalReviews || 25}+ মতামত)</p>
                        </div>
                    </div>
                </div>

                {/* Content Body */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6 text-gray-800">
                    
                    {/* Action Bar */}
                    <div className="flex flex-wrap gap-3 p-4 bg-teal-50/50 rounded-xl border border-teal-100 items-center justify-between">
                        <div className="flex items-center gap-2 text-sm font-semibold text-[#0E7C7B]">
                            <FiDollarSign className="w-5 h-5" />
                            <span>মাসিক বেতন: <strong className="text-gray-900 text-base">{item.monthlyFee || '৳৩৫০০ - ৳৫০০০'}</strong></span>
                        </div>

                        <div className="flex items-center gap-3">
                            {item.phone && (
                                <a 
                                    href={`tel:${item.phone}`}
                                    className="px-5 py-2.5 bg-[#0E7C7B] text-white rounded-xl hover:bg-[#095756] transition-colors font-bold text-sm flex items-center gap-2 shadow"
                                >
                                    <FiPhone className="w-4 h-4" />
                                    <span>টিউশনের জন্য কল করুন</span>
                                </a>
                            )}
                        </div>
                    </div>

                    {/* Tutoring Service Badges */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-center">
                        <div className={`p-3 rounded-xl border text-xs font-semibold ${item.homeTutoring ? 'bg-teal-50 border-teal-200 text-[#0E7C7B]' : 'bg-gray-50 border-gray-200 text-gray-400'}`}>
                            <FiHome className="w-5 h-5 mx-auto mb-1" />
                            <span>{item.homeTutoring ? 'বাসায় গিয়ে পড়ানো হয়' : 'হোম টিউটরিং নেই'}</span>
                        </div>
                        <div className={`p-3 rounded-xl border text-xs font-semibold ${item.onlineTeaching ? 'bg-teal-50 border-teal-200 text-[#0E7C7B]' : 'bg-gray-50 border-gray-200 text-gray-400'}`}>
                            <FiVideo className="w-5 h-5 mx-auto mb-1" />
                            <span>{item.onlineTeaching ? 'অনলাইন ক্লাস সুবিধা' : 'অনলাইন ক্লাস নেই'}</span>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-xl border border-gray-200 text-xs font-semibold text-gray-700">
                            <FiClock className="w-5 h-5 mx-auto mb-1 text-[#0E7C7B]" />
                            <span>{item.perClassFee ? `ক্লাস ফি: ${item.perClassFee}` : 'ক্লাস ফি আলোচনা সাপেক্ষে'}</span>
                        </div>
                    </div>

                    {/* Specialization & Experience */}
                    {item.specialization && (
                        <div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2 border-b pb-1">পড়ানোর বিশেষত্ব</h3>
                            <p className="text-gray-700 leading-relaxed whitespace-pre-line text-sm">
                                {item.specialization}
                            </p>
                        </div>
                    )}

                    {/* Qualifications & Teaching Levels Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Qualifications List */}
                        <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                            <h4 className="text-base font-bold text-[#0E7C7B] mb-3 flex items-center gap-2">
                                <FiAward className="w-5 h-5" />
                                <span>শিক্ষাগত যোগ্যতা (Qualifications)</span>
                            </h4>
                            {qualList.length > 0 ? (
                                <ul className="space-y-2 text-sm text-gray-800">
                                    {qualList.map((q, idx) => (
                                        <li key={idx} className="flex items-center gap-2 bg-white p-2.5 rounded-lg border border-gray-200 shadow-sm">
                                            <FiCheck className="w-4 h-4 text-[#0E7C7B] flex-shrink-0" />
                                            <span className="font-medium">{q}</span>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="text-xs text-gray-500">কোন আলাদা ডিগ্রির তথ্য দেওয়া হয়নি</p>
                            )}
                        </div>

                        {/* Teaching Levels List */}
                        <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                            <h4 className="text-base font-bold text-[#0E7C7B] mb-3 flex items-center gap-2">
                                <FiBookOpen className="w-5 h-5" />
                                <span>পড়ানোর স্তরসমূহ (Teaching Levels)</span>
                            </h4>
                            {teachLvlList.length > 0 ? (
                                <div className="flex flex-wrap gap-2">
                                    {teachLvlList.map((lvl, idx) => (
                                        <span key={idx} className="bg-white px-3 py-1.5 rounded-lg border border-teal-200 text-xs font-semibold text-gray-800 shadow-sm flex items-center gap-1">
                                            <span className="w-2 h-2 rounded-full bg-[#0E7C7B]"></span>
                                            {lvl}
                                        </span>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-xs text-gray-500">কোন আলাদা লেভেল উল্লিখিত নেই</p>
                            )}
                        </div>
                    </div>

                    {/* Schedule & Days */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-gray-50 rounded-xl border border-gray-200">
                        <div>
                            <p className="text-xs font-bold text-gray-500 uppercase">পড়ানোর দিনসমূহ</p>
                            <p className="text-sm font-bold text-[#0E7C7B] mt-1">{daysList.join(', ') || 'সপ্তাহে ৩ দিন'}</p>
                        </div>
                        <div>
                            <p className="text-xs font-bold text-gray-500 uppercase">পড়ানোর সময়সূচী</p>
                            <p className="text-sm font-bold text-gray-800 mt-1">{item.availableTime || 'বিকাল ৪:০০ PM - ৮:০০ PM'}</p>
                        </div>
                    </div>

                    {/* Contact Details Grid */}
                    <div className="space-y-3 bg-gray-50 p-4 rounded-xl border border-gray-200">
                        <h4 className="text-sm font-bold text-gray-900">যোগাযোগের বিবরণ</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                            <div className="flex items-center gap-3">
                                <FiMapPin className="w-5 h-5 text-[#0E7C7B] flex-shrink-0" />
                                <div>
                                    <p className="text-xs text-gray-500">বর্তমান ঠিকানা ও এলাকা</p>
                                    <p className="font-semibold text-gray-800">{item.address || item.area}</p>
                                </div>
                            </div>
                            {item.phone && (
                                <div className="flex items-center gap-3">
                                    <FiPhone className="w-5 h-5 text-[#0E7C7B] flex-shrink-0" />
                                    <div>
                                        <p className="text-xs text-gray-500">ফোন নম্বর</p>
                                        <a href={`tel:${item.phone}`} className="font-bold text-[#0E7C7B] hover:underline">
                                            {item.phone}
                                        </a>
                                    </div>
                                </div>
                            )}
                            {item.email && (
                                <div className="flex items-center gap-3">
                                    <FiMail className="w-5 h-5 text-[#0E7C7B] flex-shrink-0" />
                                    <div>
                                        <p className="text-xs text-gray-500">ইমেইল</p>
                                        <a href={`mailto:${item.email}`} className="font-semibold text-gray-800 hover:underline">
                                            {item.email}
                                        </a>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                </div>

                {/* Footer */}
                <div className="bg-gray-100 px-6 py-4 border-t flex justify-between items-center text-xs text-gray-500">
                    <span>স্ট্যাটাস: <strong className="text-[#0E7C7B] uppercase">{item.status || 'active'}</strong></span>
                    <button
                        onClick={onClose}
                        className="px-5 py-2 bg-gray-800 text-white rounded-xl hover:bg-gray-900 transition-colors font-bold"
                    >
                        বন্ধ করুন
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TeacherDetailModal;
