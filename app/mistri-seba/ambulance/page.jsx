'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    FiSearch, FiMapPin, FiPhone, FiCheckCircle, 
    FiPlusCircle, FiArrowLeft, FiTruck, FiDollarSign, FiShield, FiNavigation, FiUserCheck, FiClock
} from 'react-icons/fi';
import AmbulanceFormModal from '../../../src/features/ambulance/components/AmbulanceFormModal';
import AmbulanceDetailModal from '../../../src/features/ambulance/components/AmbulanceDetailModal';

const UPAZILAS = [
    'সকল উপজেলা', 'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const AMBULANCE_CATEGORIES = [
    'সকল অ্যাম্বুলেন্স',
    'আইসিইউ অ্যাম্বুলেন্স',
    'এসি অ্যাম্বুলেন্স',
    'নন-এসি অ্যাম্বুলেন্স',
    'ফ্রিজিং অ্যাম্বুলেন্স'
];

const FALLBACK_AMBULANCE_DATA = [
    {
        id: 'amb-101',
        vehicle_name: 'দিনাজপুর ২৫০ শয্যা জেনারেল হাসপাতাল আইসিইউ অ্যাম্বুলেন্স',
        brand: 'Toyota',
        model: 'HiAce High Roof ICU Ambulance',
        registration_no: 'দিনাজপুর-ছ ১১-২৪৫৬',
        with_driver: true,
        driver_name: 'মো: রফিকুল ইসলাম',
        driver_contact: '01711-889911',
        rent_per_day: 4500,
        rent_per_km: 35,
        rent_per_hour: 500,
        advance_amount: 1000,
        address: '২৫০ শয্যা জেনারেল হাসপাতাল প্রাঙ্গণ, দিনাজপুর সদর',
        upazila: 'দিনাজপুর সদর',
        district: 'দিনাজপুর',
        latitude: 25.6245,
        longitude: 88.6385,
        contact_number: '01711-889911',
        photo: 'https://images.unsplash.com/photo-1587745416684-47953f16f02f?auto=format&fit=crop&q=80&w=800',
        description: '২৪ ঘণ্টা জরুরি সেবা। সম্পূর্ণ লাইফ সাপোর্ট ভেন্টিলেটর, অক্সিজেন সিলিন্ডার, কার্ডিয়াক মনিটর ও প্রশিক্ষণপ্রাপ্ত প্যারামেডিক স্টাফ সুবিধাসহ দিনাজপুরের শীর্ষ আইসিইউ অ্যাম্বুলেন্স।',
        subcategory: 'আইসিইউ অ্যাম্বুলেন্স',
        serviceType: 'আইসিইউ অ্যাম্বুলেন্স',
        rating: 4.9,
        reviewCount: 98,
        isApproved: true,
    },
    {
        id: 'amb-102',
        vehicle_name: 'এম আব্দুর রহিম মেডিকেল কলেজ জরুরি এসি অ্যাম্বুলেন্স',
        brand: 'Toyota',
        model: 'LiteAce AC Patient Transport',
        registration_no: 'দিনাজপুর-ছ ১২-৫৫৮৯',
        with_driver: true,
        driver_name: 'মো: শফিকুল আলম',
        driver_contact: '01712-990022',
        rent_per_day: 3500,
        rent_per_km: 28,
        rent_per_hour: 400,
        advance_amount: 500,
        address: 'এম আব্দুর রহিম মেডিকেল কলেজ গেট, সুইহারী, দিনাজপুর সদর',
        upazila: 'দিনাজপুর সদর',
        district: 'দিনাজপুর',
        latitude: 25.6279,
        longitude: 88.6332,
        contact_number: '01712-990022',
        photo: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=800',
        description: 'ঢাকা, রংপুর, বগুড়াসহ দেশের যেকোনো প্রান্তে আশঙ্কাজনক রোগী পরিবহনে শীতাতপ নিয়ন্ত্রিত আধুনিক অ্যাম্বুলেন্স। স্ট্র্যাচার ও সার্বক্ষণিক অক্সিজেন লভ্য।',
        subcategory: 'এসি অ্যাম্বুলেন্স',
        serviceType: 'এসি অ্যাম্বুলেন্স',
        rating: 4.8,
        reviewCount: 76,
        isApproved: true,
    },
    {
        id: 'amb-103',
        vehicle_name: 'দিনাজপুর রেড ক্রিসেন্ট ফ্রিজিং অ্যাম্বুলেন্স',
        brand: 'Nissan',
        model: 'Urvan Cryo Freezing Transport',
        registration_no: 'দিনাজপুর-ছ ১০-৯৯৮১',
        with_driver: true,
        driver_name: 'মো: আমজাদ হোসেন',
        driver_contact: '01713-112233',
        rent_per_day: 5500,
        rent_per_km: 40,
        rent_per_hour: 600,
        advance_amount: 1500,
        address: 'রেড ক্রিসেন্ট ভবন, কালীতলা, দিনাজপুর সদর',
        upazila: 'দিনাজপুর সদর',
        district: 'দিনাজপুর',
        latitude: 25.6291,
        longitude: 88.6412,
        contact_number: '01713-112233',
        photo: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800',
        description: 'মরদেহ দীর্ঘ দূরত্বের গন্তব্যে অক্ষত পরিবহনে ফ্রিজিং ডিফ্রিজার সুবিধাসম্পন্ন বিশেষায়িত অ্যাম্বুলেন্স সেবা। তাপমাত্রা ডিজিটাল ডিসপ্লে নিয়ন্ত্রিত।',
        subcategory: 'ফ্রিজিং অ্যাম্বুলেন্স',
        serviceType: 'ফ্রিজিং অ্যাম্বুলেন্স',
        rating: 5.0,
        reviewCount: 42,
        isApproved: true,
    },
    {
        id: 'amb-104',
        vehicle_name: 'বীরগঞ্জ উপজেলা সেন্ট্রাল এসি অ্যাম্বুলেন্স',
        brand: 'Hyundai',
        model: 'H-1 Starex Emergency Care',
        registration_no: 'দিনাজপুর-ছ ১৩-৪০৭৭',
        with_driver: true,
        driver_name: 'মো: জাহাঙ্গীর আলম',
        driver_contact: '01714-223344',
        rent_per_day: 3200,
        rent_per_km: 25,
        rent_per_hour: 350,
        advance_amount: 500,
        address: 'বীরগঞ্জ স্বাস্থ্য কমপ্লেক্স মোড়, বীরগঞ্জ, দিনাজপুর',
        upazila: 'বীরগঞ্জ',
        district: 'দিনাজপুর',
        latitude: 25.8562,
        longitude: 88.6621,
        contact_number: '01714-223344',
        photo: 'https://images.unsplash.com/photo-1587745416684-47953f16f02f?auto=format&fit=crop&q=80&w=800',
        description: 'বীরগঞ্জ, কাহারোল ও বোচাগঞ্জ এলাকার রোগীদের দ্রুত মেডিকেল স্থানান্তর নিশ্চিত করতে দ্রুতগামী এসি অ্যাম্বুলেন্স সেবা।',
        subcategory: 'এসি অ্যাম্বুলেন্স',
        serviceType: 'এসি অ্যাম্বুলেন্স',
        rating: 4.7,
        reviewCount: 55,
        isApproved: true,
    },
    {
        id: 'amb-105',
        vehicle_name: 'পার্বতীপুর জংশন ২৪/৭ নন-এসি অ্যাম্বুলেন্স',
        brand: 'Toyota',
        model: 'HiAce Standard Ambulance',
        registration_no: 'দিনাজপুর-ছ ১৪-১১২২',
        with_driver: true,
        driver_name: 'মো: সাইদুল ইসলাম',
        driver_contact: '01715-334455',
        rent_per_day: 2500,
        rent_per_km: 20,
        rent_per_hour: 300,
        advance_amount: 300,
        address: 'রেলওয়ে জংশন মোড়, পার্বতীপুর, দিনাজপুর',
        upazila: 'পার্বতীপুর',
        district: 'দিনাজপুর',
        latitude: 25.6601,
        longitude: 88.9168,
        contact_number: '01715-334455',
        photo: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=800',
        description: 'কম খরচে দ্রুত সময়ে স্বল্প ও মাঝারি দূরত্বে রোগী পৌঁছাতে সাশ্রয়ী নন-এসি অ্যাম্বুলেন্স সার্ভিস।',
        subcategory: 'নন-এসি অ্যাম্বুলেন্স',
        serviceType: 'নন-এসি অ্যাম্বুলেন্স',
        rating: 4.6,
        reviewCount: 38,
        isApproved: true,
    },
    {
        id: 'amb-106',
        vehicle_name: 'ফুলবাড়ী লাইফ সেভার্স আইসিইউ অ্যাম্বুলেন্স',
        brand: 'Toyota',
        model: 'HiAce Vent Care Ambulance',
        registration_no: 'দিনাজপুর-ছ ১৫-৭৭৮৮',
        with_driver: true,
        driver_name: 'মো: এরশাদ আলী',
        driver_contact: '01716-445566',
        rent_per_day: 4800,
        rent_per_km: 36,
        rent_per_hour: 550,
        advance_amount: 1000,
        address: 'মেডিকেল রোড, ফুলবাড়ী, দিনাজপুর',
        upazila: 'ফুলবাড়ী',
        district: 'দিনাজপুর',
        latitude: 25.5147,
        longitude: 88.8824,
        contact_number: '01716-445566',
        photo: 'https://images.unsplash.com/photo-1587745416684-47953f16f02f?auto=format&fit=crop&q=80&w=800',
        description: 'দক্ষিণ দিনাজপুর অঞ্চলে সংকটাপন্ন রোগীদের আধুনিক ভেন্টিলেশন ও লাইফ সাপোর্ট দিয়ে বিশেষায়িত হাসপাতালে প্রেরণে সার্বক্ষণিক নিয়োজিত।',
        subcategory: 'আইসিইউ অ্যাম্বুলেন্স',
        serviceType: 'আইসিইউ অ্যাম্বুলেন্স',
        rating: 4.9,
        reviewCount: 62,
        isApproved: true,
    }
];

export default function AmbulancePublicPage() {
    const [ambulances, setAmbulances] = useState(FALLBACK_AMBULANCE_DATA);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedUpazila, setSelectedUpazila] = useState('সকল উপজেলা');
    const [selectedCategory, setSelectedCategory] = useState('সকল অ্যাম্বুলেন্স');
    
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [selectedAmbulance, setSelectedAmbulance] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    const fetchAmbulances = async () => {
        try {
            setLoading(true);
            const res = await fetch(`${apiBaseUrl}/api/ambulances`);
            if (res.ok) {
                const data = await res.json();
                if (data.success && Array.isArray(data.data) && data.data.length > 0) {
                    setAmbulances(data.data);
                    setLoading(false);
                    return;
                }
            }
            setAmbulances(FALLBACK_AMBULANCE_DATA);
        } catch (err) {
            setAmbulances(FALLBACK_AMBULANCE_DATA);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAmbulances();
    }, []);

    const handleFormSubmit = async (formData) => {
        try {
            setIsSubmitting(true);
            const res = await fetch(`${apiBaseUrl}/api/ambulances`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            const data = await res.json();
            if (res.ok && data.success) {
                setToastMessage('আপনার অ্যাম্বুলেন্স সেবার তথ্য সফলভাবে জমা হয়েছে!');
                setIsFormOpen(false);
                fetchAmbulances();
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

    const filteredAmbulances = ambulances.filter((item) => {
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
        if (selectedCategory !== 'সকল অ্যাম্বুলেন্স') {
            matchesCategory = item.subcategory === selectedCategory || item.serviceType === selectedCategory;
        }

        return matchesUpazila && matchesSearch && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-slate-50/50 pb-16">
            
            {/* Toast Notification */}
            {toastMessage && (
                <div className="fixed top-5 right-5 z-50 bg-slate-950 text-white px-5 py-3 rounded-2xl shadow-2xl text-xs font-bold flex items-center space-x-2 border border-red-500">
                    <FiCheckCircle className="w-4 h-4 text-red-400" />
                    <span>{toastMessage}</span>
                </div>
            )}

            {/* Top Navigation Bar */}
            <div className="bg-white border-b border-gray-200/80 sticky top-0 z-30 backdrop-blur-md bg-white/90">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
                    <Link 
                        href="/mistri-seba" 
                        className="inline-flex items-center space-x-2 text-gray-600 hover:text-red-900 transition-colors text-xs font-bold bg-gray-100/80 hover:bg-gray-200/80 px-3.5 py-2 rounded-xl"
                    >
                        <FiArrowLeft className="w-4 h-4" />
                        <span>সেবা ডিরেক্টরিতে ফিরে যান</span>
                    </Link>

                    <button
                        onClick={() => setIsFormOpen(true)}
                        className="inline-flex items-center space-x-2 bg-slate-950 hover:bg-red-950 text-white text-xs font-extrabold px-4 py-2 rounded-xl shadow-md hover:shadow-lg transition-all"
                    >
                        <FiPlusCircle className="w-4 h-4" />
                        <span>অ্যাম্বুলেন্স যুক্ত করুন</span>
                    </button>
                </div>
            </div>

            {/* Hero Header */}
            <div className="bg-gradient-to-r from-slate-950 via-rose-950 to-red-900 text-white py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-red-500/20 via-transparent to-transparent pointer-events-none" />
                
                <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
                    <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-white/90 text-xs font-bold">
                        <FiTruck className="w-4 h-4 text-red-400" />
                        <span>দিনাজপুর জেলা জরুরি অ্যাম্বুলেন্স (Ambulance) ডিরেক্টরি</span>
                    </div>

                    <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                        জরুরি অ্যাম্বুলেন্স & পেশেন্ট ট্রান্সপোর্ট
                    </h1>
                    
                    <p className="text-xs sm:text-sm text-red-100/90 font-medium max-w-2xl mx-auto leading-relaxed">
                        আইসিইউ ভেন্টিলেটর, এসি, নন-এসি ও মরদেহবাহী ফ্রিজিং অ্যাম্বুলেন্সের ড্রাইভার নম্বর, ভাড়ার হার ও লোকেশন সরাসরি বুকিং করুন।
                    </p>

                    {/* Search & Filter Controls */}
                    <div className="pt-4 grid grid-cols-1 sm:grid-cols-12 gap-3 max-w-3xl mx-auto">
                        <div className="sm:col-span-7 relative">
                            <FiSearch className="absolute left-3.5 top-3.5 text-gray-400 w-4 h-4" />
                            <input
                                type="text"
                                placeholder="অ্যাম্বুলেন্সের নাম, ব্র্যান্ড, ড্রাইভার বা অবস্থান লিখে খুঁজুন..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white text-gray-900 text-xs font-semibold placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-400 shadow-md"
                            />
                        </div>

                        <div className="sm:col-span-5">
                            <select
                                value={selectedUpazila}
                                onChange={(e) => setSelectedUpazila(e.target.value)}
                                className="w-full px-3.5 py-2.5 rounded-xl bg-white text-gray-900 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-red-400 shadow-md cursor-pointer"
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
                        {AMBULANCE_CATEGORIES.map((cat) => (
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
                        <span>উপলব্ধ জরুরি অ্যাম্বুলেন্স</span>
                        <span className="bg-red-100 text-red-950 px-2.5 py-0.5 rounded-full text-xs font-black">
                            {filteredAmbulances.length} টি
                        </span>
                    </h2>
                </div>

                {/* Grid of Ambulances */}
                {loading ? (
                    <div className="text-center py-16">
                        <div className="animate-spin w-8 h-8 border-4 border-red-900 border-t-transparent rounded-full mx-auto mb-3" />
                        <p className="text-xs font-bold text-gray-500">অ্যাম্বুলেন্সের তথ্য লোড হচ্ছে...</p>
                    </div>
                ) : filteredAmbulances.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center border border-gray-200/80 shadow-xs">
                        <FiShield className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <h3 className="text-sm font-black text-gray-700 mb-1">কোনো অ্যাম্বুলেন্স পাওয়া যায়নি</h3>
                        <p className="text-xs text-gray-500 font-medium">অন্য কোনো উপজেলা বা ক্যাটাগরি দিয়ে চেষ্টা করুন।</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredAmbulances.map((item) => {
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
                                                src={item.photo || 'https://images.unsplash.com/photo-1587745416684-47953f16f02f?auto=format&fit=crop&q=80&w=800'} 
                                                alt={item.vehicle_name}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                                            
                                            {/* Subcategory Badge */}
                                            <div className="absolute top-3 left-3 bg-red-600/90 backdrop-blur-md text-white px-3 py-1 rounded-xl text-[10px] font-black uppercase tracking-wider">
                                                {item.subcategory || item.serviceType || 'আইসিইউ অ্যাম্বুলেন্স'}
                                            </div>

                                            {/* Registration Badge */}
                                            {item.registration_no && (
                                                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md text-slate-900 px-2.5 py-1 rounded-xl text-[10px] font-mono font-black shadow-xs">
                                                    {item.registration_no}
                                                </div>
                                            )}

                                            {/* Model Specs */}
                                            <div className="absolute bottom-3 left-3 right-3 text-white">
                                                <p className="text-[11px] font-bold text-red-200 truncate">
                                                    {item.brand} • {item.model}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="p-5 space-y-3">
                                            <div>
                                                <h3 className="text-sm font-black text-gray-900 line-clamp-1 group-hover:text-red-800 transition-colors">
                                                    {item.vehicle_name}
                                                </h3>
                                                <p className="text-xs text-gray-500 font-bold flex items-center space-x-1 mt-1">
                                                    <FiMapPin className="text-red-700 w-3.5 h-3.5 flex-shrink-0" />
                                                    <span className="truncate">{item.address || item.upazila}</span>
                                                </p>
                                            </div>

                                            {/* Driver Badge */}
                                            <div className="bg-red-50/70 border border-red-100 rounded-2xl p-2.5 flex items-center space-x-2.5">
                                                <div className="w-7 h-7 rounded-xl bg-red-100 text-red-800 flex items-center justify-center flex-shrink-0">
                                                    <FiUserCheck className="w-3.5 h-3.5" />
                                                </div>
                                                <div className="min-w-0 flex-1">
                                                    <p className="text-[10px] font-extrabold text-red-800 uppercase tracking-wide">
                                                        {item.with_driver !== false ? 'ড্রাইভার সহ' : 'ড্রাইভার ছাড়া'}
                                                    </p>
                                                    <p className="text-xs font-black text-gray-900 truncate">
                                                        {item.driver_name || 'অভিজ্ঞ ড্রাইভার টিম'}
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Rental Rates Summary */}
                                            <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs">
                                                <span className="text-gray-500 font-bold flex items-center space-x-1">
                                                    <FiDollarSign className="text-red-700 w-3.5 h-3.5" />
                                                    <span>দৈনিক ভাড়া:</span>
                                                </span>
                                                <span className="font-extrabold text-red-950 bg-red-50 px-2.5 py-1 rounded-xl">
                                                    ৳{item.rent_per_day} {item.rent_per_km ? `(৳${item.rent_per_km}/কিমি)` : ''}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Action Bar */}
                                    <div className="p-4 bg-gray-50/80 border-t border-gray-100 grid grid-cols-3 gap-2">
                                        <button
                                            onClick={() => {
                                                setSelectedAmbulance(item);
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
                                                className="col-span-1 py-2.5 px-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-950 text-[11px] font-black border border-red-200 transition-colors flex items-center justify-center space-x-1"
                                            >
                                                <FiMapPin className="w-3 h-3 text-red-700" />
                                                <span>ম্যাপ</span>
                                            </a>
                                        ) : (
                                            <div className="col-span-1" />
                                        )}

                                        <a
                                            href={`tel:${item.contact_number || item.driver_contact}`}
                                            className="col-span-1 py-2.5 px-2 rounded-xl bg-slate-950 hover:bg-red-950 text-white text-[11px] font-black flex items-center justify-center space-x-1 shadow-sm transition-colors"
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
            <AmbulanceFormModal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleFormSubmit}
                isSubmitting={isSubmitting}
            />

            <AmbulanceDetailModal
                isOpen={isDetailOpen}
                onClose={() => {
                    setIsDetailOpen(false);
                    setSelectedAmbulance(null);
                }}
                ambulance={selectedAmbulance}
            />
        </div>
    );
}
