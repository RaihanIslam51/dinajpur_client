/**
 * ShoppingStore / Product Card Component
 * Enforces strict 3-color palette (#FFFFFF background, #111111 text, #0E7C7B accent)
 */
import React from 'react';
import { FiShoppingBag, FiMapPin, FiPhone, FiClock, FiCheckCircle, FiExternalLink, FiEye, FiEdit, FiTrash2, FiStar, FiCreditCard } from 'react-icons/fi';

export const ProductCard = ({ item, onViewDetails, onEdit, onDelete, viewMode = 'grid' }) => {
    const isFeatured = item.isFeatured || item.featured;
    const isVerified = item.isVerified !== false;

    if (viewMode === 'list') {
        return (
            <div className={`bg-white border ${isFeatured ? 'border-[#0E7C7B] shadow-md' : 'border-gray-200'} rounded-xl p-5 hover:shadow-lg transition-all duration-200 flex flex-col md:flex-row md:items-center justify-between gap-4`}>
                <div className="flex items-start gap-4 flex-1">
                    <img 
                        src={item.logo || item.coverImage || 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=300&q=80'} 
                        alt={item.name || 'Store Logo'} 
                        className="w-16 h-16 rounded-lg object-cover border border-gray-200 shrink-0 bg-white"
                        onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=300&q=80'; }}
                    />
                    <div className="space-y-1.5 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="bg-[#0E7C7B]/10 text-[#0E7C7B] text-xs font-semibold px-2.5 py-0.5 rounded-full border border-[#0E7C7B]/20">
                                {item.category || 'কেনাকাটা'}
                            </span>
                            {isVerified && (
                                <span className="bg-[#111111] text-white text-[11px] font-medium px-2 py-0.5 rounded flex items-center gap-1">
                                    <FiCheckCircle className="text-white text-xs" /> ভেরিফাইড
                                </span>
                            )}
                            {isFeatured && (
                                <span className="bg-[#0E7C7B] text-white text-[11px] font-medium px-2 py-0.5 rounded flex items-center gap-1">
                                    <FiStar className="text-white text-xs" /> স্পেশাল
                                </span>
                            )}
                        </div>
                        <h3 className="text-lg font-bold text-[#111111] hover:text-[#0E7C7B] transition-colors cursor-pointer" onClick={() => onViewDetails(item)}>
                            {item.name || item.shopName || 'দিনাজপুর শপিং মল'}
                        </h3>
                        <p className="text-xs text-gray-600 line-clamp-1">
                            {item.description || 'দিনাজপুর শহরের নির্ভরযোগ্য কেনাকাটার প্রতিষ্ঠান।'}
                        </p>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-700 pt-1">
                            <span className="flex items-center gap-1">
                                <FiMapPin className="text-[#0E7C7B]" /> {item.area || 'দিনাজপুর সদর'}
                            </span>
                            {(item.openingTime || item.closingTime) && (
                                <span className="flex items-center gap-1">
                                    <FiClock className="text-[#0E7C7B]" /> {item.openingTime || '10:00 AM'} - {item.closingTime || '09:30 PM'}
                                </span>
                            )}
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-2 pt-3 md:pt-0 border-t md:border-t-0 border-gray-100 shrink-0">
                    <button
                        onClick={() => onViewDetails(item)}
                        className="flex-1 md:flex-none px-4 py-2 bg-white text-[#0E7C7B] border border-[#0E7C7B] hover:bg-[#0E7C7B] hover:text-white rounded-lg text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
                    >
                        <FiEye /> বিবরণ
                    </button>
                    {item.phone && (
                        <a
                            href={`tel:${item.phone}`}
                            className="px-4 py-2 bg-[#0E7C7B] text-white hover:bg-[#0E7C7B]/90 rounded-lg text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
                        >
                            <FiPhone /> কল করুন
                        </a>
                    )}
                    {onEdit && (
                        <button
                            onClick={() => onEdit(item)}
                            className="p-2 text-gray-600 hover:text-[#0E7C7B] hover:bg-gray-100 rounded-lg transition-colors"
                            title="সম্পাদনা"
                        >
                            <FiEdit />
                        </button>
                    )}
                    {onDelete && (
                        <button
                            onClick={() => onDelete(item)}
                            className="p-2 text-gray-600 hover:text-red-600 hover:bg-gray-100 rounded-lg transition-colors"
                            title="মুছে ফেলুন"
                        >
                            <FiTrash2 />
                        </button>
                    )}
                </div>
            </div>
        );
    }

    return (
        <div className={`bg-white border ${isFeatured ? 'border-[#0E7C7B] ring-1 ring-[#0E7C7B]/20 shadow-md' : 'border-gray-200'} rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col h-full group`}>
            {/* Header Cover Banner & Logo */}
            <div className="relative h-40 bg-gray-100 overflow-hidden">
                <img 
                    src={item.coverImage || 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=80'} 
                    alt={item.name || 'Store Banner'} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=80'; }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
                
                {/* Category & Status Badges */}
                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    <span className="bg-white text-[#111111] text-[11px] font-bold px-2.5 py-1 rounded-md shadow-sm">
                        {item.category || 'কেনাকাটা'}
                    </span>
                    {isFeatured && (
                        <span className="bg-[#0E7C7B] text-white text-[11px] font-medium px-2 py-1 rounded-md shadow-sm flex items-center gap-1">
                            <FiStar className="text-white text-xs" /> স্পেশাল
                        </span>
                    )}
                </div>

                {isVerified && (
                    <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-md text-white text-[11px] font-medium px-2.5 py-1 rounded-md flex items-center gap-1 border border-white/20">
                        <FiCheckCircle className="text-[#0E7C7B]" /> ভেরিফাইড
                    </div>
                )}

                {/* Floating Logo */}
                <div className="absolute -bottom-5 left-4">
                    <img 
                        src={item.logo || 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=300&q=80'} 
                        alt={item.name || 'Store Logo'} 
                        className="w-14 h-14 rounded-xl border-2 border-white shadow-md object-cover bg-white"
                        onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=300&q=80'; }}
                    />
                </div>
            </div>

            {/* Content Body */}
            <div className="p-5 pt-8 flex-1 flex flex-col justify-between">
                <div>
                    <h3 
                        onClick={() => onViewDetails(item)}
                        className="text-lg font-bold text-[#111111] hover:text-[#0E7C7B] transition-colors cursor-pointer line-clamp-1"
                    >
                        {item.name || item.shopName || 'দিনাজপুর শপিং মল'}
                    </h3>

                    <p className="text-xs text-gray-600 mt-2 line-clamp-2 leading-relaxed">
                        {item.description || 'দিনাজপুরের অন্যতম জনপ্রিয় ও বিশ্বস্ত কেনাকাটা শপ।'}
                    </p>

                    {/* Quick Metadata */}
                    <div className="mt-4 space-y-2 border-t border-gray-100 pt-3">
                        <div className="flex items-center text-xs text-gray-700 gap-2">
                            <FiMapPin className="text-[#0E7C7B] shrink-0" />
                            <span className="truncate">{item.address || item.area || 'দিনাজপুর সদর'}</span>
                        </div>

                        {(item.openingTime || item.closingTime) && (
                            <div className="flex items-center text-xs text-gray-700 gap-2">
                                <FiClock className="text-[#0E7C7B] shrink-0" />
                                <span>{item.openingTime || '10:00 AM'} - {item.closingTime || '09:30 PM'}</span>
                            </div>
                        )}

                        {item.paymentMethods && item.paymentMethods.length > 0 && (
                            <div className="flex items-center text-xs text-gray-700 gap-2">
                                <FiCreditCard className="text-[#0E7C7B] shrink-0" />
                                <span className="truncate">পেমেন্ট: {Array.isArray(item.paymentMethods) ? item.paymentMethods.slice(0, 3).join(', ') : item.paymentMethods}</span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-5 pt-3 border-t border-gray-100 flex items-center gap-2">
                    <button
                        onClick={() => onViewDetails(item)}
                        className="flex-1 py-2 px-3 bg-white text-[#0E7C7B] border border-[#0E7C7B] hover:bg-[#0E7C7B] hover:text-white rounded-lg text-xs font-semibold transition-all duration-200 flex items-center justify-center gap-1.5"
                    >
                        <FiEye /> ডিটেইলস
                    </button>
                    {item.phone && (
                        <a
                            href={`tel:${item.phone}`}
                            className="py-2 px-3 bg-[#0E7C7B] text-white hover:bg-[#0E7C7B]/90 rounded-lg text-xs font-semibold transition-all duration-200 flex items-center justify-center gap-1.5"
                        >
                            <FiPhone /> কল
                        </a>
                    )}
                    {onEdit && (
                        <button
                            onClick={() => onEdit(item)}
                            className="p-2 text-gray-500 hover:text-[#0E7C7B] hover:bg-gray-100 rounded-lg transition-colors"
                            title="সম্পাদনা"
                        >
                            <FiEdit />
                        </button>
                    )}
                    {onDelete && (
                        <button
                            onClick={() => onDelete(item)}
                            className="p-2 text-gray-500 hover:text-red-600 hover:bg-gray-100 rounded-lg transition-colors"
                            title="মুছে ফেলুন"
                        >
                            <FiTrash2 />
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
