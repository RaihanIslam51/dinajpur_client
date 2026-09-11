'use client';
/**
 * ShoppingStore / Product Detail Modal Component
 * Enforces strict 3-color palette (#FFFFFF, #111111, #0E7C7B)
 */
import React, { useState } from 'react';
import { FiX, FiMapPin, FiPhone, FiMail, FiGlobe, FiClock, FiCheckCircle, FiStar, FiShoppingBag, FiCreditCard, FiExternalLink, FiShare2 } from 'react-icons/fi';

export const ProductDetailModal = ({ isOpen, onClose, store }) => {
    const [selectedImage, setSelectedImage] = useState(0);

    if (!isOpen || !store) return null;

    const isFeatured = store.isFeatured || store.featured;
    const isVerified = store.isVerified !== false;

    // Combine cover and images for gallery
    const galleryImages = [
        store.coverImage || store.logo || 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=80',
        ...(Array.isArray(store.images) ? store.images : [])
    ].filter(Boolean);

    const handleShare = () => {
        if (navigator.share) {
            navigator.share({
                title: store.name || 'Shopping Store',
                text: `${store.name} - ${store.description || ''}`,
                url: window.location.href,
            }).catch(() => {});
        } else {
            navigator.clipboard?.writeText(window.location.href);
            alert('লিংক কপি করা হয়েছে!');
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
            <div className="bg-white border border-gray-200 rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl my-8 relative flex flex-col max-h-[90vh]">
                
                {/* Header Banner & Close Button */}
                <div className="relative h-64 bg-gray-100 shrink-0">
                    <img 
                        src={galleryImages[selectedImage] || galleryImages[0]} 
                        alt={store.name || 'Store Detail Image'} 
                        className="w-full h-full object-cover"
                        onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=80'; }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />
                    
                    {/* Top Action Bar */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                        <div className="flex items-center gap-2">
                            <span className="bg-white text-[#111111] text-xs font-bold px-3 py-1 rounded-full shadow">
                                {store.category || 'কেনাকাটা'}
                            </span>
                            {isVerified && (
                                <span className="bg-[#111111] text-white text-xs font-medium px-2.5 py-1 rounded-full flex items-center gap-1 border border-white/20">
                                    <FiCheckCircle className="text-[#0E7C7B]" /> ভেরিফাইড
                                </span>
                            )}
                            {isFeatured && (
                                <span className="bg-[#0E7C7B] text-white text-xs font-medium px-2.5 py-1 rounded-full flex items-center gap-1">
                                    <FiStar /> স্পেশাল
                                </span>
                            )}
                        </div>

                        <div className="flex items-center gap-2">
                            <button
                                onClick={handleShare}
                                className="w-9 h-9 bg-white/90 text-[#111111] hover:bg-white rounded-full flex items-center justify-center transition-colors shadow"
                                title="শেয়ার করুন"
                            >
                                <FiShare2 />
                            </button>
                            <button
                                onClick={onClose}
                                className="w-9 h-9 bg-white/90 text-[#111111] hover:bg-white hover:text-[#0E7C7B] rounded-full flex items-center justify-center transition-colors shadow"
                                title="বন্ধ করুন"
                            >
                                <FiX className="text-xl" />
                            </button>
                        </div>
                    </div>

                    {/* Store Title Bar inside banner */}
                    <div className="absolute bottom-4 left-4 right-4 flex items-end gap-4">
                        <img 
                            src={store.logo || store.coverImage || 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=300&q=80'} 
                            alt={store.name}
                            className="w-20 h-20 rounded-xl border-2 border-white object-cover bg-white shadow-lg shrink-0"
                            onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=300&q=80'; }}
                        />
                        <div className="text-white">
                            <h2 className="text-2xl font-extrabold leading-tight text-white drop-shadow">
                                {store.name || 'দিনাজপুর শপিং মল'}
                            </h2>
                            <p className="text-xs text-white/90 flex items-center gap-1 mt-1 drop-shadow">
                                <FiMapPin className="text-[#0E7C7B]" /> {store.address || store.area || 'দিনাজপুর সদর'}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Gallery Thumbnails if multiple images exist */}
                {galleryImages.length > 1 && (
                    <div className="flex gap-2 p-3 bg-gray-50 border-b border-gray-200 overflow-x-auto">
                        {galleryImages.map((img, idx) => (
                            <button
                                key={idx}
                                onClick={() => setSelectedImage(idx)}
                                className={`w-14 h-14 rounded-lg overflow-hidden border-2 shrink-0 transition-all ${selectedImage === idx ? 'border-[#0E7C7B] ring-2 ring-[#0E7C7B]/30' : 'border-transparent opacity-70 hover:opacity-100'}`}
                            >
                                <img src={img} alt={`Gallery ${idx}`} className="w-full h-full object-cover" />
                            </button>
                        ))}
                    </div>
                )}

                {/* Modal Body Content */}
                <div className="p-6 space-y-6 overflow-y-auto flex-1 text-[#111111]">
                    {/* Description */}
                    <div>
                        <h3 className="text-sm font-bold text-[#111111] uppercase tracking-wider mb-2 border-l-4 border-[#0E7C7B] pl-2.5">
                            প্রতিষ্ঠান সম্পর্কে
                        </h3>
                        <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line bg-gray-50 p-4 rounded-xl border border-gray-100">
                            {store.description || 'এই প্রতিষ্ঠানের কোনো বিবরণ যোগ করা হয়নি।'}
                        </p>
                    </div>

                    {/* Opening & Closing Hours */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="bg-white p-4 rounded-xl border border-gray-200 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-[#0E7C7B]/10 text-[#0E7C7B] flex items-center justify-center text-xl shrink-0">
                                <FiClock />
                            </div>
                            <div>
                                <p className="text-xs text-gray-500 font-medium">খোলার সময়সূচী</p>
                                <p className="text-sm font-bold text-[#111111]">
                                    {store.openingTime || '10:00 AM'} - {store.closingTime || '09:30 PM'}
                                </p>
                            </div>
                        </div>

                        <div className="bg-white p-4 rounded-xl border border-gray-200 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-[#0E7C7B]/10 text-[#0E7C7B] flex items-center justify-center text-xl shrink-0">
                                <FiCreditCard />
                            </div>
                            <div>
                                <p className="text-xs text-gray-500 font-medium">পেমেন্ট মেথড</p>
                                <p className="text-sm font-bold text-[#111111]">
                                    {Array.isArray(store.paymentMethods) && store.paymentMethods.length > 0
                                        ? store.paymentMethods.join(', ')
                                        : 'ক্যাশ, বিকাশ, নগদ'}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Products Catalog List */}
                    {store.products && store.products.length > 0 && (
                        <div>
                            <h3 className="text-sm font-bold text-[#111111] uppercase tracking-wider mb-3 border-l-4 border-[#0E7C7B] pl-2.5">
                                প্রধান পণ্য ও কালেকশন
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                {store.products.map((item, idx) => (
                                    <div key={idx} className="flex items-center gap-2 p-3 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold text-[#111111]">
                                        <span className="w-2 h-2 rounded-full bg-[#0E7C7B]" />
                                        <span>{typeof item === 'object' ? item.name || JSON.stringify(item) : item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Services / Facilities */}
                    {store.services && store.services.length > 0 && (
                        <div>
                            <h3 className="text-sm font-bold text-[#111111] uppercase tracking-wider mb-3 border-l-4 border-[#0E7C7B] pl-2.5">
                                বিশেষ সুবিধাসমূহ
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {store.services.map((srv, idx) => (
                                    <span key={idx} className="bg-[#0E7C7B]/10 text-[#0E7C7B] border border-[#0E7C7B]/20 text-xs font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1.5">
                                        <FiCheckCircle className="text-xs" /> {srv}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Contact & Address Section */}
                    <div className="bg-gray-50 p-5 rounded-2xl border border-gray-200 space-y-3">
                        <h3 className="text-sm font-bold text-[#111111] uppercase tracking-wider border-b border-gray-200 pb-2">
                            যোগাযোগ ও ঠিকানা
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-gray-800">
                            <div className="flex items-start gap-2">
                                <FiMapPin className="text-[#0E7C7B] text-base shrink-0 mt-0.5" />
                                <div>
                                    <p className="font-bold text-[#111111]">পূর্ণাঙ্গ ঠিকানা:</p>
                                    <p>{store.address || store.area || 'দিনাজপুর সদর'}</p>
                                </div>
                            </div>
                            {store.phone && (
                                <div className="flex items-start gap-2">
                                    <FiPhone className="text-[#0E7C7B] text-base shrink-0 mt-0.5" />
                                    <div>
                                        <p className="font-bold text-[#111111]">ফোন নম্বর:</p>
                                        <a href={`tel:${store.phone}`} className="text-[#0E7C7B] font-bold hover:underline">
                                            {store.phone}
                                        </a>
                                    </div>
                                </div>
                            )}
                            {store.email && (
                                <div className="flex items-start gap-2">
                                    <FiMail className="text-[#0E7C7B] text-base shrink-0 mt-0.5" />
                                    <div>
                                        <p className="font-bold text-[#111111]">ইমেইল:</p>
                                        <a href={`mailto:${store.email}`} className="text-[#0E7C7B] hover:underline">
                                            {store.email}
                                        </a>
                                    </div>
                                </div>
                            )}
                            {store.website && (
                                <div className="flex items-start gap-2">
                                    <FiGlobe className="text-[#0E7C7B] text-base shrink-0 mt-0.5" />
                                    <div>
                                        <p className="font-bold text-[#111111]">ওয়েবসাইট / ফেসবুক:</p>
                                        <a href={store.website} target="_blank" rel="noopener noreferrer" className="text-[#0E7C7B] hover:underline break-all">
                                            {store.website}
                                        </a>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Footer Action Buttons */}
                <div className="p-4 bg-gray-50 border-t border-gray-200 flex flex-wrap items-center justify-between gap-3 shrink-0">
                    {store.location ? (
                        <a
                            href={store.location}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2.5 bg-white text-[#111111] border border-gray-300 hover:border-[#0E7C7B] hover:text-[#0E7C7B] rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5 shadow-sm"
                        >
                            <FiMapPin className="text-[#0E7C7B]" /> গুগল ম্যাপে দেখুন <FiExternalLink />
                        </a>
                    ) : <div />}

                    <div className="flex items-center gap-3 w-full sm:w-auto">
                        <button
                            onClick={onClose}
                            className="flex-1 sm:flex-none px-5 py-2.5 bg-white text-[#111111] border border-gray-300 hover:bg-gray-100 rounded-xl text-xs font-semibold transition-colors"
                        >
                            বন্ধ করুন
                        </button>
                        {store.phone && (
                            <a
                                href={`tel:${store.phone}`}
                                className="flex-1 sm:flex-none px-6 py-2.5 bg-[#0E7C7B] text-white hover:bg-[#0E7C7B]/90 rounded-xl text-xs font-bold transition-all shadow flex items-center justify-center gap-2"
                            >
                                <FiPhone /> সরাসরি কল করুন
                            </a>
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ProductDetailModal;
