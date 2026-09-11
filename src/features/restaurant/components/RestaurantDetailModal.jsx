import React from 'react';
import { 
    FiX, FiPhone, FiMail, FiGlobe, FiMapPin, FiStar, FiCheckCircle, 
    FiClock, FiCoffee, FiShoppingBag, FiTruck, FiDollarSign, FiCheck, 
    FiCreditCard, FiCrosshair
} from 'react-icons/fi';

export const RestaurantDetailModal = ({ item, isOpen, onClose }) => {
    if (!isOpen || !item) return null;

    const cuisineList = Array.isArray(item.cuisineType) ? item.cuisineType : 
        (typeof item.cuisineType === 'string' ? item.cuisineType.split(',').map(s => s.trim()) : []);

    const menuList = Array.isArray(item.menu) ? item.menu : 
        (typeof item.menu === 'string' ? item.menu.split('\n').map(s => s.trim()) : []);

    const facilitiesList = Array.isArray(item.facilities) ? item.facilities : 
        (typeof item.facilities === 'string' ? item.facilities.split('\n').map(s => s.trim()) : []);

    const paymentList = Array.isArray(item.paymentMethods) ? item.paymentMethods : 
        (typeof item.paymentMethods === 'string' ? item.paymentMethods.split(',').map(s => s.trim()) : []);

    const imagesList = Array.isArray(item.images) ? item.images : [];

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white border border-[#0E7C7B]/20 w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
                
                {/* Header Banner */}
                <div className="relative h-64 bg-gray-900 text-white overflow-hidden">
                    <img 
                        src={item.coverImage || item.logo || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1000&auto=format&fit=crop&q=80'} 
                        alt={item.name} 
                        className="w-full h-full object-cover opacity-60"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-between p-6">
                        <div className="flex justify-between items-start">
                            <div className="flex flex-wrap gap-2">
                                {cuisineList.map((c, idx) => (
                                    <span key={idx} className="bg-[#0E7C7B] text-white px-3 py-1 rounded-full text-xs font-bold shadow">
                                        {c}
                                    </span>
                                ))}
                                {item.isFeatured && (
                                    <span className="bg-amber-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow">
                                        ফিচার্ড
                                    </span>
                                )}
                            </div>
                            <button
                                onClick={onClose}
                                className="p-2 bg-black/50 hover:bg-black/80 text-white rounded-full transition-colors"
                            >
                                <FiX className="w-6 h-6" />
                            </button>
                        </div>

                        <div className="flex items-end gap-4">
                            {item.logo && (
                                <img 
                                    src={item.logo} 
                                    alt="Logo" 
                                    className="w-20 h-20 rounded-2xl object-cover border-2 border-white shadow-xl bg-white hidden sm:block"
                                />
                            )}
                            <div className="flex-1">
                                <div className="flex items-center gap-2">
                                    <h2 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
                                        {item.name}
                                    </h2>
                                    {item.isVerified && (
                                        <FiCheckCircle className="w-6 h-6 text-teal-400 flex-shrink-0" title="স্মার্ট সিটি যাচাইকৃত" />
                                    )}
                                </div>
                                <p className="text-teal-200 text-sm flex items-center gap-1 mt-1">
                                    <FiMapPin className="w-4 h-4 text-teal-300" />
                                    <span>{item.address || item.area || 'দিনাজপুর'}</span>
                                </p>
                            </div>
                            <div className="text-right hidden sm:block">
                                <div className="flex items-center gap-1 bg-amber-400 text-black font-extrabold text-sm px-3 py-1 rounded-lg shadow">
                                    <FiStar className="fill-current" />
                                    <span>{item.rating || 4.6} / 5.0</span>
                                </div>
                                <p className="text-[11px] text-gray-300 mt-1">({item.totalReviews || 120}+ রিভিউ)</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Content Body */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6 text-gray-800">
                    
                    {/* Action Bar */}
                    <div className="flex flex-wrap gap-3 p-4 bg-teal-50/50 rounded-xl border border-teal-100 items-center justify-between">
                        <div className="flex items-center gap-2 text-sm font-semibold text-[#0E7C7B]">
                            <FiDollarSign className="w-5 h-5" />
                            <span>মূল্য সীমা: <strong className="text-gray-900 text-base">{item.priceRange || '৳১৫০ - ৳১০০০'}</strong></span>
                        </div>

                        <div className="flex items-center gap-3">
                            {item.phone && (
                                <a 
                                    href={`tel:${item.phone}`}
                                    className="px-5 py-2.5 bg-[#0E7C7B] text-white rounded-xl hover:bg-[#095756] transition-colors font-bold text-sm flex items-center gap-2 shadow"
                                >
                                    <FiPhone className="w-4 h-4" />
                                    <span>অর্ডার বা বুকিংয়ের জন্য কল করুন</span>
                                </a>
                            )}
                            {item.website && (
                                <a 
                                    href={item.website}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-4 py-2.5 border border-[#0E7C7B] text-[#0E7C7B] hover:bg-teal-50 rounded-xl transition-colors font-semibold text-sm flex items-center gap-2"
                                >
                                    <FiGlobe className="w-4 h-4" />
                                    <span>অনলাইন পেজ</span>
                                </a>
                            )}
                        </div>
                    </div>

                    {/* Service Badges */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                        <div className={`p-3 rounded-xl border text-xs font-semibold ${item.deliveryAvailable ? 'bg-teal-50 border-teal-200 text-[#0E7C7B]' : 'bg-gray-50 border-gray-200 text-gray-400'}`}>
                            <FiTruck className="w-5 h-5 mx-auto mb-1" />
                            <span>{item.deliveryAvailable ? 'হোম ডেলিভারি উপলব্ধ' : 'ডেলিভারি নেই'}</span>
                        </div>
                        <div className={`p-3 rounded-xl border text-xs font-semibold ${item.takeaway ? 'bg-teal-50 border-teal-200 text-[#0E7C7B]' : 'bg-gray-50 border-gray-200 text-gray-400'}`}>
                            <FiShoppingBag className="w-5 h-5 mx-auto mb-1" />
                            <span>{item.takeaway ? 'টেক-অ্যাওয়ে সুবিধা' : 'টেক-অ্যাওয়ে নেই'}</span>
                        </div>
                        <div className={`p-3 rounded-xl border text-xs font-semibold ${item.reservationAvailable ? 'bg-teal-50 border-teal-200 text-[#0E7C7B]' : 'bg-gray-50 border-gray-200 text-gray-400'}`}>
                            <FiCoffee className="w-5 h-5 mx-auto mb-1" />
                            <span>{item.reservationAvailable ? 'টেবিল বুকিং গ্রহণযোগ্য' : 'সরাসরি ডাইনিং'}</span>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-xl border border-gray-200 text-xs font-semibold text-gray-700">
                            <FiClock className="w-5 h-5 mx-auto mb-1 text-[#0E7C7B]" />
                            <span>{item.openingTime || '10:00 AM'} - {item.closingTime || '10:30 PM'}</span>
                        </div>
                    </div>

                    {/* Description */}
                    <div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2 border-b pb-1">বিবরণী ও বিশেষত্ব</h3>
                        <p className="text-gray-700 leading-relaxed whitespace-pre-line text-sm">
                            {item.description || 'রেস্টুরেন্টটির বিষয়ে কোন নির্দিষ্ট বিবরণ প্রদান করা হয়নি।'}
                        </p>
                    </div>

                    {/* Special Menu & Facilities Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Menu List */}
                        <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                            <h4 className="text-base font-bold text-[#0E7C7B] mb-3 flex items-center gap-2">
                                <FiCoffee className="w-5 h-5" />
                                <span>বিশেষ খাবারের মেনু (Special Menu)</span>
                            </h4>
                            {menuList.length > 0 ? (
                                <ul className="space-y-2 text-sm text-gray-800">
                                    {menuList.map((m, idx) => (
                                        <li key={idx} className="flex items-center gap-2 bg-white p-2.5 rounded-lg border border-gray-200 shadow-sm">
                                            <span className="w-2 h-2 rounded-full bg-[#0E7C7B]"></span>
                                            <span className="font-medium">{m}</span>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="text-xs text-gray-500">আলাদা কোন মেনু তালিকা দেওয়া হয়নি</p>
                            )}
                        </div>

                        {/* Facilities & Payment List */}
                        <div className="space-y-4">
                            <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                                <h4 className="text-base font-bold text-[#0E7C7B] mb-3 flex items-center gap-2">
                                    <FiCheck className="w-5 h-5" />
                                    <span>সুবিধাসমূহ (Facilities)</span>
                                </h4>
                                {facilitiesList.length > 0 ? (
                                    <div className="flex flex-wrap gap-2">
                                        {facilitiesList.map((f, idx) => (
                                            <span key={idx} className="bg-white px-3 py-1.5 rounded-lg border border-teal-200 text-xs font-semibold text-gray-800 shadow-sm flex items-center gap-1.5">
                                                <FiCheck className="w-3.5 h-3.5 text-[#0E7C7B]" />
                                                {f}
                                            </span>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-xs text-gray-500">কোন আলাদা সুবিধা উল্লিখিত নেই</p>
                                )}
                            </div>

                            {/* Payment Methods */}
                            <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                                <h4 className="text-sm font-bold text-gray-900 mb-2 flex items-center gap-2">
                                    <FiCreditCard className="w-4 h-4 text-[#0E7C7B]" />
                                    <span>পেমেন্ট মাধ্যমসমূহ (Payment Methods)</span>
                                </h4>
                                <div className="flex flex-wrap gap-2">
                                    {paymentList.map((p, idx) => (
                                        <span key={idx} className="bg-teal-50 text-[#0E7C7B] px-3 py-1 rounded-lg text-xs font-bold border border-teal-100">
                                            {p}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Details Grid */}
                    <div className="space-y-3 bg-gray-50 p-4 rounded-xl border border-gray-200">
                        <h4 className="text-sm font-bold text-gray-900">যোগাযোগের ঠিকানা</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                            <div className="flex items-center gap-3">
                                <FiMapPin className="w-5 h-5 text-[#0E7C7B] flex-shrink-0" />
                                <div>
                                    <p className="text-xs text-gray-500">ঠিকানা</p>
                                    <p className="font-semibold text-gray-800">{item.address}</p>
                                </div>
                            </div>
                            {item.phone && (
                                <div className="flex items-center gap-3">
                                    <FiPhone className="w-5 h-5 text-[#0E7C7B] flex-shrink-0" />
                                    <div>
                                        <p className="text-xs text-gray-500">ফোন নম্বর</p>
                                        <a href={`tel:${item.phone}`} className="font-semibold text-[#0E7C7B] hover:underline">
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
                            {item.location && (
                                <div className="flex items-center gap-3">
                                    <FiCrosshair className="w-5 h-5 text-[#0E7C7B] flex-shrink-0" />
                                    <div>
                                        <p className="text-xs text-gray-500">ম্যাপ অবস্থান</p>
                                        <p className="font-semibold text-gray-800">{item.location}</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Gallery Images */}
                    {imagesList.length > 0 && (
                        <div>
                            <h3 className="text-lg font-bold text-gray-900 mb-3 border-b pb-1">ছবি গ্যালারি</h3>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                {imagesList.map((imgUrl, idx) => (
                                    <div key={idx} className="h-32 rounded-xl overflow-hidden border border-gray-200 bg-gray-100">
                                        <img 
                                            src={imgUrl} 
                                            alt={`Gallery ${idx + 1}`} 
                                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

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

export default RestaurantDetailModal;
