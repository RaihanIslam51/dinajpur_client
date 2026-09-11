'use client';
import React, { useState, useEffect, useCallback } from 'react';
import { 
    FiSearch, FiPlus, FiGrid, FiList, FiCoffee, FiMapPin, 
    FiStar, FiCheckCircle, FiRefreshCw, FiTruck, FiShoppingBag 
} from 'react-icons/fi';
import Swal from 'sweetalert2';
import RestaurantCard from '../components/RestaurantCard';
import RestaurantFormModal from '../components/RestaurantFormModal';
import RestaurantDetailModal from '../components/RestaurantDetailModal';
import { getRestaurants, createRestaurant, updateRestaurant, deleteRestaurant } from '../services/restaurantService';

export const RestaurantPage = () => {
    const [restaurants, setRestaurants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCuisine, setSelectedCuisine] = useState('all');
    const [deliveryFilter, setDeliveryFilter] = useState(false);
    const [takeawayFilter, setTakeawayFilter] = useState(false);

    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [selectedItem, setSelectedItem] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);

    const fetchRestaurantsList = useCallback(async () => {
        try {
            setLoading(true);
            const params = {};
            if (selectedCuisine !== 'all') params.cuisineType = selectedCuisine;
            if (searchQuery) params.search = searchQuery;

            const res = await getRestaurants(params);
            const data = res.data?.data || res.data || [];
            setRestaurants(data);
        } catch (err) {
            console.error('Error fetching restaurants:', err);
            Swal.fire({
                icon: 'error',
                title: 'ত্রুটি!',
                text: 'রেস্টুরেন্ট তালিকা লোড করতে সমস্যা হয়েছে।',
                confirmButtonColor: '#0E7C7B'
            });
        } finally {
            setLoading(false);
        }
    }, [selectedCuisine, searchQuery]);

    useEffect(() => {
        fetchRestaurantsList();
    }, [fetchRestaurantsList]);

    const handleCreateOrUpdate = async (formData) => {
        try {
            setIsSubmitting(true);
            if (editingItem) {
                await updateRestaurant(editingItem._id || editingItem.id, formData);
                Swal.fire({
                    icon: 'success',
                    title: 'সফল!',
                    text: 'রেস্টুরেন্টের তথ্য সফলভাবে আপডেট হয়েছে।',
                    confirmButtonColor: '#0E7C7B'
                });
            } else {
                await createRestaurant(formData);
                Swal.fire({
                    icon: 'success',
                    title: 'সফল!',
                    text: 'নতুন রেস্টুরেন্ট সফলভাবে যুক্ত হয়েছে।',
                    confirmButtonColor: '#0E7C7B'
                });
            }
            setIsFormOpen(false);
            setEditingItem(null);
            fetchRestaurantsList();
        } catch (err) {
            console.error('Error submitting restaurant:', err);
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
            text: 'এই রেস্টুরেন্ট তথ্যটি মুছে ফেলা হবে!',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'হ্যাঁ, মুছে ফেলুন!',
            cancelButtonText: 'বাতিল'
        });

        if (result.isConfirmed) {
            try {
                await deleteRestaurant(id);
                Swal.fire({
                    icon: 'success',
                    title: 'মুছে ফেলা হয়েছে!',
                    text: 'রেস্টুরেন্ট রেকর্ড সফলভাবে ডিলিট হয়েছে।',
                    confirmButtonColor: '#0E7C7B'
                });
                fetchRestaurantsList();
            } catch (err) {
                console.error('Error deleting restaurant:', err);
                Swal.fire({
                    icon: 'error',
                    title: 'ত্রুটি!',
                    text: 'তথ্য মুছে ফেলা সম্ভব হয়নি।',
                    confirmButtonColor: '#0E7C7B'
                });
            }
        }
    };

    const filteredRestaurants = restaurants.filter(item => {
        if (deliveryFilter && !item.deliveryAvailable) return false;
        if (takeawayFilter && !item.takeaway) return false;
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
                                <FiCoffee className="w-8 h-8" />
                            </div>
                            <div>
                                <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
                                    রেস্টুরেন্ট ও ফুড ক্যাফে (Restaurants & Cafes)
                                </h1>
                                <p className="text-sm text-gray-600 mt-1 max-w-xl">
                                    দিনাজপুর শহরের সেরা রেস্টুরেন্ট, বিরিয়ানি হাউস, চাইনিজ ও ফাস্টফুড ক্যাফের মেনু, ঠিকানা এবং হোম ডেলিভারির ফোন নম্বর।
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <button
                                onClick={fetchRestaurantsList}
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
                                <span>নতুন রেস্টুরেন্ট যুক্ত করুন</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Filter and Search Bar */}
                <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Search Input */}
                        <div className="relative">
                            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                                type="text"
                                placeholder="রেস্টুরেন্টের নাম, খাবারের ধরন বা এলাকা অনুসন্ধান করুন..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-sm text-gray-900 bg-gray-50/30"
                            />
                        </div>

                        {/* Cuisine Filter */}
                        <div>
                            <select
                                value={selectedCuisine}
                                onChange={(e) => setSelectedCuisine(e.target.value)}
                                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-sm text-gray-900 bg-gray-50/30"
                            >
                                <option value="all">সকল খাবারের ধরন (All Cuisines)</option>
                                <option value="বাংলা">বাংলা খাবার</option>
                                <option value="কাচ্চি">কাচ্চি বিরিয়ানি</option>
                                <option value="চাইনিজ">চাইনিজ ও থাই</option>
                                <option value="ফাস্টফুড">ফাস্টফুড ও বার্গার</option>
                                <option value="গ্রিল">গ্রিল ও শিক কাবাব</option>
                            </select>
                        </div>
                    </div>

                    {/* Quick Service Toggles */}
                    <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-gray-100">
                        <div className="flex flex-wrap items-center gap-3">
                            <span className="text-xs font-bold text-gray-500 uppercase">সার্ভিস ফিল্টার:</span>
                            <button
                                onClick={() => setDeliveryFilter(!deliveryFilter)}
                                className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                                    deliveryFilter ? 'bg-[#0E7C7B] border-[#0E7C7B] text-white' : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                                }`}
                            >
                                <FiTruck className="w-3.5 h-3.5" />
                                <span>হোম ডেলিভারি</span>
                            </button>
                            <button
                                onClick={() => setTakeawayFilter(!takeawayFilter)}
                                className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                                    takeawayFilter ? 'bg-[#0E7C7B] border-[#0E7C7B] text-white' : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                                }`}
                            >
                                <FiShoppingBag className="w-3.5 h-3.5" />
                                <span>টেক-অ্যাওয়ে</span>
                            </button>
                        </div>

                        <div className="text-xs text-gray-500 font-semibold">
                            মোট রেস্টুরেন্ট: <span className="text-[#0E7C7B] font-bold">{filteredRestaurants.length}</span> টি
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
                ) : filteredRestaurants.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredRestaurants.map(restaurant => (
                            <RestaurantCard
                                key={restaurant._id || restaurant.id}
                                item={restaurant}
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
                        <FiCoffee className="w-12 h-12 text-gray-300 mx-auto" />
                        <h3 className="text-lg font-bold text-gray-800">কোন রেস্টুরেন্ট পাওয়া যায়নি</h3>
                        <p className="text-sm text-gray-500 max-w-md mx-auto">
                            আপনার অনুসন্ধানের সাথে কোন রেস্টুরেন্ট মেইল করেনি। অন্য কোনো কি-ওয়ার্ড লিখে অনুসন্ধান করুন অথবা নতুন একটি এন্ট্রি যোগ করুন।
                        </p>
                    </div>
                )}

                {/* Form Modal */}
                <RestaurantFormModal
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
                <RestaurantDetailModal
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

export default RestaurantPage;
