'use client';
import React, { useState, useEffect } from 'react';
import { FiShoppingBag, FiSearch, FiFilter, FiPlus, FiGrid, FiList, FiRefreshCw, FiMapPin, FiCheckCircle } from 'react-icons/fi';
import Swal from 'sweetalert2';
import { getProducts, createProduct, updateProduct, deleteProduct } from '../../src/features/product/services/productService';
import ProductCard from '../../src/features/product/components/ProductCard';
import ProductDetailModal from '../../src/features/product/components/ProductDetailModal';
import ProductFormModal from '../../src/features/product/components/ProductFormModal';

const categories = [
    'সকল ক্যাটাগরি',
    'পোশাক ও ফ্যাশন',
    'সুপারশপ & গ্রোসারি',
    'কম্পিউটার ও ইলেকট্রনিক্স',
    'জুয়েলারি ও অলংকার',
    'ফার্নিচার ও হোম ডেকোর',
    'কসমেটিক্স & বিউটি',
    'বই ও স্টেশনারি',
    'জুতো ও চামড়াজাত পণ্য',
    'অন্যান্য'
];

const areas = [
    'সকল এলাকা',
    'দিনাজপুর সদর',
    'উপশহর',
    'গনেশতলা',
    'সুইহারী',
    'পুলহাট',
    'বালুবাড়ী',
    'বিরল',
    'বোচাগঞ্জ',
    'ফুলবাড়ী',
    'পার্বতীপুর'
];

const fallbackStores = [
    {
        _id: 'default_1',
        name: 'দিনাজপুর ড্রেস পার্ক & ফ্যাশন',
        category: 'পোশাক ও ফ্যাশন',
        description: 'দিনাজপুরের অন্যতম সেরা পোশাক ব্র্যান্ড। সেরা মানের শার্ট, প্যান্ট, পাঞ্জাবি, শাড়ি ও লেডিস থ্রি-পিস কালেকশন।',
        logo: 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=300&q=80',
        coverImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=80',
        images: [
            'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=800&q=80'
        ],
        address: 'মালদহ পট্টি মার্কেট রোড, দিনাজপুর সদর',
        area: 'দিনাজপুর সদর',
        phone: '01712-889900',
        email: 'dresspark.dinajpur@gmail.com',
        website: 'https://facebook.com/dressparkdinajpur',
        openingTime: '10:00 AM',
        closingTime: '09:30 PM',
        products: ['প্রিমিয়াম কটন পাঞ্জাবি (১৫০০-৩৫০০৳)', 'এক্সক্লুসিভ বেনারসী ও জামদানি শাড়ি', 'ফরমাল শার্ট ও ক্যাজুয়াল টি-শার্ট', 'লেডিস ব্র্যান্ডেড থ্রি-পিস'],
        services: ['ট্রায়াল রুম সুবিধা', 'হোম ডেলিভারি (দিনাজপুর সদর)', 'সাইজ এক্সচেঞ্জ সুবিধা', 'কার্ড ও মোবাইল ব্যাংকিং'],
        paymentMethods: ['ক্যাশ', 'বিকাশ', 'নগদ', 'ডেবিট/ক্রেডিট কার্ড', 'পস'],
        location: 'https://maps.google.com/?q=25.6265,88.6360',
        isFeatured: true,
        isVerified: true,
        status: 'active'
    },
    {
        _id: 'default_2',
        name: 'মেগা মার্ট প্লাস - সুপারশপ',
        category: 'সুপারশপ & গ্রোসারি',
        description: 'এক ছাদের নিচে দৈনিক সকল বাজার, অর্গানিক ফলমূল, দেশি-বিদেশি স্ন্যাকস, ড্রাই ফ্রুটস ও হোম কেয়ার সামগ্রী।',
        logo: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=300&q=80',
        coverImage: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&w=1000&q=80',
        images: [
            'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80'
        ],
        address: 'স্টেশন রোড সংলগ্ন, চারু বাবুর মোড়, দিনাজপুর',
        area: 'দিনাজপুর সদর',
        phone: '01711-223344',
        email: 'info@megamartplus.com',
        website: 'https://megamartplus.com',
        openingTime: '08:00 AM',
        closingTime: '10:00 PM',
        products: ['অরিজিনাল দিনাজপুরের কাটারীভোগ চাল', 'খাঁটি গাওয়া ঘি ও মধু', 'ইম্পোর্টেড চকলেট ও ড্রাই ফ্রুটস', 'হোম অ্যান্ড কিচেন কেয়ার'],
        services: ['ফ্রি পার্কিং স্থান', 'ফাস্ট হোম ডেলিভারি', 'মেম্বারশিপ ক্যাশব্যাক পয়েন্ট'],
        paymentMethods: ['ক্যাশ', 'বিকাশ', 'নগদ', 'রকেট', 'কার্ড'],
        location: 'https://maps.google.com/?q=25.6290,88.6375',
        isFeatured: true,
        isVerified: true,
        status: 'active'
    },
    {
        _id: 'default_3',
        name: 'ডিজিটাল কম্পিউটার ও গ্যাজেট ওয়ার্ল্ড',
        category: 'কম্পিউটার ও ইলেকট্রনিক্স',
        description: 'দিনাজপুরের নির্ভরযোগ্য ল্যাপটপ, ডেক্সটপ, সিসিটিভি ক্যামেরা ও কম্পিউটার পার্টস ভেন্ডর।',
        logo: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=300&q=80',
        coverImage: 'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?auto=format&fit=crop&w=1000&q=80',
        images: [
            'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=800&q=80'
        ],
        address: 'উপশহর ২ নং সেক্টর মার্কেট, দিনাজপুর',
        area: 'উপশহর',
        phone: '01823-445566',
        email: 'sales@dinajpurgadgets.com',
        website: 'https://facebook.com/dinajpurgadgets',
        openingTime: '10:00 AM',
        closingTime: '08:30 PM',
        products: ['ব্র্যান্ডেড কোর i5 / i7 ল্যাপটপ (Asus, Dell, HP)', 'গেমিং পিসি ও গ্রাফিক্স কার্ড', 'ডাহুয়া / হিকভিশন সিসিটিভি ক্যামেরা সেট', 'স্মার্টওয়াচ ও এয়ারপডস'],
        services: ['ওয়ারেন্টি সার্ভিসিং সেন্টার', 'অন-সাইট সিসিটিভি ইনস্টলেশন', 'ইএমআই (EMI) সুবিধা'],
        paymentMethods: ['ক্যাশ', 'বিকাশ', 'ব্যাংক ট্রান্সফার', 'কার্ড (০% EMI)'],
        location: 'https://maps.google.com/?q=25.6350,88.6450',
        isFeatured: false,
        isVerified: true,
        status: 'active'
    },
    {
        _id: 'default_4',
        name: 'রাজবাড়ী জুয়েলার্স & গোল্ড হাউস',
        category: 'জুয়েলারি ও অলংকার',
        description: '২২ ক্যারেট হলের মার্কযুক্ত খাঁটি সোনার গহনা, ডায়মন্ড নোথ ও রূপার ঐতিহ্যবাহী অলংকার সংগ্রাহক।',
        logo: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=300&q=80',
        coverImage: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1000&q=80',
        images: [
            'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80'
        ],
        address: 'সোনার পট্টি, গনেশতলা রোড, দিনাজপুর',
        area: 'গনেশতলা',
        phone: '01715-998877',
        email: 'rajbarijewelers@gmail.com',
        website: 'https://facebook.com/rajbarijewelers',
        openingTime: '11:00 AM',
        closingTime: '08:00 PM',
        products: ['২২ ক্যারেট সোনার ব্রাইডাল নেকলেস সেট', 'হালকা ওজনের গোল্ড চেইন ও রিং', 'ডায়মন্ড নোজপিন ও ইয়াররিং', 'রূপার পায়েল ও থালা-বাটি'],
        services: ['স্বর্ণ পরীক্ষা ও এসিড টেস্ট', 'পুরাতন সোনা এক্সচেঞ্জ সুবিধা', 'কাস্টম ডিজাইন তৈরি'],
        paymentMethods: ['ক্যাশ', 'ব্যাংক ট্রান্সফার', 'ডেবিট/ক্রেডিট কার্ড'],
        location: 'https://maps.google.com/?q=25.6250,88.6350',
        isFeatured: false,
        isVerified: true,
        status: 'active'
    },
    {
        _id: 'default_5',
        name: 'উত্তরবঙ্গ ফার্নিচার গ্যালারি',
        category: 'ফার্নিচার ও হোম ডেকোর',
        description: 'খাঁটি সেগুন কাঠের আধুনিক খাট, সোফা সেট, ডাইনিং টেবিল ও মেলামাইন আলমারির বিশাল সম্ভার।',
        logo: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=300&q=80',
        coverImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80',
        images: [
            'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=800&q=80'
        ],
        address: 'মেডিকেল মোড় সংলগ্ন, সুইহারী, দিনাজপুর',
        area: 'সুইহারী',
        phone: '01730-112233',
        email: 'contact@uttarbangafurniture.com',
        website: 'https://uttarbangafurniture.com',
        openingTime: '09:30 AM',
        closingTime: '09:00 PM',
        products: ['চিটাগং সেগুন কাঠের কিং সাইজ খাট', 'আধুনিক ফ্যাব্রিক সোফা সেট (৫ সিটার)', '৬ চেয়ারের গ্লাস টপ ডাইনিং টেবিল', 'অফিস টেবিল ও এক্সিকিউティブ চেয়ার'],
        services: ['বিনামূল্যে হোম ডেলিভারি (পৌর এলাকা)', '১০ বছরের ঘুনপোকা ওয়ারেন্টি', 'কাস্টম মাপ অনুযায়ী অর্ডার নেওয়া'],
        paymentMethods: ['ক্যাশ', 'বিকাশ', 'নগদ', 'কার্ড'],
        location: 'https://maps.google.com/?q=25.6310,88.6420',
        isFeatured: true,
        isVerified: true,
        status: 'active'
    }
];

const ProductsDisplay = () => {
    const [stores, setStores] = useState(fallbackStores);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    
    // Filters & Search
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('সকল ক্যাটাগরি');
    const [selectedArea, setSelectedArea] = useState('সকল এলাকা');
    const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'

    // Modals
    const [showFormModal, setShowFormModal] = useState(false);
    const [showDetailModal, setShowDetailModal] = useState(false);
    const [selectedStore, setSelectedStore] = useState(null);
    const [editingStore, setEditingStore] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        fetchStores();
    }, [selectedCategory, selectedArea]);

    const fetchStores = async () => {
        try {
            setLoading(true);
            setError(null);
            const params = {};
            if (selectedCategory && selectedCategory !== 'সকল ক্যাটাগরি') {
                params.category = selectedCategory;
            }
            if (selectedArea && selectedArea !== 'সকল এলাকা') {
                params.area = selectedArea;
            }

            const res = await getProducts(params);
            let rawData = res?.data?.data || res?.data || res;
            if (!Array.isArray(rawData)) {
                rawData = [];
            }

            let normalizedStores = rawData.map(item => ({
                ...item,
                name: item.name || item.shopName || item.productName || item.title || 'দিনাজপুর শপিং মল',
                category: item.category || 'অন্যান্য',
                description: item.description || 'দিনাজপুর শহরের নির্ভরযোগ্য কেনাকাটা শপ।',
                address: item.address || item.location || 'দিনাজপুর সদর',
                area: item.area || item.location || 'দিনাজপুর সদর',
                phone: item.phone || item.sellerContact || item.contactPhone || '01700-000000',
                logo: item.logo || (Array.isArray(item.images) && item.images[0] ? item.images[0] : 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=300&q=80'),
                coverImage: item.coverImage || (Array.isArray(item.images) && item.images[1] ? item.images[1] : 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=80'),
                openingTime: item.openingTime || '10:00 AM',
                closingTime: item.closingTime || '09:30 PM',
                isVerified: item.isVerified !== undefined ? Boolean(item.isVerified) : true,
                isFeatured: Boolean(item.isFeatured || item.featured)
            }));

            // Fallback to default stores if API returns empty array without filters
            if (normalizedStores.length === 0 && selectedCategory === 'সকল ক্যাটাগরি' && selectedArea === 'সকল এলাকা') {
                normalizedStores = fallbackStores;
            }

            setStores(normalizedStores.length > 0 ? normalizedStores : fallbackStores);
        } catch (err) {
            console.error('Error fetching shopping stores:', err);
            setStores(fallbackStores);
        } finally {
            setLoading(false);
        }
    };

    // Filter by client search query
    const filteredStores = stores.filter(store => {
        const matchesSearch = !searchTerm.trim() || 
            (store.name && store.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
            (store.shopName && store.shopName.toLowerCase().includes(searchTerm.toLowerCase())) ||
            (store.category && store.category.toLowerCase().includes(searchTerm.toLowerCase())) ||
            (store.description && store.description.toLowerCase().includes(searchTerm.toLowerCase())) ||
            (store.address && store.address.toLowerCase().includes(searchTerm.toLowerCase()));

        return matchesSearch;
    });

    const handleCreateOrUpdate = async (formData) => {
        try {
            setIsSubmitting(true);
            if (editingStore) {
                const id = editingStore._id || editingStore.id;
                await updateProduct(id, formData);
                Swal.fire({
                    icon: 'success',
                    title: 'সফলভাবে হালনাগাদ করা হয়েছে!',
                    text: 'কেনাকাটা শপের তথ্য সফলভাবে পরিবর্তন করা হয়েছে।',
                    confirmButtonColor: '#0E7C7B'
                });
            } else {
                await createProduct(formData);
                Swal.fire({
                    icon: 'success',
                    title: 'সফলভাবে যুক্ত করা হয়েছে!',
                    text: 'নতুন কেনাকাটা শপ ডিরেক্টরিতে যুক্ত করা হয়েছে।',
                    confirmButtonColor: '#0E7C7B'
                });
            }
            setShowFormModal(false);
            setEditingStore(null);
            fetchStores();
        } catch (err) {
            console.error('Error saving store:', err);
            Swal.fire({
                icon: 'error',
                title: 'ত্রুটি!',
                text: 'তথ্য সংরক্ষণ করা সম্ভব হয়নি। আবার চেষ্টা করুন।',
                confirmButtonColor: '#0E7C7B'
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDelete = async (store) => {
        const result = await Swal.fire({
            title: 'আপনি কি নিশ্চিত?',
            text: `"${store.name || store.shopName}" ডিরেক্টরি থেকে মুছে ফেলা হবে!`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#0E7C7B',
            cancelButtonColor: '#6B7280',
            confirmButtonText: 'হ্যাঁ, মুছে ফেলুন',
            cancelButtonText: 'বাতিল'
        });

        if (result.isConfirmed) {
            try {
                const id = store._id || store.id;
                await deleteProduct(id);
                Swal.fire({
                    icon: 'success',
                    title: 'মুছে ফেলা হয়েছে!',
                    confirmButtonColor: '#0E7C7B'
                });
                fetchStores();
            } catch (err) {
                console.error('Error deleting store:', err);
                Swal.fire({
                    icon: 'error',
                    title: 'ত্রুটি!',
                    text: 'মুছে ফেলা সম্ভব হয়নি।',
                    confirmButtonColor: '#0E7C7B'
                });
            }
        }
    };

    const handleOpenEditModal = (store) => {
        setEditingStore(store);
        setShowFormModal(true);
    };

    const handleOpenDetailModal = (store) => {
        setSelectedStore(store);
        setShowDetailModal(true);
    };

    return (
        <div className="bg-white min-h-screen text-[#111111] pb-16">
            
            {/* Header Hero Section */}
            <div className="bg-white border-b border-gray-200 py-10 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div>
                            <div className="flex items-center gap-2 text-[#0E7C7B] text-xs font-bold uppercase tracking-wider mb-2">
                                <FiShoppingBag className="text-base" /> স্মার্ট সিটি কেনাকাটা ডিরেক্টরি
                            </div>
                            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#111111]">
                                কেনাকাটা — Shopping Store
                            </h1>
                            <p className="text-sm text-gray-600 mt-2 max-w-2xl leading-relaxed">
                                দিনাজপুরের সেরা শপিং মল, ব্র্যান্ডেড পোশাকের দোকান, সুপারশপ, ইলেকট্রনিক্স শোরুম ও জুয়েলারি হাউসের তথ্য এক জায়গায়।
                            </p>
                        </div>

                        <button
                            onClick={() => { setEditingStore(null); setShowFormModal(true); }}
                            className="px-6 py-3 bg-[#0E7C7B] text-white hover:bg-[#0E7C7B]/90 rounded-xl text-xs font-bold transition-all shadow-md flex items-center justify-center gap-2 self-start md:self-auto"
                        >
                            <FiPlus className="text-base" /> নতুন শপ যুক্ত করুন
                        </button>
                    </div>

                    {/* Filter & Search Bar */}
                    <div className="mt-8 bg-white border border-gray-200 rounded-2xl p-4 shadow-sm space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                            
                            {/* Search Input */}
                            <div className="relative lg:col-span-2">
                                <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                                <input
                                    type="text"
                                    placeholder="দোকান বা পণ্যের নাম দিয়ে খুঁজুন..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs text-[#111111] focus:outline-none focus:border-[#0E7C7B] focus:bg-white"
                                />
                            </div>

                            {/* Area Select */}
                            <div className="relative">
                                <FiMapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                                <select
                                    value={selectedArea}
                                    onChange={(e) => setSelectedArea(e.target.value)}
                                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs text-[#111111] focus:outline-none focus:border-[#0E7C7B] focus:bg-white appearance-none cursor-pointer"
                                >
                                    {areas.map((ar, idx) => (
                                        <option key={idx} value={ar}>{ar}</option>
                                    ))}
                                </select>
                            </div>

                            {/* View Toggle */}
                            <div className="flex items-center gap-2 justify-end">
                                <button
                                    onClick={fetchStores}
                                    className="p-2.5 text-gray-600 hover:text-[#0E7C7B] bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-xl transition-colors"
                                    title="রিফ্রেশ"
                                >
                                    <FiRefreshCw />
                                </button>

                                <div className="flex bg-gray-100 p-1 rounded-xl border border-gray-200">
                                    <button
                                        onClick={() => setViewMode('grid')}
                                        className={`p-2 rounded-lg text-xs font-semibold transition-colors ${viewMode === 'grid' ? 'bg-[#0E7C7B] text-white shadow-sm' : 'text-gray-600 hover:text-[#111111]'}`}
                                        title="গ্রিড ভিউ"
                                    >
                                        <FiGrid />
                                    </button>
                                    <button
                                        onClick={() => setViewMode('list')}
                                        className={`p-2 rounded-lg text-xs font-semibold transition-colors ${viewMode === 'list' ? 'bg-[#0E7C7B] text-white shadow-sm' : 'text-gray-600 hover:text-[#111111]'}`}
                                        title="লিস্ট ভিউ"
                                    >
                                        <FiList />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Category Pills */}
                        <div className="flex items-center gap-2 overflow-x-auto pt-2 pb-1 no-scrollbar border-t border-gray-100">
                            {categories.map((cat, idx) => {
                                const isActive = selectedCategory === cat;
                                return (
                                    <button
                                        key={idx}
                                        onClick={() => setSelectedCategory(cat)}
                                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${isActive ? 'bg-[#0E7C7B] text-white shadow-sm' : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200'}`}
                                    >
                                        {cat}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content Body */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
                
                {/* Status Bar */}
                <div className="flex items-center justify-between text-xs text-gray-500 mb-6">
                    <p>
                        মোট <span className="font-bold text-[#111111]">{filteredStores.length}</span> টি কেনাকাটা শপ পাওয়া গেছে
                    </p>
                    {searchTerm && (
                        <button
                            onClick={() => setSearchTerm('')}
                            className="text-[#0E7C7B] hover:underline font-semibold"
                        >
                            অনুসন্ধান ফিল্টার মুছুন
                        </button>
                    )}
                </div>

                {/* Loading State */}
                {loading && (
                    <div className="py-20 text-center space-y-3">
                        <div className="w-10 h-10 border-4 border-[#0E7C7B] border-t-transparent rounded-full animate-spin mx-auto" />
                        <p className="text-xs text-gray-500 font-semibold">কেনাকাটা শপ তালিকা লোড হচ্ছে...</p>
                    </div>
                )}

                {/* Error State */}
                {!loading && error && (
                    <div className="py-16 text-center bg-gray-50 rounded-2xl border border-gray-200 p-8 space-y-4">
                        <p className="text-sm font-bold text-red-600">{error}</p>
                        <button
                            onClick={fetchStores}
                            className="px-5 py-2.5 bg-[#0E7C7B] text-white rounded-xl text-xs font-bold shadow"
                        >
                            আবার চেষ্টা করুন
                        </button>
                    </div>
                )}

                {/* Empty State */}
                {!loading && !error && filteredStores.length === 0 && (
                    <div className="py-20 text-center bg-gray-50 rounded-2xl border border-gray-200 p-8 space-y-4">
                        <div className="w-16 h-16 bg-[#0E7C7B]/10 text-[#0E7C7B] rounded-full flex items-center justify-center text-2xl mx-auto">
                            <FiShoppingBag />
                        </div>
                        <h3 className="text-lg font-bold text-[#111111]">কোনো কেনাকাটা শপ পাওয়া যায়নি</h3>
                        <p className="text-xs text-gray-500 max-w-md mx-auto">
                            আপনার অনুসন্ধানের সাথে মিলে যায় এমন কোনো তথ্য পাওয়া যায়নি। ফিল্টার পরিমার্জন করুন বা নতুন শপ যুক্ত করুন।
                        </p>
                        <button
                            onClick={() => { setSearchTerm(''); setSelectedCategory('সকল ক্যাটাগরি'); setSelectedArea('সকল এলাকা'); }}
                            className="px-5 py-2.5 bg-[#0E7C7B] text-white rounded-xl text-xs font-bold shadow"
                        >
                            সকল ফিল্টার রিসেট করুন
                        </button>
                    </div>
                )}

                {/* Store Grid / List Display */}
                {!loading && !error && filteredStores.length > 0 && (
                    <div className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
                        {filteredStores.map((store) => (
                            <ProductCard
                                key={store._id || store.id || Math.random()}
                                item={store}
                                viewMode={viewMode}
                                onViewDetails={handleOpenDetailModal}
                                onEdit={handleOpenEditModal}
                                onDelete={handleDelete}
                            />
                        ))}
                    </div>
                )}
            </div>

            {/* Modals */}
            <ProductFormModal
                isOpen={showFormModal}
                onClose={() => { setShowFormModal(false); setEditingStore(null); }}
                onSubmit={handleCreateOrUpdate}
                initialData={editingStore}
                isSubmitting={isSubmitting}
            />

            <ProductDetailModal
                isOpen={showDetailModal}
                onClose={() => { setShowDetailModal(false); setSelectedStore(null); }}
                store={selectedStore}
            />
        </div>
    );
};

export default ProductsDisplay;
