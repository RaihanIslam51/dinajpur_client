import React from 'react';
import { 
    FiX, FiPhone, FiMail, FiGlobe, FiMapPin, FiStar, FiCheckCircle, 
    FiClock, FiWifi, FiCoffee, FiTruck, FiDollarSign, FiCheck, FiCrosshair,
    FiUserCheck, FiHeart, FiExternalLink
} from 'react-icons/fi';

export const HotelDetailModal = ({ item, isOpen, onClose }) => {
    if (!isOpen || !item) return null;

    const roomsList = Array.isArray(item.rooms) ? item.rooms : 
        (typeof item.rooms === 'string' ? item.rooms.split(',').map(s => s.trim()) : []);

    const amenitiesList = Array.isArray(item.amenities) ? item.amenities : 
        (typeof item.amenities === 'string' ? item.amenities.split(',').map(s => s.trim()) : []);

    const imagesList = Array.isArray(item.images) ? item.images : [];
    const reviewsList = Array.isArray(item.reviews) ? item.reviews : [];

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white border border-[#0E7C7B]/20 w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
                
                {/* Header Banner */}
                <div className="relative h-64 bg-gray-900 text-white overflow-hidden">
                    <img 
                        src={item.coverImage || item.logo || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1000&auto=format&fit=crop&q=80'} 
                        alt={item.name} 
                        className="w-full h-full object-cover opacity-60"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-between p-6">
                        <div className="flex justify-between items-start">
                            <div className="flex gap-2">
                                <span className="bg-[#0E7C7B] text-white px-3 py-1 rounded-full text-xs font-bold shadow">
                                    {item.hotelType || 'আবাসিক হোটেল'}
                                </span>
                                {item.starRating && (
                                    <span className="bg-yellow-500 text-black px-3 py-1 rounded-full text-xs font-bold shadow flex items-center gap-1">
                                        <FiStar className="w-3.5 h-3.5 fill-current" />
                                        {item.starRating}
                                    </span>
                                )}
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
                                        <FiCheckCircle className="w-6 h-6 text-teal-400 flex-shrink-0" title="স্মার্ট সিটি কর্তৃক নিবন্ধিত ও যাচাইকৃত" />
                                    )}
                                </div>
                                <p className="text-teal-200 text-sm flex items-center gap-1 mt-1">
                                    <FiMapPin className="w-4 h-4 text-teal-300" />
                                    <span>{item.address || item.area || 'দিনাজপুর'}</span>
                                </p>
                            </div>
                            <div className="text-right hidden sm:block">
                                <p className="text-xs text-gray-300">ভাড়ার সীমা</p>
                                <p className="text-xl font-extrabold text-teal-300">{item.priceRange || '৳১০০০ - ৳৩০০০'}</p>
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
                            <span>ভাড়ার সীমা: <strong className="text-gray-900 text-base">{item.priceRange || 'অনির্ধারিত'}</strong></span>
                        </div>

                        <div className="flex items-center gap-3">
                            {item.phone && (
                                <a 
                                    href={`tel:${item.phone}`}
                                    className="px-5 py-2.5 bg-[#0E7C7B] text-white rounded-xl hover:bg-[#095756] transition-colors font-bold text-sm flex items-center gap-2 shadow"
                                >
                                    <FiPhone className="w-4 h-4" />
                                    <span>কল করে রুম বুক করুন</span>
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
                                    <span>ওয়েবসাইট</span>
                                </a>
                            )}
                        </div>
                    </div>

                    {/* Quick Features Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
                        <div className={`p-3 rounded-xl border text-xs font-semibold ${item.wifi ? 'bg-teal-50 border-teal-200 text-[#0E7C7B]' : 'bg-gray-50 border-gray-200 text-gray-400'}`}>
                            <FiWifi className="w-5 h-5 mx-auto mb-1" />
                            <span>{item.wifi ? 'ফ্রি ওয়াই-ফাই' : 'ওয়াই-ফাই নেই'}</span>
                        </div>
                        <div className={`p-3 rounded-xl border text-xs font-semibold ${item.parking ? 'bg-teal-50 border-teal-200 text-[#0E7C7B]' : 'bg-gray-50 border-gray-200 text-gray-400'}`}>
                            <FiTruck className="w-5 h-5 mx-auto mb-1" />
                            <span>{item.parking ? 'পার্কিং সুবিধা' : 'পার্কিং নেই'}</span>
                        </div>
                        <div className={`p-3 rounded-xl border text-xs font-semibold ${item.restaurantAvailable ? 'bg-teal-50 border-teal-200 text-[#0E7C7B]' : 'bg-gray-50 border-gray-200 text-gray-400'}`}>
                            <FiCoffee className="w-5 h-5 mx-auto mb-1" />
                            <span>{item.restaurantAvailable ? 'নিজস্ব রেস্টুরেন্ট' : 'রেস্টুরেন্ট নেই'}</span>
                        </div>
                        <div className={`p-3 rounded-xl border text-xs font-semibold ${item.breakfast ? 'bg-teal-50 border-teal-200 text-[#0E7C7B]' : 'bg-gray-50 border-gray-200 text-gray-400'}`}>
                            <FiCoffee className="w-5 h-5 mx-auto mb-1" />
                            <span>{item.breakfast ? 'ফ্রি ব্রেকফাস্ট' : 'ব্রেকফাস্ট আলাদা'}</span>
                        </div>
                        <div className={`p-3 rounded-xl border text-xs font-semibold ${item.bookingAvailable ? 'bg-teal-50 border-teal-200 text-[#0E7C7B]' : 'bg-gray-50 border-gray-200 text-gray-400'}`}>
                            <FiUserCheck className="w-5 h-5 mx-auto mb-1" />
                            <span>{item.bookingAvailable ? 'অগ্রিম বুকিং গ্রহণযোগ্য' : 'সরাসরি চেক-ইন'}</span>
                        </div>
                    </div>

                    {/* Description */}
                    <div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2 border-b pb-1">বিবরণী ও নিয়মাবলী</h3>
                        <p className="text-gray-700 leading-relaxed whitespace-pre-line text-sm">
                            {item.description || 'হোটেলটির বিষয়ে কোনো নির্দিষ্ট বিবরণ প্রদান করা হয়নি।'}
                        </p>
                    </div>

                    {/* Rooms & Amenities Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Rooms List */}
                        <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                            <h4 className="text-base font-bold text-[#0E7C7B] mb-3 flex items-center gap-2">
                                <FiDollarSign className="w-5 h-5" />
                                <span>রুমের ধরণ ও ভাড়ার বিবরণ</span>
                            </h4>
                            {roomsList.length > 0 ? (
                                <ul className="space-y-2 text-sm text-gray-800">
                                    {roomsList.map((room, idx) => (
                                        <li key={idx} className="flex items-center gap-2 bg-white p-2.5 rounded-lg border border-gray-200 shadow-sm">
                                            <span className="w-2 h-2 rounded-full bg-[#0E7C7B]"></span>
                                            <span className="font-medium">{room}</span>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="text-xs text-gray-500">কোন নির্দিষ্ট রুম তালিকা পাওয়া যায়নি</p>
                            )}
                        </div>

                        {/* Amenities List */}
                        <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                            <h4 className="text-base font-bold text-[#0E7C7B] mb-3 flex items-center gap-2">
                                <FiCheck className="w-5 h-5" />
                                <span>হোটেলের সুবিধাসমূহ (Amenities)</span>
                            </h4>
                            {amenitiesList.length > 0 ? (
                                <div className="flex flex-wrap gap-2">
                                    {amenitiesList.map((amenity, idx) => (
                                        <span key={idx} className="bg-white px-3 py-1.5 rounded-lg border border-teal-200 text-xs font-semibold text-gray-800 shadow-sm flex items-center gap-1.5">
                                            <FiCheck className="w-3.5 h-3.5 text-[#0E7C7B]" />
                                            {amenity}
                                        </span>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-xs text-gray-500">কোন আলাদা সুবিধা উল্লিখিত নেই</p>
                            )}
                        </div>
                    </div>

                    {/* Policy & Timings */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-gray-50 rounded-xl border border-gray-200 text-center">
                        <div>
                            <p className="text-xs font-bold text-gray-500 uppercase">চেক-ইন সময়</p>
                            <p className="text-base font-extrabold text-[#0E7C7B] mt-0.5">{item.checkInTime || '12:00 PM'}</p>
                        </div>
                        <div>
                            <p className="text-xs font-bold text-gray-500 uppercase">চেক-আউট সময়</p>
                            <p className="text-base font-extrabold text-[#0E7C7B] mt-0.5">{item.checkOutTime || '11:00 AM'}</p>
                        </div>
                        <div>
                            <p className="text-xs font-bold text-gray-500 uppercase">ইউজার রেটিং</p>
                            <p className="text-base font-extrabold text-amber-500 mt-0.5 flex items-center justify-center gap-1">
                                <FiStar className="w-4 h-4 fill-current" />
                                {item.rating || 4.5} / 5.0
                            </p>
                        </div>
                        <div>
                            <p className="text-xs font-bold text-gray-500 uppercase">অবস্থান / এলাকা</p>
                            <p className="text-base font-extrabold text-gray-800 mt-0.5">{item.area || item.location || 'দিনাজপুর'}</p>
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

                    {/* Reviews */}
                    {reviewsList.length > 0 && (
                        <div>
                            <h3 className="text-lg font-bold text-gray-900 mb-3 border-b pb-1">অতিথিদের রিভিউ</h3>
                            <div className="space-y-2">
                                {reviewsList.map((rev, idx) => (
                                    <div key={idx} className="p-3 bg-teal-50/40 rounded-xl border border-teal-100 text-sm text-gray-800 italic">
                                        "{rev}"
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

export default HotelDetailModal;
