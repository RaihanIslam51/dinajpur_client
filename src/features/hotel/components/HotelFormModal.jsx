'use client';
import React, { useState, useEffect } from 'react';
import { FiX, FiCheck, FiUpload, FiStar, FiHome, FiMapPin, FiPhone, FiDollarSign, FiInfo } from 'react-icons/fi';

export const HotelFormModal = ({ isOpen, onClose, onSubmit, initialData = null, isSubmitting = false }) => {
    const [activeTab, setActiveTab] = useState('basic');

    const [formData, setFormData] = useState({
        name: '',
        hotelType: 'আবাসিক হোটেল',
        starRating: 'Standard',
        priceRange: '৳১০০০ - ৳৩০০০',
        rating: 4.5,
        description: '',

        logo: '',
        coverImage: '',
        images: '',

        address: '',
        area: 'দিনাজপুর সদর',
        phone: '',
        email: '',
        website: '',
        location: '',

        rooms: '',
        amenities: '',
        checkInTime: '12:00 PM',
        checkOutTime: '11:00 AM',
        bookingAvailable: true,
        restaurantAvailable: true,
        parking: true,
        wifi: true,
        breakfast: false,
        reviews: '',

        isFeatured: false,
        isVerified: true,
        status: 'active'
    });

    useEffect(() => {
        if (initialData) {
            setFormData({
                name: initialData.name || initialData.hotelName || '',
                hotelType: initialData.hotelType || 'আবাসিক হোটেল',
                starRating: initialData.starRating || 'Standard',
                priceRange: initialData.priceRange || '৳১০০০ - ৳৩০০০',
                rating: initialData.rating !== undefined ? initialData.rating : 4.5,
                description: initialData.description || '',

                logo: initialData.logo || '',
                coverImage: initialData.coverImage || '',
                images: Array.isArray(initialData.images) ? initialData.images.join(', ') : (initialData.image || ''),

                address: initialData.address || '',
                area: initialData.area || 'দিনাজপুর সদর',
                phone: initialData.phone || initialData.contactNumber || '',
                email: initialData.email || '',
                website: initialData.website || '',
                location: initialData.location || '',

                rooms: Array.isArray(initialData.rooms) ? initialData.rooms.join('\n') : (initialData.roomTypes || ''),
                amenities: Array.isArray(initialData.amenities) ? initialData.amenities.join('\n') : (initialData.facilities || ''),
                checkInTime: initialData.checkInTime || '12:00 PM',
                checkOutTime: initialData.checkOutTime || '11:00 AM',
                bookingAvailable: initialData.bookingAvailable !== undefined ? Boolean(initialData.bookingAvailable) : true,
                restaurantAvailable: initialData.restaurantAvailable !== undefined ? Boolean(initialData.restaurantAvailable) : true,
                parking: initialData.parking !== undefined ? Boolean(initialData.parking) : true,
                wifi: initialData.wifi !== undefined ? Boolean(initialData.wifi) : true,
                breakfast: initialData.breakfast !== undefined ? Boolean(initialData.breakfast) : false,
                reviews: Array.isArray(initialData.reviews) ? initialData.reviews.join('\n') : '',

                isFeatured: Boolean(initialData.isFeatured || initialData.featured),
                isVerified: initialData.isVerified !== undefined ? Boolean(initialData.isVerified) : true,
                status: initialData.status || 'active'
            });
        } else {
            setFormData({
                name: '',
                hotelType: 'আবাসিক হোটেল',
                starRating: 'Standard',
                priceRange: '৳১০০০ - ৳৩০০০',
                rating: 4.5,
                description: '',
                logo: '',
                coverImage: '',
                images: '',
                address: '',
                area: 'দিনাজপুর সদর',
                phone: '',
                email: '',
                website: '',
                location: '',
                rooms: '',
                amenities: '',
                checkInTime: '12:00 PM',
                checkOutTime: '11:00 AM',
                bookingAvailable: true,
                restaurantAvailable: true,
                parking: true,
                wifi: true,
                breakfast: false,
                reviews: '',
                isFeatured: false,
                isVerified: true,
                status: 'active'
            });
        }
    }, [initialData, isOpen]);

    if (!isOpen) return null;

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Parse arrays
        const parsedImages = typeof formData.images === 'string'
            ? formData.images.split(',').map(s => s.trim()).filter(Boolean)
            : formData.images;

        const parsedRooms = typeof formData.rooms === 'string'
            ? formData.rooms.split('\n').map(s => s.trim()).filter(Boolean)
            : formData.rooms;

        const parsedAmenities = typeof formData.amenities === 'string'
            ? formData.amenities.split('\n').map(s => s.trim()).filter(Boolean)
            : formData.amenities;

        const parsedReviews = typeof formData.reviews === 'string'
            ? formData.reviews.split('\n').map(s => s.trim()).filter(Boolean)
            : formData.reviews;

        onSubmit({
            ...formData,
            images: parsedImages,
            rooms: parsedRooms,
            amenities: parsedAmenities,
            reviews: parsedReviews,
            rating: Number(formData.rating)
        });
    };

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white border border-[#0E7C7B]/20 w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
                
                {/* Header */}
                <div className="bg-[#0E7C7B] text-white px-6 py-4 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-white/10 rounded-lg">
                            <FiHome className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold">
                                {initialData ? 'হোটেল তথ্য সম্পাদনা' : 'নতুন হোটেল যোগ করুন'}
                            </h2>
                            <p className="text-xs text-teal-100">হোটেলের সমস্ত ২৮টি তথ্য সঠিক ও নিখুঁতভাবে প্রদান করুন</p>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="p-2 hover:bg-white/20 rounded-full transition-colors"
                    >
                        <FiX className="w-5 h-5 text-white" />
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex border-b border-gray-200 bg-gray-50 px-6 pt-3 gap-2 overflow-x-auto">
                    <button
                        type="button"
                        onClick={() => setActiveTab('basic')}
                        className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors flex items-center gap-2 border-b-2 ${
                            activeTab === 'basic'
                                ? 'bg-white border-[#0E7C7B] text-[#0E7C7B] font-bold'
                                : 'border-transparent text-gray-500 hover:text-gray-700'
                        }`}
                    >
                        <FiInfo className="w-4 h-4" />
                        মৌলিক তথ্য
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('media')}
                        className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors flex items-center gap-2 border-b-2 ${
                            activeTab === 'media'
                                ? 'bg-white border-[#0E7C7B] text-[#0E7C7B] font-bold'
                                : 'border-transparent text-gray-500 hover:text-gray-700'
                        }`}
                    >
                        <FiUpload className="w-4 h-4" />
                        ছবি ও লোগো
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('contact')}
                        className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors flex items-center gap-2 border-b-2 ${
                            activeTab === 'contact'
                                ? 'bg-white border-[#0E7C7B] text-[#0E7C7B] font-bold'
                                : 'border-transparent text-gray-500 hover:text-gray-700'
                        }`}
                    >
                        <FiMapPin className="w-4 h-4" />
                        ঠিকানা ও যোগাযোগ
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('facilities')}
                        className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors flex items-center gap-2 border-b-2 ${
                            activeTab === 'facilities'
                                ? 'bg-white border-[#0E7C7B] text-[#0E7C7B] font-bold'
                                : 'border-transparent text-gray-500 hover:text-gray-700'
                        }`}
                    >
                        <FiStar className="w-4 h-4" />
                        রুম, সুবিধা ও নীতি
                    </button>
                </div>

                {/* Form Body */}
                <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
                    {activeTab === 'basic' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="md:col-span-2">
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    হোটেলের নাম *
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    placeholder="e.g. হোটেল ডায়মন্ড আবাসিক"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    হোটেলের ধরণ (hotelType)
                                </label>
                                <select
                                    name="hotelType"
                                    value={formData.hotelType}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                >
                                    <option value="আবাসিক হোটেল">আবাসিক হোটেল (Residential Hotel)</option>
                                    <option value="থ্রি-স্টার হোটেল">থ্রি-স্টার হোটেল (3-Star Hotel)</option>
                                    <option value="ফোর-স্টার হোটেল">ফোর-স্টার হোটেল (4-Star Hotel)</option>
                                    <option value="ফাইভ-স্টার হোটেল">ফাইভ-স্টার হোটেল (5-Star Hotel)</option>
                                    <option value="ইকো-রেসোর্ট">ইকো-রেসোর্ট (Eco Resort)</option>
                                    <option value="গেস্ট হাউস">গেস্ট হাউস (Guest House)</option>
                                    <option value="মোটেল ও লজ">মোটেল ও লজ (Motel & Lodge)</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    স্টার রেটিং (starRating)
                                </label>
                                <select
                                    name="starRating"
                                    value={formData.starRating}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                >
                                    <option value="Standard">Standard / সাধারণ</option>
                                    <option value="Standard Deluxe">Standard Deluxe</option>
                                    <option value="3-Star Premium">3-Star Premium</option>
                                    <option value="4-Star Luxury">4-Star Luxury</option>
                                    <option value="5-Star International">5-Star International</option>
                                    <option value="Resort Deluxe">Resort Deluxe</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    ভাড়ার সীমা (priceRange)
                                </label>
                                <input
                                    type="text"
                                    name="priceRange"
                                    value={formData.priceRange}
                                    onChange={handleChange}
                                    placeholder="e.g. ৳৮০০ - ৳৩৫০০"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    ইউজার রেটিং (rating 1.0 - 5.0)
                                </label>
                                <input
                                    type="number"
                                    step="0.1"
                                    min="1"
                                    max="5"
                                    name="rating"
                                    value={formData.rating}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    বিবরণী ও নিয়মাবলী (description)
                                </label>
                                <textarea
                                    name="description"
                                    rows="4"
                                    value={formData.description}
                                    onChange={handleChange}
                                    placeholder="হোটেলের বিশদ বিবরণ, অবস্থানগত সুবিধা ও সাধারণ নিয়মাবলী..."
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                ></textarea>
                            </div>
                        </div>
                    )}

                    {activeTab === 'media' && (
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    লোগো চিত্র URL (logo)
                                </label>
                                <input
                                    type="text"
                                    name="logo"
                                    value={formData.logo}
                                    onChange={handleChange}
                                    placeholder="https://..."
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    কভার চিত্র URL (coverImage)
                                </label>
                                <input
                                    type="text"
                                    name="coverImage"
                                    value={formData.coverImage}
                                    onChange={handleChange}
                                    placeholder="https://..."
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    গ্যালারি ছবিসমূহ [images[]] (কমা দিয়ে পৃথক করুন)
                                </label>
                                <textarea
                                    name="images"
                                    rows="3"
                                    value={formData.images}
                                    onChange={handleChange}
                                    placeholder="https://img1.jpg, https://img2.jpg"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                ></textarea>
                            </div>
                        </div>
                    )}

                    {activeTab === 'contact' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="md:col-span-2">
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    ঠিকানা (address) *
                                </label>
                                <input
                                    type="text"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    required
                                    placeholder="e.g. স্টেশন রোড, দিনাজপুর সদর, দিনাজপুর"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    এলাকা (area)
                                </label>
                                <input
                                    type="text"
                                    name="area"
                                    value={formData.area}
                                    onChange={handleChange}
                                    placeholder="e.g. স্টেশন রোড, সুইহারী, উপশহর"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    রুম বুকিং ফোন নম্বর (phone) *
                                </label>
                                <input
                                    type="text"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    required
                                    placeholder="e.g. 0531-65432 / 01711-000000"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    ইমেইল ঠিকানা (email)
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="e.g. info@hotel.com"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    অফিসিয়াল ওয়েবসাইট URL (website)
                                </label>
                                <input
                                    type="url"
                                    name="website"
                                    value={formData.website}
                                    onChange={handleChange}
                                    placeholder="https://..."
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-semibold text-gray-800 mb-1">
                                    জিপিএস / গুগল ম্যাপ অবস্থান (location)
                                </label>
                                <input
                                    type="text"
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    placeholder="e.g. স্টেশন রোড, দিনাজপুর সদর"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                />
                            </div>
                        </div>
                    )}

                    {activeTab === 'facilities' && (
                        <div className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-800 mb-1">
                                        রুমের ধরণ ও ভাড়ার তালিকা [rooms[]] (প্রতি লাইনে একটি)
                                    </label>
                                    <textarea
                                        name="rooms"
                                        rows="4"
                                        value={formData.rooms}
                                        onChange={handleChange}
                                        placeholder="সিঙ্গেল নন-এসি (৳৮০০)&#10;সিঙ্গেল এসি (৳১৪০০)&#10;ডাবল এসি ডেলাক্স (৳২২০০)&#10;ফ্যামিলি সু্যট (৳৩৫০০)"
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                    ></textarea>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-800 mb-1">
                                        সুযোগ-সুবিধাসমূহ [amenities[]] (প্রতি লাইনে একটি)
                                    </label>
                                    <textarea
                                        name="amenities"
                                        rows="4"
                                        value={formData.amenities}
                                        onChange={handleChange}
                                        placeholder="২৪/৭ জেনারেটর&#10;রুম সার্ভিস&#10;এসি ও গিজার&#10;ফ্রি ওয়াই-ফাই&#10;লিফ্ট সুবিধা"
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                    ></textarea>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-800 mb-1">
                                        চেক-ইন সময় (checkInTime)
                                    </label>
                                    <input
                                        type="text"
                                        name="checkInTime"
                                        value={formData.checkInTime}
                                        onChange={handleChange}
                                        placeholder="12:00 PM"
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-800 mb-1">
                                        চেক-আউট সময় (checkOutTime)
                                    </label>
                                    <input
                                        type="text"
                                        name="checkOutTime"
                                        value={formData.checkOutTime}
                                        onChange={handleChange}
                                        placeholder="11:00 AM"
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                    />
                                </div>
                            </div>

                            {/* Boolean Features */}
                            <div className="bg-teal-50/50 p-4 rounded-xl border border-teal-100 space-y-3">
                                <h4 className="text-sm font-bold text-[#0E7C7B]">সার্ভিস ও সুবিধাসমূহ</h4>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                    <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-800">
                                        <input
                                            type="checkbox"
                                            name="bookingAvailable"
                                            checked={formData.bookingAvailable}
                                            onChange={handleChange}
                                            className="w-4 h-4 text-[#0E7C7B] rounded focus:ring-[#0E7C7B]"
                                        />
                                        <span>অগ্রিম বুকিং সুবিধা</span>
                                    </label>

                                    <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-800">
                                        <input
                                            type="checkbox"
                                            name="restaurantAvailable"
                                            checked={formData.restaurantAvailable}
                                            onChange={handleChange}
                                            className="w-4 h-4 text-[#0E7C7B] rounded focus:ring-[#0E7C7B]"
                                        />
                                        <span>নিজস্ব রেস্টুরেন্ট</span>
                                    </label>

                                    <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-800">
                                        <input
                                            type="checkbox"
                                            name="parking"
                                            checked={formData.parking}
                                            onChange={handleChange}
                                            className="w-4 h-4 text-[#0E7C7B] rounded focus:ring-[#0E7C7B]"
                                        />
                                        <span>পার্কিং সুবিধা</span>
                                    </label>

                                    <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-800">
                                        <input
                                            type="checkbox"
                                            name="wifi"
                                            checked={formData.wifi}
                                            onChange={handleChange}
                                            className="w-4 h-4 text-[#0E7C7B] rounded focus:ring-[#0E7C7B]"
                                        />
                                        <span>ফ্রি ওয়াই-ফাই</span>
                                    </label>

                                    <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-800">
                                        <input
                                            type="checkbox"
                                            name="breakfast"
                                            checked={formData.breakfast}
                                            onChange={handleChange}
                                            className="w-4 h-4 text-[#0E7C7B] rounded focus:ring-[#0E7C7B]"
                                        />
                                        <span>ফ্রি ব্রেকফাস্ট</span>
                                    </label>

                                    <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-800">
                                        <input
                                            type="checkbox"
                                            name="isFeatured"
                                            checked={formData.isFeatured}
                                            onChange={handleChange}
                                            className="w-4 h-4 text-[#0E7C7B] rounded focus:ring-[#0E7C7B]"
                                        />
                                        <span>ফিচার্ড হোটেল</span>
                                    </label>

                                    <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-800">
                                        <input
                                            type="checkbox"
                                            name="isVerified"
                                            checked={formData.isVerified}
                                            onChange={handleChange}
                                            className="w-4 h-4 text-[#0E7C7B] rounded focus:ring-[#0E7C7B]"
                                        />
                                        <span>যাচাইকৃত (Verified)</span>
                                    </label>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-800 mb-1">
                                        স্ট্যাটাস (status)
                                    </label>
                                    <select
                                        name="status"
                                        value={formData.status}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                    >
                                        <option value="active">সক্রিয় (active)</option>
                                        <option value="pending">পেন্ডিং (pending)</option>
                                        <option value="archived">আর্কাইভড (archived)</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-800 mb-1">
                                        রিভিউ ও মতামত [reviews[]] (প্রতি লাইনে একটি)
                                    </label>
                                    <textarea
                                        name="reviews"
                                        rows="2"
                                        value={formData.reviews}
                                        onChange={handleChange}
                                        placeholder="দুর্দান্ত সেবা এবং পরিষ্কার রুম।&#10;রেস্টুরেন্টের খাবার চমৎকার।"
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-gray-900"
                                    ></textarea>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Submit Bar */}
                    <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-5 py-2.5 border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-100 transition-colors font-medium text-sm"
                        >
                            বাতিল করুন
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="px-6 py-2.5 bg-[#0E7C7B] text-white rounded-xl hover:bg-[#095756] transition-colors font-bold text-sm flex items-center gap-2 shadow-md disabled:opacity-50"
                        >
                            {isSubmitting ? (
                                <span>সংরক্ষণ হচ্ছে...</span>
                            ) : (
                                <>
                                    <FiCheck className="w-5 h-5" />
                                    <span>{initialData ? 'আপডেট করুন' : 'হোটেল প্রকাশ করুন'}</span>
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default HotelFormModal;
