'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    FiSearch, FiMapPin, FiPhone, FiCheckCircle, 
    FiPlusCircle, FiArrowLeft, FiTruck, FiDollarSign, FiShield, FiNavigation, FiUserCheck
} from 'react-icons/fi';
import PrivateCarFormModal from '../../../src/features/privateCar/components/PrivateCarFormModal';
import PrivateCarDetailModal from '../../../src/features/privateCar/components/PrivateCarDetailModal';

const UPAZILAS = [
    'সকল উপজেলা', 'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const CAR_CATEGORIES = [
    'সকল প্রাইভেট কার',
    'সেডান (Sedan)',
    'এসইউভি (SUV)',
    'মাইক্রোবাস (Noah)',
    'প্রিমিয়াম কার'
];

const FALLBACK_CAR_DATA = [
    {
        id: 'car-101',
        vehicle_name: 'দিনাজপুর সিটি রেন্ট এ কার - টয়োটা অ্যালিয়ন',
        brand: 'Toyota',
        model: 'Allion A15 Limited',
        registration_no: 'দিনাজপুর-গ ১২-৩৪৫৬',
        car_type: 'সেডান (Sedan)',
        with_driver: true,
        driver_name: 'মো: কামরুল হাসান',
        driver_contact: '01711-445566',
        rent_per_day: 3500,
        rent_per_hour: 400,
        rent_per_km: 25,
        advance_amount: 500,
        fuel_included: false,
        address: 'মডেল থানা মোড়, কালীতলা, দিনাজপুর সদর',
        upazila: 'দিনাজপুর সদর',
        district: 'দিনাজপুর',
        latitude: 25.6279,
        longitude: 88.6332,
        contact_number: '01711-445566',
        photo: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=800',
        description: 'এসি প্রাইভেট কার। বিয়ে, পারিবারিক ভ্রমণ, অফিশিয়াল ট্যুর ও দিনাজপুর থেকে ঢাকা-রংপুর যাতায়াতের জন্য দক্ষ ড্রাইভারসহ সার্বক্ষণিক ভাড়া পাওয়া যায়।',
        subcategory: 'সেডান (Sedan)',
        serviceType: 'সেডান (Sedan)',
        rating: 4.9,
        reviewCount: 112,
        isApproved: true,
    },
    {
        id: 'car-102',
        vehicle_name: 'উত্তরবঙ্গ লাক্সারি রেন্টাল - টয়োটা এক্স করোল্লা',
        brand: 'Toyota',
        model: 'Corolla X Special Edition',
        registration_no: 'দিনাজপুর-গ ১০-৮৮৯৯',
        car_type: 'সেডান (Sedan)',
        with_driver: true,
        driver_name: 'মো: শরিফুল ইসলাম',
        driver_contact: '01712-556677',
        rent_per_day: 3000,
        rent_per_hour: 350,
        rent_per_km: 22,
        advance_amount: 500,
        fuel_included: false,
        address: 'বাসস্ট্যান্ড গোলচত্বর, দিনাজপুর সদর',
        upazila: 'দিনাজপুর সদর',
        district: 'দিনাজপুর',
        latitude: 25.6245,
        longitude: 88.6385,
        contact_number: '01712-556677',
        photo: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&q=80&w=800',
        description: 'পরিচ্ছন্ন এসি সেডান কার। অভিজ্ঞ ড্রাইভার দ্বারা চালিত, দূরপাল্লার ট্রিপ ও শহরের ভেতরে চলাচলের জন্য নির্ভরযোগ্য সমাধান।',
        subcategory: 'সেডান (Sedan)',
        serviceType: 'সেডান (Sedan)',
        rating: 4.8,
        reviewCount: 84,
        isApproved: true,
    },
    {
        id: 'car-103',
        vehicle_name: 'দিনাজপুর রয়েল কার ড্রাইভ - টয়োটা প্রিমিও',
        brand: 'Toyota',
        model: 'Premio F-EX Package',
        registration_no: 'দিনাজপুর-গ ১৫-১১২২',
        car_type: 'প্রিমিয়াম কার',
        with_driver: true,
        driver_name: 'মো: জহুরুল আলম',
        driver_contact: '01713-667788',
        rent_per_day: 4200,
        rent_per_hour: 500,
        rent_per_km: 30,
        advance_amount: 1000,
        fuel_included: false,
        address: 'সুইহারী চালিতাতলা, দিনাজপুর সদর',
        upazila: 'দিনাজপুর সদর',
        district: 'দিনাজপুর',
        latitude: 25.6291,
        longitude: 88.6412,
        contact_number: '01713-667788',
        photo: 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&q=80&w=800',
        description: 'ভআইপি ট্যুর ও ওয়েডিং কারের জন্য প্রিমিয়াম ডেকোরেট সুবিধা সমৃদ্ধ টয়োটা প্রিমিও কার। সম্পূর্ণ আরামদায়ক সিটিং ও এসি।',
        subcategory: 'প্রিমিয়াম কার',
        serviceType: 'প্রিমিয়াম কার',
        rating: 5.0,
        reviewCount: 65,
        isApproved: true,
    },
    {
        id: 'car-104',
        vehicle_name: 'বীরগঞ্জ ফ্যামিলি ট্রাভেলস - টয়োটা এক্সিও',
        brand: 'Toyota',
        model: 'Axio X Grade Soft Touch',
        registration_no: 'দিনাজপুর-গ ১৩-৭৭৮৮',
        car_type: 'সেডান (Sedan)',
        with_driver: true,
        driver_name: 'মো: বাবুল আক্তার',
        driver_contact: '01714-778899',
        rent_per_day: 3200,
        rent_per_hour: 380,
        rent_per_km: 24,
        advance_amount: 500,
        fuel_included: false,
        address: 'বীরগঞ্জ পুরাতন বাসস্ট্যান্ড, বীরগঞ্জ, দিনাজপুর',
        upazila: 'বীরগঞ্জ',
        district: 'দিনাজপুর',
        latitude: 25.8562,
        longitude: 88.6621,
        contact_number: '01714-778899',
        photo: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=800',
        description: 'বীরগঞ্জ, কাহারোল ও সৈয়দপুর এয়ারপোর্ট ড্রপ অ্যান্ড পিকআপ সেবার জন্য বিশ্বস্ত এসি এক্সিও কার।',
        subcategory: 'সেডান (Sedan)',
        serviceType: 'সেডান (Sedan)',
        rating: 4.7,
        reviewCount: 52,
        isApproved: true,
    },
    {
        id: 'car-105',
        vehicle_name: 'পার্বতীপুর সাশ্রয়ী কার রেন্টাল - প্রডো এসইউভি',
        brand: 'Toyota',
        model: 'Land Cruiser Prado 4WD',
        registration_no: 'দিনাজপুর-গ ১৪-৯৯০০',
        car_type: 'এসইউভি (SUV)',
        with_driver: true,
        driver_name: 'মো: আশরাফুল ইসলাম',
        driver_contact: '01715-889900',
        rent_per_day: 7500,
        rent_per_hour: 900,
        rent_per_km: 45,
        advance_amount: 2000,
        fuel_included: false,
        address: 'রেলওয়ে জংশন রোড, পার্বতীপুর, দিনাজপুর',
        upazila: 'পার্বতীপুর',
        district: 'দিনাজপুর',
        latitude: 25.6601,
        longitude: 88.9168,
        contact_number: '01715-889900',
        photo: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800',
        description: 'অফ-রোড ও ভিআইপি প্রটোকল ট্রাভেলের জন্য ৪ হুইল ড্রাইভ লাক্সারি এসইউভি জিওন সেবা।',
        subcategory: 'এসইউভি (SUV)',
        serviceType: 'এসইউভি (SUV)',
        rating: 4.9,
        reviewCount: 41,
        isApproved: true,
    },
    {
        id: 'car-106',
        vehicle_name: 'ফুলবাড়ী ফ্যামিলি ট্যুরস - নোয়া মাইক্রোবাস',
        brand: 'Toyota',
        model: 'Noah Super GL 7 Seater',
        registration_no: 'দিনাজপুর-গ ১৬-৫৫৬৬',
        car_type: 'মাইক্রোবাস (Noah)',
        with_driver: true,
        driver_name: 'মো: রোকনুজ্জামান',
        driver_contact: '01716-990011',
        rent_per_day: 4500,
        rent_per_hour: 550,
        rent_per_km: 32,
        advance_amount: 1000,
        fuel_included: false,
        address: 'পৌরসভা মোড়, ফুলবাড়ী, দিনাজপুর',
        upazila: 'ফুলবাড়ী',
        district: 'দিনাজপুর',
        latitude: 25.5147,
        longitude: 88.8824,
        contact_number: '01716-990011',
        photo: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&q=80&w=800',
        description: '৭-৮ জনের বড় পরিবারের দূরপাল্লার ভ্রমণের জন্য প্রশস্ত ডুয়েল এসি নোয়া মাইক্রোবাস।',
        subcategory: 'মাইক্রোবাস (Noah)',
        serviceType: 'মাইক্রোবাস (Noah)',
        rating: 4.8,
        reviewCount: 78,
        isApproved: true,
    }
];

export default function PrivateCarPublicPage() {
    const [cars, setCars] = useState(FALLBACK_CAR_DATA);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedUpazila, setSelectedUpazila] = useState('সকল উপজেলা');
    const [selectedCategory, setSelectedCategory] = useState('সকল প্রাইভেট কার');
    
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [selectedCar, setSelectedCar] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    const fetchCars = async () => {
        try {
            setLoading(true);
            const res = await fetch(`${apiBaseUrl}/api/private-cars`);
            if (res.ok) {
                const data = await res.json();
                if (data.success && Array.isArray(data.data) && data.data.length > 0) {
                    setCars(data.data);
                    setLoading(false);
                    return;
                }
            }
            setCars(FALLBACK_CAR_DATA);
        } catch (err) {
            setCars(FALLBACK_CAR_DATA);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCars();
    }, []);

    const handleFormSubmit = async (formData) => {
        try {
            setIsSubmitting(true);
            const res = await fetch(`${apiBaseUrl}/api/private-cars`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            const data = await res.json();
            if (res.ok && data.success) {
                setToastMessage('আপনার প্রাইভেট কারের তথ্য সফলভাবে জমা হয়েছে!');
                setIsFormOpen(false);
                fetchCars();
            } else {
                setToastMessage(data.message || 'তথ্য জমা দেওয়া ব্যর্থ হয়েছে।');
            }
        } catch (err) {
            setToastMessage('নেটওয়ার্ক সমস্যা! পরে চেষ্টা করুন।');
        } finally {
            setIsSubmitting(false);
            setTimeout(() => setToastMessage(''), 5000);
        }
    };

    const filteredCars = cars.filter((item) => {
        const matchesUpazila = selectedUpazila === 'সকল উপজেলা' || (item.upazila && item.upazila === selectedUpazila);
        
        const q = searchQuery.toLowerCase().trim();
        const matchesSearch =
            !q ||
            (item.vehicle_name && item.vehicle_name.toLowerCase().includes(q)) ||
            (item.brand && item.brand.toLowerCase().includes(q)) ||
            (item.model && item.model.toLowerCase().includes(q)) ||
            (item.registration_no && item.registration_no.toLowerCase().includes(q)) ||
            (item.driver_name && item.driver_name.toLowerCase().includes(q)) ||
            (item.address && item.address.toLowerCase().includes(q));

        let matchesCategory = true;
        if (selectedCategory !== 'সকল প্রাইভেট কার') {
            matchesCategory = item.subcategory === selectedCategory || item.car_type === selectedCategory;
        }

        return matchesUpazila && matchesSearch && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-slate-50/50 pb-16">
            
            {/* Toast Notification */}
            {toastMessage && (
                <div className="fixed top-5 right-5 z-50 bg-slate-950 text-white px-5 py-3 rounded-2xl shadow-2xl text-xs font-bold flex items-center space-x-2 border border-cyan-500">
                    <FiCheckCircle className="w-4 h-4 text-cyan-400" />
                    <span>{toastMessage}</span>
                </div>
            )}

            {/* Top Navigation Bar */}
            <div className="bg-white border-b border-gray-200/80 sticky top-0 z-30 backdrop-blur-md bg-white/90">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
                    <Link 
                        href="/mistri-seba" 
                        className="inline-flex items-center space-x-2 text-gray-600 hover:text-cyan-900 transition-colors text-xs font-bold bg-gray-100/80 hover:bg-gray-200/80 px-3.5 py-2 rounded-xl"
                    >
                        <FiArrowLeft className="w-4 h-4" />
                        <span>সেবা ডিরেক্টরিতে ফিরে যান</span>
                    </Link>

                    <button
                        onClick={() => setIsFormOpen(true)}
                        className="inline-flex items-center space-x-2 bg-slate-950 hover:bg-cyan-950 text-white text-xs font-extrabold px-4 py-2 rounded-xl shadow-md hover:shadow-lg transition-all"
                    >
                        <FiPlusCircle className="w-4 h-4" />
                        <span>প্রাইভেট কার যুক্ত করুন</span>
                    </button>
                </div>
            </div>

            {/* Hero Header */}
            <div className="bg-gradient-to-r from-slate-950 via-cyan-950 to-blue-900 text-white py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-cyan-500/20 via-transparent to-transparent pointer-events-none" />
                
                <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
                    <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-white/90 text-xs font-bold">
                        <FiTruck className="w-4 h-4 text-cyan-300" />
                        <span>দিনাজপুর জেলা প্রাইভেট কার (Private Car Rental) ডিরেক্টরি</span>
                    </div>

                    <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                        প্রাইভেট কার & কার রেন্টাল সেবা
                    </h1>
                    
                    <p className="text-xs sm:text-sm text-cyan-100/90 font-medium max-w-2xl mx-auto leading-relaxed">
                        বিয়ে, পার পারিবারিক সফর, অফিশিয়াল ট্রিপ বা সৈয়দপুর এয়ারপোর্ট পিকআপ-ড্রপের জন্য দক্ষ ড্রাইভারসহ এসি কার বুকিং করুন।
                    </p>

                    {/* Search & Filter Controls */}
                    <div className="pt-4 grid grid-cols-1 sm:grid-cols-12 gap-3 max-w-3xl mx-auto">
                        <div className="sm:col-span-7 relative">
                            <FiSearch className="absolute left-3.5 top-3.5 text-gray-400 w-4 h-4" />
                            <input
                                type="text"
                                placeholder="কারের নাম, ব্র্যান্ড, ড্রাইভার বা অবস্থান লিখে খুঁজুন..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white text-gray-900 text-xs font-semibold placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 shadow-md"
                            />
                        </div>

                        <div className="sm:col-span-5">
                            <select
                                value={selectedUpazila}
                                onChange={(e) => setSelectedUpazila(e.target.value)}
                                className="w-full px-3.5 py-2.5 rounded-xl bg-white text-gray-900 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-cyan-400 shadow-md cursor-pointer"
                            >
                                {UPAZILAS.map((up) => (
                                    <option key={up} value={up}>{up}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                
                {/* Subcategory Pills */}
                <div className="mb-6 overflow-x-auto pb-2 scrollbar-none">
                    <div className="flex space-x-2">
                        {CAR_CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all ${
                                    selectedCategory === cat
                                        ? 'bg-slate-950 text-white shadow-md'
                                        : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Count Header */}
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-sm font-black text-gray-800 flex items-center space-x-2">
                        <span>উপলব্ধ রেন্টাল প্রাইভেট কার</span>
                        <span className="bg-cyan-100 text-cyan-950 px-2.5 py-0.5 rounded-full text-xs font-black">
                            {filteredCars.length} টি
                        </span>
                    </h2>
                </div>

                {/* Grid of Cars */}
                {loading ? (
                    <div className="text-center py-16">
                        <div className="animate-spin w-8 h-8 border-4 border-cyan-900 border-t-transparent rounded-full mx-auto mb-3" />
                        <p className="text-xs font-bold text-gray-500">প্রাইভেট কারের তথ্য লোড হচ্ছে...</p>
                    </div>
                ) : filteredCars.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center border border-gray-200/80 shadow-xs">
                        <FiShield className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <h3 className="text-sm font-black text-gray-700 mb-1">কোনো প্রাইভেট কার পাওয়া যায়নি</h3>
                        <p className="text-xs text-gray-500 font-medium">অন্য কোনো উপজেলা বা ক্যাটাগরি দিয়ে চেষ্টা করুন।</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredCars.map((item) => {
                            const mapUrl = (item.latitude && item.longitude)
                                ? `https://www.google.com/maps/search/?api=1&query=${item.latitude},${item.longitude}`
                                : (item.address ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.address)}` : null);

                            return (
                                <div 
                                    key={item._id || item.id} 
                                    className="bg-white rounded-3xl border border-gray-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:-translate-y-1"
                                >
                                    <div>
                                        {/* Photo Banner */}
                                        <div className="relative h-44 w-full bg-slate-900 overflow-hidden">
                                            <img 
                                                src={item.photo || 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=800'} 
                                                alt={item.vehicle_name}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                                            
                                            {/* Subcategory Badge */}
                                            <div className="absolute top-3 left-3 bg-cyan-700/90 backdrop-blur-md text-white px-3 py-1 rounded-xl text-[10px] font-black uppercase tracking-wider">
                                                {item.subcategory || item.car_type || 'সেডান (Sedan)'}
                                            </div>

                                            {/* Registration Badge */}
                                            {item.registration_no && (
                                                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md text-slate-900 px-2.5 py-1 rounded-xl text-[10px] font-mono font-black shadow-xs">
                                                    {item.registration_no}
                                                </div>
                                            )}

                                            {/* Specs */}
                                            <div className="absolute bottom-3 left-3 right-3 text-white">
                                                <p className="text-[11px] font-bold text-cyan-200 truncate">
                                                    {item.brand} • {item.model}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="p-5 space-y-3">
                                            <div>
                                                <h3 className="text-sm font-black text-gray-900 line-clamp-1 group-hover:text-cyan-800 transition-colors">
                                                    {item.vehicle_name}
                                                </h3>
                                                <p className="text-xs text-gray-500 font-bold flex items-center space-x-1 mt-1">
                                                    <FiMapPin className="text-cyan-700 w-3.5 h-3.5 flex-shrink-0" />
                                                    <span className="truncate">{item.address || item.upazila}</span>
                                                </p>
                                            </div>

                                            {/* Driver Badge */}
                                            <div className="bg-cyan-50/70 border border-cyan-100 rounded-2xl p-2.5 flex items-center space-x-2.5">
                                                <div className="w-7 h-7 rounded-xl bg-cyan-100 text-cyan-800 flex items-center justify-center flex-shrink-0">
                                                    <FiUserCheck className="w-3.5 h-3.5" />
                                                </div>
                                                <div className="min-w-0 flex-1">
                                                    <p className="text-[10px] font-extrabold text-cyan-800 uppercase tracking-wide">
                                                        {item.with_driver !== false ? 'ড্রাইভার সহ' : 'ড্রাইভার ছাড়া'}
                                                    </p>
                                                    <p className="text-xs font-black text-gray-900 truncate">
                                                        {item.driver_name || 'অভিজ্ঞ প্রাইভেট ড্রাইভার টিম'}
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Rental Rates Summary */}
                                            <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs">
                                                <span className="text-gray-500 font-bold flex items-center space-x-1">
                                                    <FiDollarSign className="text-cyan-700 w-3.5 h-3.5" />
                                                    <span>দৈনিক ভাড়া:</span>
                                                </span>
                                                <span className="font-extrabold text-cyan-950 bg-cyan-50 px-2.5 py-1 rounded-xl">
                                                    ৳{item.rent_per_day} {item.rent_per_hour ? `(৳${item.rent_per_hour}/ঘণ্টা)` : ''}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Action Bar */}
                                    <div className="p-4 bg-gray-50/80 border-t border-gray-100 grid grid-cols-3 gap-2">
                                        <button
                                            onClick={() => {
                                                setSelectedCar(item);
                                                setIsDetailOpen(true);
                                            }}
                                            className="col-span-1 py-2.5 px-2 rounded-xl bg-white hover:bg-gray-100 text-gray-800 text-[11px] font-extrabold border border-gray-200 transition-colors text-center"
                                        >
                                            বিস্তারিত
                                        </button>

                                        {mapUrl ? (
                                            <a
                                                href={mapUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="col-span-1 py-2.5 px-2 rounded-xl bg-cyan-50 hover:bg-cyan-100 text-cyan-950 text-[11px] font-black border border-cyan-200 transition-colors flex items-center justify-center space-x-1"
                                            >
                                                <FiMapPin className="w-3 h-3 text-cyan-700" />
                                                <span>ম্যাপ</span>
                                            </a>
                                        ) : (
                                            <div className="col-span-1" />
                                        )}

                                        <a
                                            href={`tel:${item.contact_number || item.driver_contact}`}
                                            className="col-span-1 py-2.5 px-2 rounded-xl bg-slate-950 hover:bg-cyan-950 text-white text-[11px] font-black flex items-center justify-center space-x-1 shadow-sm transition-colors"
                                        >
                                            <FiPhone className="w-3 h-3" />
                                            <span>কল</span>
                                        </a>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* Modals */}
            <PrivateCarFormModal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleFormSubmit}
                isSubmitting={isSubmitting}
            />

            <PrivateCarDetailModal
                isOpen={isDetailOpen}
                onClose={() => {
                    setIsDetailOpen(false);
                    setSelectedCar(null);
                }}
                car={selectedCar}
            />
        </div>
    );
}
