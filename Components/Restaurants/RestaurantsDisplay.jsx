'use client';
import React, { useState, useEffect, useCallback } from 'react';
import { 
    FiCoffee, FiMapPin, FiPhone, FiClock, FiDollarSign, FiStar, 
    FiSearch, FiPlus, FiEdit2, FiTrash2, FiGrid, FiList, FiX, FiEye, 
    FiCheckCircle, FiTruck, FiShoppingBag, FiGlobe, FiMail, FiCheck, FiRefreshCw 
} from 'react-icons/fi';
import Swal from 'sweetalert2';
import { apiCall } from '../../lib/api';
import RestaurantFormModal from '../../src/features/restaurant/components/RestaurantFormModal';
import RestaurantDetailModal from '../../src/features/restaurant/components/RestaurantDetailModal';

const RestaurantsDisplay = () => {
  const [viewMode, setViewMode] = useState('column');
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [editingRestaurant, setEditingRestaurant] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState('');
  const [deliveryFilter, setDeliveryFilter] = useState(false);

  const cuisineTypes = [
    'বাংলা খাবার', 'কাচ্চি বিরিয়ানি', 'চাইনিজ ও থাই', 'ফাস্টফুড ও বার্গার',
    'গ্রিল ও সিক কাবাব', 'ইন্ডিয়ান কাচ্চি'
  ];

  const fetchRestaurants = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      let url = '/api/restaurants';
      const params = new URLSearchParams();

      if (selectedCuisine) params.append('cuisineType', selectedCuisine);
      if (searchTerm) params.append('search', searchTerm);

      if (params.toString()) {
        url += `?${params.toString()}`;
      }

      const response = await apiCall(url);
      const data = await response.json();

      if (data.success) {
        setRestaurants(data.data || []);
      } else {
        setError(data.message || 'রেস্টুরেন্টের তথ্য লোড করতে সমস্যা হয়েছে');
      }
    } catch (err) {
      console.error('Error fetching restaurants:', err);
      setError('সার্ভারের সাথে সংযোগ স্থাপন করতে সমস্যা হয়েছে');
    } finally {
      setLoading(false);
    }
  }, [selectedCuisine, searchTerm]);

  useEffect(() => {
    fetchRestaurants();
  }, [fetchRestaurants]);

  const handleCreateOrUpdate = async (formData) => {
    try {
      setIsSubmitting(true);
      const url = editingRestaurant 
        ? `/api/restaurants/${editingRestaurant._id || editingRestaurant.id}`
        : '/api/restaurants';
      
      const method = editingRestaurant ? 'PUT' : 'POST';

      const response = await apiCall(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const resData = await response.json();

      if (resData.success) {
        await Swal.fire({
          icon: 'success',
          title: 'সফল!',
          text: editingRestaurant ? 'রেস্টুরেন্টের তথ্য আপডেট হয়েছে' : 'নতুন রেস্টুরেন্ট যোগ হয়েছে',
          confirmButtonColor: '#0E7C7B'
        });
        setShowModal(false);
        setEditingRestaurant(null);
        fetchRestaurants();
      } else {
        await Swal.fire({
          icon: 'error',
          title: 'ত্রুটি!',
          text: resData.message || 'তথ্য সংরক্ষণে সমস্যা হয়েছে',
          confirmButtonColor: '#0E7C7B'
        });
      }
    } catch (err) {
      console.error('Error saving restaurant:', err);
      await Swal.fire({
        icon: 'error',
        title: 'ত্রুটি!',
        text: 'তথ্য সংরক্ষণে সমস্যা হয়েছে',
        confirmButtonColor: '#0E7C7B'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'আপনি কি নিশ্চিত?',
      text: 'এই রেস্টুরেন্ট রেকর্ডটি স্থায়ীভাবে মুছে ফেলা হবে!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'হ্যাঁ, মুছে ফেলুন!',
      cancelButtonText: 'বাতিল'
    });

    if (result.isConfirmed) {
      try {
        const response = await apiCall(`/api/restaurants/${id}`, { method: 'DELETE' });
        const data = await response.json();

        if (data.success) {
          await Swal.fire({
            icon: 'success',
            title: 'মুছে ফেলা হয়েছে!',
            text: 'রেস্টুরেন্টের রেকর্ড মুছে ফেলা হয়েছে',
            confirmButtonColor: '#0E7C7B'
          });
          fetchRestaurants();
        } else {
          await Swal.fire({
            icon: 'error',
            title: 'ত্রুটি!',
            text: data.message || 'মুছে ফেলার প্রক্রিয়ায় সমস্যা হয়েছে',
            confirmButtonColor: '#0E7C7B'
          });
        }
      } catch (err) {
        console.error('Error deleting restaurant:', err);
        await Swal.fire({
          icon: 'error',
          title: 'ত্রুটি!',
          text: 'মুছে ফেলার প্রক্রিয়ায় সমস্যা হয়েছে',
          confirmButtonColor: '#0E7C7B'
        });
      }
    }
  };

  const filteredRestaurants = restaurants.filter(item => {
    if (deliveryFilter && !item.deliveryAvailable) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#111111]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Banner Header */}
        <div className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="bg-[#0E7C7B] p-4 rounded-2xl text-white shadow-lg shadow-teal-700/20">
              <FiCoffee className="text-3xl" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold text-gray-900">রেস্টুরেন্ট সেবা (Restaurants)</h1>
              <p className="text-sm text-gray-600 mt-1">দিনাজপুর শহরের সেরা রেস্টুরেন্ট, বিরিয়ানি ঘর, বিকেলের নাস্তা ও হোম ডেলিভারি ডাইনিং</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex bg-gray-100 p-1.5 rounded-2xl border border-gray-200">
              <button
                onClick={() => setViewMode('column')}
                className={`p-2.5 rounded-xl transition-all ${
                  viewMode === 'column' ? 'bg-[#0E7C7B] text-white shadow' : 'text-gray-600 hover:bg-gray-200'
                }`}
                title="গ্রিড ভিউ"
              >
                <FiGrid className="text-lg" />
              </button>
              <button
                onClick={() => setViewMode('row')}
                className={`p-2.5 rounded-xl transition-all ${
                  viewMode === 'row' ? 'bg-[#0E7C7B] text-white shadow' : 'text-gray-600 hover:bg-gray-200'
                }`}
                title="লিস্ট ভিউ"
              >
                <FiList className="text-lg" />
              </button>
            </div>

            <button
              onClick={() => {
                setEditingRestaurant(null);
                setShowModal(true);
              }}
              className="px-6 py-3.5 bg-[#0E7C7B] hover:bg-[#095756] text-white rounded-2xl font-bold text-sm flex items-center gap-2 shadow-lg shadow-teal-700/20 transition-all hover:scale-105"
            >
              <FiPlus className="text-lg" />
              <span>নতুন রেস্টুরেন্ট যোগ করুন</span>
            </button>
          </div>
        </div>

        {/* Search & Filters Bar */}
        <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            
            {/* Search Input */}
            <div className="relative md:col-span-2">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
              <input
                type="text"
                placeholder="রেস্টুরেন্টের নাম, খাবারের ধরন বা এলাকা দিয়ে অনুসন্ধান করুন..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-sm bg-gray-50/40"
              />
            </div>

            {/* Cuisine Type Filter */}
            <div>
              <select
                value={selectedCuisine}
                onChange={(e) => setSelectedCuisine(e.target.value)}
                className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-sm bg-gray-50/40"
              >
                <option value="">সকল খাবারের ধরন</option>
                {cuisineTypes.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

          </div>

          {/* Quick Toggles */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-gray-100 text-sm">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-gray-500 uppercase">ফিল্টার:</span>
              <button
                onClick={() => setDeliveryFilter(!deliveryFilter)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1 transition-colors ${
                  deliveryFilter ? 'bg-[#0E7C7B] border-[#0E7C7B] text-white' : 'bg-gray-50 border-gray-200 text-gray-700'
                }`}
              >
                <FiTruck className="w-3.5 h-3.5" />
                <span>হোম ডেলিভারি সুবিধা</span>
              </button>
            </div>

            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCuisine('');
                setDeliveryFilter(false);
                fetchRestaurants();
              }}
              className="text-xs text-[#0E7C7B] font-bold hover:underline"
            >
              ফিল্টার রিসেট করুন
            </button>
          </div>
        </div>

        {/* Error Notification */}
        {error && (
          <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm font-semibold">
            {error}
          </div>
        )}

        {/* Grid / Row Display */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map(n => (
              <div key={n} className="h-72 bg-gray-100 rounded-2xl animate-pulse"></div>
            ))}
          </div>
        ) : filteredRestaurants.length > 0 ? (
          <div className={viewMode === 'column' 
            ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" 
            : "space-y-4"
          }>
            {filteredRestaurants.map(restaurant => (
              <div key={restaurant._id || restaurant.id} className={viewMode === 'column'
                ? "bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between"
                : "bg-white rounded-2xl border border-gray-200 p-5 shadow-sm hover:shadow-lg transition-all flex flex-col md:flex-row items-center justify-between gap-6"
              }>
                {viewMode === 'column' ? (
                  <>
                    <div className="relative h-48 bg-gray-100 overflow-hidden">
                      <img 
                        src={restaurant.coverImage || restaurant.logo || (Array.isArray(restaurant.images) && restaurant.images[0]) || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=80'} 
                        alt={restaurant.name} 
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-3 left-3 right-3 flex justify-between items-center">
                        <span className="bg-[#0E7C7B] text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                          {Array.isArray(restaurant.cuisineType) ? restaurant.cuisineType[0] : 'রেস্টুরেন্ট'}
                        </span>
                        {restaurant.rating && (
                          <span className="bg-yellow-400 text-black text-xs font-extrabold px-2.5 py-0.5 rounded-full shadow flex items-center gap-1">
                            <FiStar className="w-3 h-3 fill-current" />
                            {restaurant.rating}
                          </span>
                        )}
                      </div>
                      <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end text-white">
                        <p className="text-lg font-extrabold text-teal-300 drop-shadow">{restaurant.priceRange || '৳১৫০ - ৳১০০০'}</p>
                      </div>
                    </div>

                    <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 line-clamp-1">{restaurant.name}</h3>
                        <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                          <FiMapPin className="text-[#0E7C7B]" /> {restaurant.address || restaurant.area || 'দিনাজপুর'}
                        </p>
                        {restaurant.description && (
                          <p className="text-xs text-gray-600 mt-2 line-clamp-2">{restaurant.description}</p>
                        )}
                      </div>

                      <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                        {restaurant.phone && (
                          <a href={`tel:${restaurant.phone}`} className="px-3 py-1.5 bg-teal-50 text-[#0E7C7B] font-bold text-xs rounded-lg flex items-center gap-1">
                            <FiPhone /> {restaurant.phone}
                          </a>
                        )}

                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => {
                              setSelectedRestaurant(restaurant);
                              setShowDetailsModal(true);
                            }}
                            className="px-3 py-1.5 bg-[#0E7C7B] text-white font-bold text-xs rounded-lg flex items-center gap-1 hover:bg-[#095756]"
                          >
                            <FiEye /> বিস্তারিত
                          </button>
                          <button
                            onClick={() => {
                              setEditingRestaurant(restaurant);
                              setShowModal(true);
                            }}
                            className="p-1.5 text-gray-600 hover:text-[#0E7C7B]"
                            title="সম্পাদনা"
                          >
                            <FiEdit2 />
                          </button>
                          <button
                            onClick={() => handleDelete(restaurant._id || restaurant.id)}
                            className="p-1.5 text-gray-600 hover:text-red-600"
                            title="ডিলিট"
                          >
                            <FiTrash2 />
                          </button>
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-center gap-4 flex-1">
                      <img 
                        src={restaurant.logo || restaurant.coverImage || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=300&auto=format&fit=crop&q=80'} 
                        alt={restaurant.name} 
                        className="w-20 h-20 rounded-xl object-cover border border-gray-200 flex-shrink-0"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-lg font-bold text-gray-900">{restaurant.name}</h3>
                          <span className="bg-teal-50 text-[#0E7C7B] text-xs px-2.5 py-0.5 rounded-full font-bold">
                            {Array.isArray(restaurant.cuisineType) ? restaurant.cuisineType[0] : 'রেস্টুরেন্ট'}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                          <FiMapPin className="text-[#0E7C7B]" /> {restaurant.address || restaurant.area}
                        </p>
                        <p className="text-sm font-extrabold text-[#0E7C7B] mt-1">{restaurant.priceRange}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {restaurant.phone && (
                        <a href={`tel:${restaurant.phone}`} className="px-4 py-2 bg-teal-50 text-[#0E7C7B] rounded-xl font-bold text-xs flex items-center gap-1.5">
                          <FiPhone /> কল করুন
                        </a>
                      )}
                      <button
                        onClick={() => {
                          setSelectedRestaurant(restaurant);
                          setShowDetailsModal(true);
                        }}
                        className="px-4 py-2 bg-[#0E7C7B] text-white rounded-xl font-bold text-xs flex items-center gap-1.5"
                      >
                        <FiEye /> বিস্তারিত
                      </button>
                      <button
                        onClick={() => {
                          setEditingRestaurant(restaurant);
                          setShowModal(true);
                        }}
                        className="p-2 text-gray-600 hover:text-[#0E7C7B]"
                      >
                        <FiEdit2 />
                      </button>
                      <button
                        onClick={() => handleDelete(restaurant._id || restaurant.id)}
                        className="p-2 text-gray-600 hover:text-red-600"
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white border border-gray-200 rounded-3xl p-12 text-center space-y-3">
            <FiCoffee className="w-12 h-12 text-gray-300 mx-auto" />
            <h3 className="text-lg font-bold text-gray-800">কোন রেস্টুরেন্ট তালিকাভুক্ত নেই</h3>
            <p className="text-xs text-gray-500">নতুন তথ্য প্রদান করে রেস্টুরেন্ট যোগ করুন।</p>
          </div>
        )}

        {/* 26-Field Form Modal */}
        <RestaurantFormModal
          isOpen={showModal}
          onClose={() => {
            setShowModal(false);
            setEditingRestaurant(null);
          }}
          onSubmit={handleCreateOrUpdate}
          initialData={editingRestaurant}
          isSubmitting={isSubmitting}
        />

        {/* 26-Field Detail View Modal */}
        <RestaurantDetailModal
          isOpen={showDetailsModal}
          onClose={() => {
            setShowDetailsModal(false);
            setSelectedRestaurant(null);
          }}
          item={selectedRestaurant}
        />

      </div>
    </div>
  );
};

export default RestaurantsDisplay;