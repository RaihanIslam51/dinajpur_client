'use client';
import React, { useState, useEffect, useCallback } from 'react';
import { 
    FiSearch, FiPlus, FiGrid, FiList, FiHome, FiMapPin, 
    FiStar, FiCheckCircle, FiRefreshCw, FiCoffee, FiWifi, FiTruck 
} from 'react-icons/fi';
import Swal from 'sweetalert2';
import HotelCard from '../components/HotelCard';
import HotelFormModal from '../components/HotelFormModal';
import HotelDetailModal from '../components/HotelDetailModal';
import { getHotels, createHotel, updateHotel, deleteHotel } from '../services/hotelService';

export const HotelPage = () => {
    const [hotels, setHotels] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedHotelType, setSelectedHotelType] = useState('all');
    const [selectedStarRating, setSelectedStarRating] = useState('all');
    const [wifiFilter, setWifiFilter] = useState(false);
    const [restaurantFilter, setRestaurantFilter] = useState(false);
    const [parkingFilter, setParkingFilter] = useState(false);

    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [selectedItem, setSelectedItem] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);

    const fetchHotelsList = useCallback(async () => {
        try {
            setLoading(true);
            const params = {};
            if (selectedHotelType !== 'all') params.hotelType = selectedHotelType;
            if (searchQuery) params.search = searchQuery;

            const res = await getHotels(params);
            const data = res.data?.data || res.data || [];
            setHotels(data);
        } catch (err) {
            console.error('Error fetching hotels:', err);
            Swal.fire({
                icon: 'error',
                title: 'ত্রুটি!',
                text: 'হোটেল তালিকা লোড করতে সমস্যা হয়েছে।',
                confirmButtonColor: '#0E7C7B'
            });
        } finally {
            setLoading(false);
        }
    }, [selectedHotelType, searchQuery]);

    useEffect(() => {
        fetchHotelsList();
    }, [fetchHotelsList]);

    const handleCreateOrUpdate = async (formData) => {
        try {
            setIsSubmitting(true);
            if (editingItem) {
                await updateHotel(editingItem._id || editingItem.id, formData);
                Swal.fire({
                    icon: 'success',
                    title: 'সফল!',
                    text: 'হোটেল তথ্য সফলভাবে আপডেট হয়েছে।',
                    confirmButtonColor: '#0E7C7B'
                });
            } else {
                await createHotel(formData);
                Swal.fire({
                    icon: 'success',
                    title: 'সফল!',
                    text: 'নতুন হোটেল সফলভাবে যুক্ত হয়েছে।',
                    confirmButtonColor: '#0E7C7B'
                });
            }
            setIsFormOpen(false);
            setEditingItem(null);
            fetchHotelsList();
        } catch (err) {
            console.error('Error submitting hotel:', err);
            Swal.fire({
                icon: 'error',
                title: 'ত্রুটি!',
                text: 'তথ্য সংরক্ষণ করা সম্ভব হয়নি।',
                confirmButtonColor: '#0E7C7B'
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDelete = async (id) => {
        const result = await Swal.fire({
            title: 'আপনি কি নিশ্চিত?',
            text: 'এই হোটেল তথ্যটি মুছে ফেলা হবে!',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'হ্যাঁ, মুছে ফেলুন!',
            cancelButtonText: 'বাতিল'
        });

        if (result.isConfirmed) {
            try {
                await deleteHotel(id);
                Swal.fire({
                    icon: 'success',
                    title: 'মুছে ফেলা হয়েছে!',
                    text: 'হোটেল রেকর্ড সফলভাবে ডিলিট হয়েছে।',
                    confirmButtonColor: '#0E7C7B'
                });
                fetchHotelsList();
            } catch (err) {
                console.error('Error deleting hotel:', err);
                Swal.fire({
                    icon: 'error',
                    title: 'ত্রুটি!',
                    text: 'তথ্য মুছে ফেলা সম্ভব হয়নি।',
                    confirmButtonColor: '#0E7C7B'
                });
            }
        }
    };

    // Client filtering for secondary filters
    const filteredHotels = hotels.filter(item => {
        if (selectedStarRating !== 'all' && !(item.starRating || '').includes(selectedStarRating)) return false;
        if (wifiFilter && !item.wifi) return false;
        if (restaurantFilter && !item.restaurantAvailable) return false;
        if (parkingFilter && !item.parking) return false;
        return true;
    });

    return (
        <div className="min-h-screen bg-gray-50/50 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto space-y-8">

                {/* Hero / Header Card */}
                <div className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-sm relative overflow-hidden">
                    <div className="absolute -right-10 -bottom-10 w-60 h-60 bg-teal-50 rounded-full blur-2xl pointer-events-none"></div>
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
                        <div className="flex items-center gap-5">
                            <div className="p-4 bg-[#0E7C7B] text-white rounded-2xl shadow-lg shadow-teal-700/20">
                                <FiHome className="w-8 h-8" />
                            </div>
                            <div>
                                <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
                                    হোটেল ও থাকার স্থান (Hotels & Resorts)
                                </h1>
                                <p className="text-sm text-gray-600 mt-1 max-w-xl">
                                    দিনাজপুর শহরের আবাসিক হোটেল, থ্রি-স্টার প্রিমিয়াম হোটেল এবং মনোরম ইকো-রেসোর্টের বুকিং ও যোগাযোগের সমস্ত তথ্য।
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <button
                                onClick={fetchHotelsList}
                                className="p-3 border border-gray-200 hover:border-[#0E7C7B] text-gray-600 hover:text-[#0E7C7B] rounded-2xl transition-colors bg-white shadow-sm"
                                title="রিফ্রেশ"
                            >
                                <FiRefreshCw className={`w-5 h-5 ${loading ? 'animate-spin text-[#0E7C7B]' : ''}`} />
                            </button>
                            <button
                                onClick={() => {
                                    setEditingItem(null);
                                    setIsFormOpen(true);
                                }}
                                className="px-6 py-3.5 bg-[#0E7C7B] hover:bg-[#095756] text-white rounded-2xl font-bold text-sm flex items-center gap-2 shadow-lg shadow-teal-700/20 transition-all hover:scale-105"
                            >
                                <FiPlus className="w-5 h-5" />
                                <span>নতুন হোটেল যুক্ত করুন</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Filter and Search Bar */}
                <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {/* Search Input */}
                        <div className="relative">
                            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                                type="text"
                                placeholder="হোটেলের নাম, এলাকা বা ঠিকানা সার্চ করুন..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-sm text-gray-900 bg-gray-50/30"
                            />
                        </div>

                        {/* Hotel Type Filter */}
                        <div>
                            <select
                                value={selectedHotelType}
                                onChange={(e) => setSelectedHotelType(e.target.value)}
                                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-sm text-gray-900 bg-gray-50/30"
                            >
                                <option value="all">সকল ধরণ (All Types)</option>
                                <option value="আবাসিক হোটেল">আবাসিক হোটেল</option>
                                <option value="থ্রি-স্টার">থ্রি-স্টার প্রিমিয়াম</option>
                                <option value="রেসোর্ট">ইকো-রেসোর্ট</option>
                                <option value="গেস্ট হাউস">গেস্ট হাউস</option>
                            </select>
                        </div>

                        {/* Star Rating Filter */}
                        <div>
                            <select
                                value={selectedStarRating}
                                onChange={(e) => setSelectedStarRating(e.target.value)}
                                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-sm text-gray-900 bg-gray-50/30"
                            >
                                <option value="all">সকল স্টার রেটিং</option>
                                <option value="Standard">Standard</option>
                                <option value="3-Star">3-Star</option>
                                <option value="4-Star">4-Star</option>
                                <option value="Resort">Resort Deluxe</option>
                            </select>
                        </div>
                    </div>

                    {/* Quick Facility Toggles */}
                    <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-gray-100">
                        <div className="flex flex-wrap items-center gap-3">
                            <span className="text-xs font-bold text-gray-500 uppercase">দ্রুত ফিল্টার:</span>
                            <button
                                onClick={() => setWifiFilter(!wifiFilter)}
                                className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                                    wifiFilter ? 'bg-[#0E7C7B] border-[#0E7C7B] text-white' : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                                }`}
                            >
                                <FiWifi className="w-3.5 h-3.5" />
                                <span>ফ্রি ওয়াই-ফাই</span>
                            </button>
                            <button
                                onClick={() => setRestaurantFilter(!restaurantFilter)}
                                className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                                    restaurantFilter ? 'bg-[#0E7C7B] border-[#0E7C7B] text-white' : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                                }`}
                            >
                                <FiCoffee className="w-3.5 h-3.5" />
                                <span>রেস্টুরেন্ট সুবিধা</span>
                            </button>
                            <button
                                onClick={() => setParkingFilter(!parkingFilter)}
                                className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                                    parkingFilter ? 'bg-[#0E7C7B] border-[#0E7C7B] text-white' : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                                }`}
                            >
                                <FiTruck className="w-3.5 h-3.5" />
                                <span>পার্কিং সুবিধা</span>
                            </button>
                        </div>

                        <div className="text-xs text-gray-500 font-semibold">
                            মোট হোটেল: <span className="text-[#0E7C7B] font-bold">{filteredHotels.length}</span> টি
                        </div>
                    </div>
                </div>

                {/* Grid List */}
                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[1, 2, 3].map(n => (
                            <div key={n} className="h-80 bg-gray-200 rounded-2xl animate-pulse"></div>
                        ))}
                    </div>
                ) : filteredHotels.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredHotels.map(hotel => (
                            <HotelCard
                                key={hotel._id || hotel.id}
                                item={hotel}
                                onViewDetails={(item) => {
                                    setSelectedItem(item);
                                    setIsDetailOpen(true);
                                }}
                                onEdit={(item) => {
                                    setEditingItem(item);
                                    setIsFormOpen(true);
                                }}
                                onDelete={handleDelete}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="bg-white border border-gray-200 rounded-3xl p-12 text-center space-y-4">
                        <FiHome className="w-12 h-12 text-gray-300 mx-auto" />
                        <h3 className="text-lg font-bold text-gray-800">কোন হোটেল পাওয়া যায়নি</h3>
                        <p className="text-sm text-gray-500 max-w-md mx-auto">
                            আপনার অনুসন্ধানের সাথে কোন হোটেল মেইল করেনি। অন্য কোনো কি-ওয়ার্ড লিখে অনুসন্ধান করুন অথবা নতুন একটি সার্ভিস যোগ করুন।
                        </p>
                    </div>
                )}

                {/* Form Modal */}
                <HotelFormModal
                    isOpen={isFormOpen}
                    onClose={() => {
                        setIsFormOpen(false);
                        setEditingItem(null);
                    }}
                    onSubmit={handleCreateOrUpdate}
                    initialData={editingItem}
                    isSubmitting={isSubmitting}
                />

                {/* Detail Modal */}
                <HotelDetailModal
                    isOpen={isDetailOpen}
                    onClose={() => {
                        setIsDetailOpen(false);
                        setSelectedItem(null);
                    }}
                    item={selectedItem}
                />

            </div>
        </div>
    );
};

export default HotelPage;
