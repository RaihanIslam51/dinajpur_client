import React from 'react';
import { 
    FiMapPin, FiPhone, FiStar, FiCheckCircle, FiEdit2, FiTrash2, 
    FiEye, FiBookOpen, FiUser, FiHome, FiVideo, FiBriefcase, FiDollarSign 
} from 'react-icons/fi';

export const TeacherCard = ({ item, onViewDetails, onEdit, onDelete }) => {
    const avatar = item.profileImage || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80';

    const teachLvlList = Array.isArray(item.teachingLevel) ? item.teachingLevel : 
        (typeof item.teachingLevel === 'string' ? item.teachingLevel.split(',').map(s => s.trim()) : []);

    return (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between group p-6 space-y-4">
            
            {/* Header Info */}
            <div className="flex items-start gap-4">
                <img 
                    src={avatar} 
                    alt={item.name} 
                    className="w-16 h-16 rounded-full object-cover border-2 border-[#0E7C7B]/20 bg-gray-100 flex-shrink-0 group-hover:scale-105 transition-transform"
                />
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                        <span className="bg-[#0E7C7B] text-white text-[10px] font-bold px-2 py-0.5 rounded-full truncate">
                            {item.subject || 'শিক্ষক'}
                        </span>
                        {item.isVerified && (
                            <span className="bg-teal-500 text-white p-0.5 rounded-full shadow" title="যাচাইকৃত শিক্ষক">
                                <FiCheckCircle className="w-3 h-3" />
                            </span>
                        )}
                    </div>

                    <h3 className="text-base font-bold text-gray-900 group-hover:text-[#0E7C7B] transition-colors line-clamp-1 mt-1">
                        {item.name}
                    </h3>
                    <p className="text-xs text-gray-500 flex items-center gap-1 truncate">
                        <FiBriefcase className="w-3 h-3 text-[#0E7C7B]" />
                        <span className="truncate">{item.institution || 'বিশ্ববিদ্যালয়'}</span>
                    </p>
                </div>
            </div>

            {/* Experience & Levels */}
            <div className="space-y-2">
                <div className="flex flex-wrap gap-1">
                    {teachLvlList.slice(0, 2).map((lvl, idx) => (
                        <span key={idx} className="bg-teal-50 text-[#0E7C7B] text-[11px] font-semibold px-2 py-0.5 rounded border border-teal-100">
                            {lvl}
                        </span>
                    ))}
                </div>

                <div className="flex items-center justify-between text-xs pt-1">
                    <span className="text-gray-500 font-medium">অভিজ্ঞতা: <strong className="text-gray-800">{item.experience || '১ বছর+'}</strong></span>
                    {item.rating && (
                        <span className="flex items-center gap-1 font-bold text-amber-500 bg-amber-50 px-2 py-0.5 rounded">
                            <FiStar className="fill-current w-3 h-3" /> {item.rating}
                        </span>
                    )}
                </div>
            </div>

            {/* Fees & Area */}
            <div className="p-3 bg-gray-50 rounded-xl border border-gray-100 flex items-center justify-between text-xs">
                <div>
                    <span className="text-[10px] text-gray-400 font-semibold block uppercase">মাসিক বেতন</span>
                    <span className="font-extrabold text-[#0E7C7B] truncate block">{item.monthlyFee || '৳৩৫০০ - ৳৫০০০'}</span>
                </div>
                <div className="text-right">
                    <span className="text-[10px] text-gray-400 font-semibold block uppercase">টিউশন স্থান</span>
                    <span className="font-bold text-gray-700 truncate block">{item.area || 'দিনাজপুর'}</span>
                </div>
            </div>

            {/* Actions Footer */}
            <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
                {item.phone && (
                    <a 
                        href={`tel:${item.phone}`}
                        className="px-3 py-2 bg-teal-50 hover:bg-teal-100 text-[#0E7C7B] rounded-xl font-bold text-xs flex items-center gap-1.5 transition-colors"
                    >
                        <FiPhone className="w-3.5 h-3.5" />
                        <span>কল করুন</span>
                    </a>
                )}

                <div className="flex items-center gap-1.5 ml-auto">
                    {onViewDetails && (
                        <button
                            onClick={() => onViewDetails(item)}
                            className="px-3.5 py-2 bg-[#0E7C7B] hover:bg-[#095756] text-white rounded-xl font-bold text-xs flex items-center gap-1 transition-colors shadow-sm"
                        >
                            <FiEye className="w-3.5 h-3.5" />
                            <span>বিস্তারিত</span>
                        </button>
                    )}
                    {onEdit && (
                        <button
                            onClick={() => onEdit(item)}
                            className="p-2 text-gray-600 hover:text-[#0E7C7B] hover:bg-gray-100 rounded-lg transition-colors"
                            title="সম্পাদনা"
                        >
                            <FiEdit2 className="w-4 h-4" />
                        </button>
                    )}
                    {onDelete && (
                        <button
                            onClick={() => onDelete(item._id || item.id)}
                            className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="মুছে ফেলুন"
                        >
                            <FiTrash2 className="w-4 h-4" />
                        </button>
                    )}
                </div>
            </div>

        </div>
    );
};

export default TeacherCard;
