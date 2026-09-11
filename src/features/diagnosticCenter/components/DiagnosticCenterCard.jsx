import React from 'react';
import { 
    FiMapPin, FiPhone, FiCheckCircle, FiEdit2, FiTrash2, 
    FiEye, FiActivity, FiClock, FiFileText, FiTruck, FiHome 
} from 'react-icons/fi';

export const DiagnosticCenterCard = ({ item, onViewDetails, onEdit, onDelete }) => {
    const mainImage = item.coverImage || item.logo || (Array.isArray(item.images) && item.images[0]) || 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&auto=format&fit=crop&q=80';

    const servicesList = Array.isArray(item.services) ? item.services : 
        (typeof item.services === 'string' ? item.services.split('\n').map(s => s.trim()) : []);

    return (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col group">
            
            {/* Cover Image & Badges */}
            <div className="relative h-48 bg-gray-100 overflow-hidden">
                <img 
                    src={mainImage} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30"></div>

                {/* Top Badges */}
                <div className="absolute top-3 left-3 right-3 flex justify-between items-center">
                    <span className="bg-[#0E7C7B] text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                        ডায়াগনস্টিক সেন্টার
                    </span>
                    {item.isVerified && (
                        <span className="bg-teal-500 text-white p-1 rounded-full shadow" title="স্মার্ট সিটি যাচাইকৃত">
                            <FiCheckCircle className="w-3.5 h-3.5" />
                        </span>
                    )}
                </div>

                {/* Timing Bottom */}
                <div className="absolute bottom-3 left-3 right-3 text-white">
                    <p className="text-[10px] text-gray-200 uppercase font-semibold">সময়সূচী</p>
                    <p className="text-sm font-bold text-teal-300 drop-shadow">{item.openingTime || '07:00 AM'} - {item.closingTime || '11:00 PM'}</p>
                </div>
            </div>

            {/* Content Body */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-[#0E7C7B] transition-colors line-clamp-1">
                        {item.name}
                    </h3>
                    <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                        <FiMapPin className="w-3.5 h-3.5 text-[#0E7C7B] flex-shrink-0" />
                        <span className="line-clamp-1">{item.address || item.area || 'দিনাজপুর'}</span>
                    </p>
                    {item.description && (
                        <p className="text-xs text-gray-600 mt-2 line-clamp-2 leading-relaxed">
                            {item.description}
                        </p>
                    )}
                </div>

                {/* Badges Bar */}
                <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-100 text-[11px]">
                    {item.homeSampleCollection && (
                        <span className="bg-teal-50 text-[#0E7C7B] px-2 py-0.5 rounded font-medium flex items-center gap-1">
                            <FiHome className="w-3 h-3" /> স্যাম্পল হোম
                        </span>
                    )}
                    {item.onlineReport && (
                        <span className="bg-teal-50 text-[#0E7C7B] px-2 py-0.5 rounded font-medium flex items-center gap-1">
                            <FiFileText className="w-3 h-3" /> ই-রিপোর্ট
                        </span>
                    )}
                    {item.ambulance && (
                        <span className="bg-teal-50 text-[#0E7C7B] px-2 py-0.5 rounded font-medium flex items-center gap-1">
                            <FiTruck className="w-3 h-3" /> এম্বুলেন্স
                        </span>
                    )}
                </div>

                {/* Actions Footer */}
                <div className="pt-2 border-t border-gray-100 flex items-center justify-between gap-2">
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
        </div>
    );
};

export default DiagnosticCenterCard;
