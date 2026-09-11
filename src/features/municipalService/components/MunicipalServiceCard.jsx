import React from 'react';
import { 
    FiMapPin, FiPhone, FiCheckCircle, FiEdit2, FiTrash2, 
    FiEye, FiClock, FiFileText, FiDollarSign, FiBriefcase 
} from 'react-icons/fi';

export const MunicipalServiceCard = ({ item, onViewDetails, onEdit, onDelete }) => {
    return (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between group p-6 space-y-4">
            
            {/* Header Info */}
            <div className="space-y-3">
                <div className="flex justify-between items-start gap-2">
                    <span className="bg-[#0E7C7B] text-white text-[11px] font-bold px-3 py-1 rounded-full shadow">
                        {item.serviceType || 'লাইসেন্স ও সনদ'}
                    </span>
                    {item.onlineApplication && (
                        <span className="bg-teal-50 text-[#0E7C7B] text-[11px] font-bold px-2.5 py-0.5 rounded-full border border-teal-200 flex items-center gap-1">
                            <FiCheckCircle className="w-3 h-3 text-[#0E7C7B]" /> ই-আবেদন
                        </span>
                    )}
                </div>

                <div>
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-[#0E7C7B] transition-colors line-clamp-1">
                        {item.name}
                    </h3>
                    <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                        <FiBriefcase className="w-3.5 h-3.5 text-[#0E7C7B] flex-shrink-0" />
                        <span className="line-clamp-1">{item.officeName || 'দিনাজপুর পৌরসভা কার্যালয়'}</span>
                    </p>
                </div>

                {item.description && (
                    <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
                        {item.description}
                    </p>
                )}
            </div>

            {/* Middle Stats Box */}
            <div className="grid grid-cols-2 gap-2 p-3 bg-gray-50 rounded-xl border border-gray-100 text-xs">
                <div>
                    <span className="text-[10px] text-gray-400 uppercase font-semibold block">সেবা ফি</span>
                    <span className="font-bold text-[#0E7C7B] truncate block">{item.serviceFee || 'বিনামূল্যে'}</span>
                </div>
                <div>
                    <span className="text-[10px] text-gray-400 uppercase font-semibold block">সময়সীমা</span>
                    <span className="font-bold text-gray-700 truncate block">{item.processingTime || '৩-৫ দিন'}</span>
                </div>
            </div>

            {/* Location & Address */}
            <div className="text-xs text-gray-500 flex items-center gap-1">
                <FiMapPin className="w-3.5 h-3.5 text-[#0E7C7B] flex-shrink-0" />
                <span className="line-clamp-1">{item.address || 'দিনাজপুর পৌরসভা'}</span>
            </div>

            {/* Actions Footer */}
            <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
                {(item.phone || item.hotline) && (
                    <a 
                        href={`tel:${item.phone || item.hotline}`}
                        className="px-3 py-2 bg-teal-50 hover:bg-teal-100 text-[#0E7C7B] rounded-xl font-bold text-xs flex items-center gap-1.5 transition-colors"
                    >
                        <FiPhone className="w-3.5 h-3.5" />
                        <span>হটলাইন</span>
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

export default MunicipalServiceCard;
