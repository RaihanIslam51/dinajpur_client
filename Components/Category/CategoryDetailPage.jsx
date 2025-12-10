'use client';
import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

const CategoryDetailPage = () => {
    const params = useParams();
    const searchParams = useSearchParams();
    const [category, setCategory] = useState(null);
    const [entries, setEntries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedSubcategory, setSelectedSubcategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [showSubcategoryList, setShowSubcategoryList] = useState(false);
    const [selectedEntry, setSelectedEntry] = useState(null);
    const [showModal, setShowModal] = useState(false);

    // Map category names to icon filenames
    const getCategoryIcon = (name) => {
        const iconMap = {
            'ডাক্তার': 'doctor.png',
            'হাসপাতাল': 'hospital.png',
            'বাস সেবা': 'bus.png',
            'গাড়ি ভাড়া': 'car-wash.png',
            'আজকের বাজার দর': 'market.png',
            'দর্শনীয় স্থান': 'park.png',
            'বাসা ভাড়া': 'residential.png',
            'কেনাকাটা': 'shop.png',
            'ফায়ার সার্ভিস': 'car.png',
            'রক্ত সেবা': 'blood.png',
            'মিস্ত্রি সেবা': 'mechanic.png',
            'বিবাহ সেবা': 'couple.png',
            'থানা পুলিশ': 'policeman.png',
            'হোটেল': '5-stars.png',
            'রেস্টুরেন্ট': 'restaurant.png',
            'পৌরসেবা': 'municipal.png',
            'শিক্ষা প্রতিষ্ঠান': 'university.png',
            'শিক্ষক তালিকা': 'teacher.png',
            'ডায়াগনস্টিক সেন্টার': 'diagnostics.png',
            'কুরিয়ার সেবা': 'delivery-courier.png',
            'ট্রেন সেবা': 'train.png',
            'বিদ্যুৎ অফিস': 'idea.png',
            'জরুরি সেবা': 'service.png',
            'চাকরি তথ্য': 'job.png',
            'উদ্যোক্তা কর্নার': 'entrepreneur.png',
            'ফ্ল্যাট ও জমি': 'office.png',
        };
        return iconMap[name] || 'default.png';
    };

    // Map subcategory names to icon filenames
    const getSubcategoryIcon = (subcategoryName, categoryName) => {
        // For doctor subcategories
        if (categoryName === 'ডাক্তার') {
            const doctorIcons = {
                'হৃদযন্ত্র বিষয়ক': 'doctor.png',
                'সার্জারি বিষয়ক': 'doctor.png',
                'ডেন্টিস্ট্রি': 'doctor.png',
                'চর্ম ও যৌন রোগ বিষয়ক': 'doctor.png',
                'ডায়াবেটিস ও হরমোন': 'doctor.png',
                'নাক, কান ও গলা বিষয়ক': 'doctor.png',
                'চক্ষু বিষয়ক': 'doctor.png',
                'লিভার বিষয়ক': 'doctor.png',
                'ইউরোলজি': 'doctor.png',
                'গর্ভধারণ বিষয়ক': 'doctor.png',
                'ঔষধ/খাবার': 'doctor.png',
                'ল্যাপারো সার্জারি': 'doctor.png',
                'কার্ডিওনিক বিষয়ক': 'doctor.png',
                'কিডনি রোগ বিষয়ক': 'doctor.png',
                'নিউরোলজি বিষয়ক': 'doctor.png',
                'স্নায়ু রোগ বিষয়ক': 'doctor.png',
                'পুষ্টি বিষয়ক': 'doctor.png',
                'ক্যান্সার বিষয়ক': 'doctor.png',
                'অর্থোপেডিক': 'doctor.png',
                'ব্যথা বিষয়ক': 'doctor.png',
                'শিশু রোগ বিষয়ক': 'doctor.png',
                'ফিজিক্যাল মেডিসিন': 'doctor.png',
                'ফিজিওথেরাপি': 'doctor.png',
                'প্লাস্টিক সার্জারি': 'doctor.png',
                'আচরণ, রক্তচাপ ইত্যাদি বিষয়ক': 'doctor.png',
                'অ্যানেস্থেসিওলজি': 'doctor.png',
                'পশু চিকিৎসক': 'doctor.png'
            };
            return doctorIcons[subcategoryName] || 'doctor.png';
        }
        
        // For mistri seba subcategories
        if (categoryName === 'মিস্ত্রি সেবা') {
            return 'mechanic.png';
        }
        
        // For wedding service subcategories
        if (categoryName === 'বিবাহ সেবা') {
            return 'couple.png';
        }
        
        // For car rent subcategories
        if (categoryName === 'গাড়ি ভাড়া') {
            return 'car-wash.png';
        }
        
        // For education subcategories
        if (categoryName === 'শিক্ষা প্রতিষ্ঠান') {
            return 'university.png';
        }
        
        // Default to category icon
        return getCategoryIcon(categoryName);
    };

    // Generate slug from category name (supports Bengali)
    const getCategorySlug = (name) => {
        return name
            .toLowerCase()
            .trim()
            .replace(/\s+/g, '-')
            .replace(/[^\w\u0980-\u09FF\-]+/g, '')
            .replace(/\-\-+/g, '-');
    };

    useEffect(() => {
        // Get subcategory from URL query parameter
        const subcategoryParam = searchParams.get('subcategory');
        if (subcategoryParam) {
            setSelectedSubcategory(decodeURIComponent(subcategoryParam));
            setShowSubcategoryList(false);
        }
        fetchCategoryAndEntries();
    }, [params, searchParams]);

    const fetchCategoryAndEntries = async () => {
        try {
            setLoading(true);
            // Fetch all categories to find the matching one
            const categoriesResponse = await fetch(process.env.NEXT_PUBLIC_API_BASE_URL + '/api/categories');
            if (categoriesResponse.ok) {
                const categoriesData = await categoriesResponse.json();
                if (categoriesData.success) {
                    // Decode the URL parameter to handle Bengali characters
                    const decodedSlug = decodeURIComponent(params.slug);
                    
                    // Find category by slug - normalize both the slug and category name
                    const foundCategory = categoriesData.data.find(cat => {
                        // Try matching with slug format
                        const catSlug = cat.name
                            .toLowerCase()
                            .replace(/\s+/g, '-')
                            .replace(/[^\w\u0980-\u09FF\-]+/g, '')
                            .replace(/\-\-+/g, '-');
                        
                        // Also try direct name match (for Bengali URLs)
                        const nameMatch = cat.name.toLowerCase() === decodedSlug.toLowerCase();
                        const slugMatch = catSlug === decodedSlug.toLowerCase();
                        
                        return (nameMatch || slugMatch) && cat.status === 'active';
                    });
                    
                    if (foundCategory) {
                        setCategory(foundCategory);
                        
                        // Check if category has subcategories and no subcategory is selected
                        const subcategoryParam = searchParams.get('subcategory');
                        if (foundCategory.subcategories && foundCategory.subcategories.length > 0 && !subcategoryParam) {
                            // Show subcategory list instead of entries
                            setShowSubcategoryList(true);
                            setEntries([]);
                        } else {
                            setShowSubcategoryList(false);
                            // Fetch entries for this category
                            const entriesResponse = await fetch(
                                process.env.NEXT_PUBLIC_API_BASE_URL + '/api/categories/entries/all?categoryId=' + foundCategory._id + '&status=active'
                            );
                            if (entriesResponse.ok) {
                                const entriesData = await entriesResponse.json();
                                if (entriesData.success) {
                                    // Filter entries that match the category
                                    const categoryEntries = entriesData.data.filter(entry => 
                                        entry.status === 'active' && 
                                        entry.categoryId === foundCategory._id
                                    );
                                    setEntries(categoryEntries);
                                }
                            }
                        }
                    }
                }
            }
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    const filteredEntries = entries.filter(entry => {
        // First check: Entry must match the current category
        const matchesCategory = entry.categoryId === category?._id;
        
        // Second check: If subcategory filter is selected, entry must match that subcategory
        const matchesSubcategory = selectedSubcategory === 'all' || 
                                   entry.subcategoryName === selectedSubcategory ||
                                   (!entry.subcategoryName && selectedSubcategory === 'all');
        
        // Third check: If search query exists, entry must match the search
        const matchesSearch = !searchQuery || 
                            entry.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            (entry.designation && entry.designation.toLowerCase().includes(searchQuery.toLowerCase())) ||
                            (entry.qualification && entry.qualification.toLowerCase().includes(searchQuery.toLowerCase())) ||
                            (entry.address && entry.address.toLowerCase().includes(searchQuery.toLowerCase())) ||
                            (entry.phone && entry.phone.includes(searchQuery)) ||
                            (entry.email && entry.email.toLowerCase().includes(searchQuery.toLowerCase()));
        
        // All three conditions must be true
        return matchesCategory && matchesSubcategory && matchesSearch;
    });

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="relative w-16 h-16 mx-auto mb-4">
                        <div className="absolute top-0 left-0 w-full h-full border-4 border-gray-200 rounded-full"></div>
                        <div className="absolute top-0 left-0 w-full h-full border-4 border-[#0F3A47] rounded-full animate-spin border-t-transparent"></div>
                    </div>
                    <p className="text-gray-600 font-medium">লোড হচ্ছে...</p>
                </div>
            </div>
        );
    }

    if (!category) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <p className="text-xl text-gray-600">ক্যাটাগরি পাওয়া যায়নি</p>
                    <Link href="/" className="text-[#0F3A47] hover:underline mt-4 inline-block">
                        হোম পেজে ফিরে যান
                    </Link>
                </div>
            </div>
        );
    }

    // Show subcategory list if category has subcategories and no subcategory is selected
    if (showSubcategoryList && category.subcategories && category.subcategories.length > 0 && selectedSubcategory === 'all') {
        return (
            <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
                {/* Header */}
                {/* <div className="bg-gradient-to-r from-[#0F3A47] to-[#1a5a6b] text-white py-12">
                    <div className="container mx-auto px-4">
                        <div className="flex items-center gap-3 mb-4">
                            <Link href="/" className="text-white/80 hover:text-white transition-colors">
                                হোম
                            </Link>
                            <span className="text-white/60">/</span>
                            <span className="text-white font-semibold">{category.name}</span>
                        </div>
                        <div className="flex items-center gap-4 mb-3">
                            <div className="w-16 h-16 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-sm">
                                <Image
                                    src={`/icons/${getCategoryIcon(category.name)}`}
                                    alt={category.name}
                                    width={48}
                                    height={48}
                                    className="w-12 h-12 object-contain"
                                    onError={(e) => {
                                        e.target.style.display = 'none';
                                    }}
                                />
                            </div>
                            <div>
                                <h1 className="text-3xl md:text-4xl font-bold">
                                    {category.name}
                                </h1>
                                <p className="text-white/90 text-lg mt-1">
                                    {category.subcategories.length}টি উপবিভাগ
                                </p>
                            </div>
                        </div>
                    </div>
                </div> */}

                {/* Subcategories Grid */}
                <div className="container mx-auto mt-20">
                  

                    {/* Subcategories Grid */}
                    <div className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-3 sm:gap-4 md:gap-5">
                        {category.subcategories.map((subcategory, index) => (
                            <Link
                                key={index}
                                href={`/category/${getCategorySlug(category.name)}?subcategory=${encodeURIComponent(subcategory)}`}
                                className="group"
                            >
                                {/* Content */}
                                <div className="relative flex flex-col items-center justify-center">
                                    {/* Icon Container */}
                                    <div className="mb-3 sm:mb-4 w-14 h-10 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-md flex items-center justify-center">
                                        <Image
                                            src={`/icons/${getSubcategoryIcon(subcategory, category.name)}`}
                                            alt={subcategory}
                                            width={80}
                                            height={80}
                                            className="w-full h-full object-contain"
                                            onError={(e) => {
                                                e.target.src = '/icons/default.png';
                                            }}
                                        />
                                    </div>
                                    
                                    {/* Subcategory Name */}
                                    <h3 className="text-xs sm:text-sm md:text-base lg:text-sm font-bold text-gray-800 text-center transition-colors duration-300 leading-snug px-1">
                                        {subcategory}
                                    </h3>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-white mt-5 to-gray-50">
            {/* Header */}
            {/* <div className="bg-gradient-to-r from-[#0F3A47] to-[#1a5a6b] text-white py-12">
                <div className="container mx-auto px-4">
                    <div className="flex items-center gap-3 mb-4">
                        <Link href="/" className="text-white/80 hover:text-white transition-colors">
                            হোম
                        </Link>
                        <span className="text-white/60">/</span>
                        <span className="text-white font-semibold">{category.name}</span>
                    </div>
                    <h1 className="text-3xl md:text-4xl font-bold mb-3">
                        {category.icon} {category.name}
                    </h1>
                    {entries.length > 0 && (
                        <div className="flex flex-wrap gap-3 items-center text-white/90 text-lg">
                            <span>মোট {entries.length}টি এন্ট্রি</span>
                            {category.subcategories && category.subcategories.length > 0 && (
                                <>
                                    <span className="text-white/50">•</span>
                                    <span>{category.subcategories.length}টি সাবক্যাটাগরি</span>
                                </>
                            )}
                        </div>
                    )}
                </div>
            </div> */}

            <div className="container mx-auto px-4 py-8">
                {/* Search Bar */}
                <div className="mb-6">
                    <div className="relative max-w-2xl mt-3 mx-auto">
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="নাম বা পদবী অনুসন্ধান করুন..."
                            className="w-full text-black px-4 py-2.5 pl-11 pr-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0F3A47] focus:border-transparent transition-all text-sm"
                        />
                        <svg 
                            className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" 
                            fill="none" 
                            stroke="currentColor" 
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                        </svg>
                        {searchQuery && (
                            <button
                                onClick={() => setSearchQuery('')}
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                                </svg>
                            </button>
                        )}
                    </div>
                </div>

                {/* Entries Grid */}
                {filteredEntries.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-2xl shadow-lg border-2 border-dashed border-gray-200">
                        <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"></path>
                            </svg>
                        </div>
                        <p className="text-gray-700 text-xl font-semibold mb-2">
                            {selectedSubcategory !== 'all' || searchQuery ? 
                                '🔍 কোন ফলাফল পাওয়া যায়নি' : 
                                '📋 এই ক্যাটাগরিতে এখনো কোন তথ্য নেই'
                            }
                        </p>
                        <p className="text-gray-500 mb-6">
                            {selectedSubcategory !== 'all' && !searchQuery && 
                                `"${selectedSubcategory}" সাবক্যাটাগরিতে কোন এন্ট্রি নেই`
                            }
                            {searchQuery && !selectedSubcategory && 
                                `"${searchQuery}" এর সাথে মিলে এমন কোন তথ্য পাওয়া যায়নি`
                            }
                            {selectedSubcategory !== 'all' && searchQuery && 
                                `আপনার ফিল্টার ও অনুসন্ধান এর সাথে কোন তথ্য মিলছে না`
                            }
                            {selectedSubcategory === 'all' && !searchQuery && 
                                'এই ক্যাটাগরিতে কোন তথ্য যোগ করা হয়নি'
                            }
                        </p>
                        {(selectedSubcategory !== 'all' || searchQuery) && (
                            <button
                                onClick={() => {
                                    setSelectedSubcategory('all');
                                    setSearchQuery('');
                                }}
                                className="inline-flex items-center gap-2 bg-[#0F3A47] text-white px-6 py-3 rounded-xl hover:bg-[#1a5a6b] transition-all shadow-md hover:shadow-lg"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
                                </svg>
                                ফিল্টার রিসেট করুন
                            </button>
                        )}
                    </div>
                ) : (
                    <div className="space-y-4">
                        {filteredEntries.map((entry) => (
                            <div
                                key={entry._id}
                                className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-100"
                            >
                                <div className="flex gap-4 p-4">
                                    {/* Left Side - Image and Button */}
                                    <div className="flex-shrink-0 flex flex-col items-center gap-3">
                                        {/* Round Profile Picture */}
                                        {entry.image ? (
                                            <div className="w-15 h-15 sm:w-20 sm:h-20 rounded-full overflow-hidden bg-gray-200 ring-2 ring-gray-200">
                                                <img
                                                    src={entry.image}
                                                    alt={entry.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                        ) : (
                                            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center ring-2 ring-gray-200">
                                                <svg className="w-10 h-10 sm:w-12 sm:h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                                                </svg>
                                            </div>
                                        )}
                                        
                                        {/* Details Button Below Image */}
                                        <button
                                            onClick={() => {
                                                setSelectedEntry(entry);
                                                setShowModal(true);
                                            }}
                                            className="w-20 sm:w-24 px-3 py-1.5 bg-[#0F3A47] text-white text-xs font-semibold rounded-lg hover:bg-[#1a5a6b] transition-colors"
                                        >
                                            বিস্তারিত
                                        </button>
                                    </div>

                                    {/* Right Side - Content */}
                                    <div className="flex-1 min-w-0">
                                        {/* Category & Subcategory Badges */}
                                        <div className="flex flex-wrap gap-2 mb-2">
                                            <span className="inline-flex items-center bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                                                {entry.categoryName || category.name}
                                            </span>
                                            {entry.subcategoryName && (
                                                <span className="inline-flex items-center bg-purple-50 text-purple-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                                                    {entry.subcategoryName}
                                                </span>
                                            )}
                                        </div>
                                        
                                        {/* Name */}
                                        <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-1">
                                            {entry.name}
                                        </h3>

                                        {/* Designation */}
                                        {entry.designation && (
                                            <p className="text-sm text-blue-600 font-medium mb-2">
                                                {entry.designation}
                                            </p>
                                        )}
                                        
                                        {/* Qualification */}
                                        {entry.qualification && (
                                            <p className="text-xs text-emerald-600 font-medium mb-2">
                                                🎓 {entry.qualification}
                                            </p>
                                        )}

                                        {/* Quick Info */}
                                        <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                                            {entry.phone && (
                                                <a href={'tel:' + entry.phone} className="flex items-center gap-1 hover:text-[#0F3A47]">
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                                                    </svg>
                                                    <span className="hidden sm:inline">{entry.phone}</span>
                                                    <span className="sm:hidden">কল করুন</span>
                                                </a>
                                            )}
                                            {entry.address && (
                                                <span className="flex items-center gap-1">
                                                    <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                                    </svg>
                                                    <span className="truncate max-w-[150px] sm:max-w-[250px]">{entry.address}</span>
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Modal */}
                {showModal && selectedEntry && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
                        <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                            {/* Modal Header */}
                            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
                                <h2 className="text-xl font-bold text-gray-900">বিস্তারিত তথ্য</h2>
                                <button
                                    onClick={() => setShowModal(false)}
                                    className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
                                >
                                    <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                                    </svg>
                                </button>
                            </div>

                            {/* Modal Content */}
                            <div className="p-6">
                                {/* Image - Round Profile */}
                                {selectedEntry.image ? (
                                    <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden bg-gray-200 mb-6 mx-auto ring-4 ring-gray-100">
                                        <img
                                            src={selectedEntry.image}
                                            alt={selectedEntry.name}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                ) : (
                                    <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center mb-6 mx-auto ring-4 ring-gray-100">
                                        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                                        </svg>
                                    </div>
                                )}

                                {/* Badges */}
                                <div className="flex flex-wrap gap-2 mb-4">
                                    <span className="inline-flex items-center bg-blue-50 text-blue-700 text-sm font-semibold px-3 py-1.5 rounded-full">
                                        <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z"></path>
                                        </svg>
                                        {selectedEntry.categoryName || category.name}
                                    </span>
                                    {selectedEntry.subcategoryName && (
                                        <span className="inline-flex items-center bg-purple-50 text-purple-700 text-sm font-semibold px-3 py-1.5 rounded-full">
                                            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd"></path>
                                            </svg>
                                            {selectedEntry.subcategoryName}
                                        </span>
                                    )}
                                </div>

                                {/* Name */}
                                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                                    {selectedEntry.name}
                                </h3>

                                {/* Designation */}
                                {selectedEntry.designation && (
                                    <div className="mb-3">
                                        <p className="text-lg text-blue-600 font-semibold">
                                            💼 {selectedEntry.designation}
                                        </p>
                                    </div>
                                )}

                                {/* Qualification */}
                                {selectedEntry.qualification && (
                                    <div className="mb-4">
                                        <p className="text-sm text-emerald-600 font-medium bg-emerald-50 px-4 py-2 rounded-lg inline-block">
                                            🎓 {selectedEntry.qualification}
                                        </p>
                                    </div>
                                )}

                                {/* Contact Information */}
                                <div className="space-y-3 mb-6">
                                    {selectedEntry.phone && (
                                        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                            <div className="w-10 h-10 bg-[#0F3A47] rounded-lg flex items-center justify-center flex-shrink-0">
                                                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                                                </svg>
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-xs text-gray-500 font-medium mb-0.5">ফোন নম্বর</p>
                                                <a href={'tel:' + selectedEntry.phone} className="text-gray-900 font-semibold hover:text-[#0F3A47]">
                                                    {selectedEntry.phone}
                                                </a>
                                            </div>
                                        </div>
                                    )}

                                    {selectedEntry.email && (
                                        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                            <div className="w-10 h-10 bg-[#0F3A47] rounded-lg flex items-center justify-center flex-shrink-0">
                                                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                                                </svg>
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-xs text-gray-500 font-medium mb-0.5">ইমেইল</p>
                                                <a href={'mailto:' + selectedEntry.email} className="text-gray-900 font-semibold hover:text-[#0F3A47] truncate block">
                                                    {selectedEntry.email}
                                                </a>
                                            </div>
                                        </div>
                                    )}

                                    {selectedEntry.address && (
                                        <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                                            <div className="w-10 h-10 bg-[#0F3A47] rounded-lg flex items-center justify-center flex-shrink-0">
                                                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                                </svg>
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-xs text-gray-500 font-medium mb-0.5">ঠিকানা</p>
                                                <p className="text-gray-900 font-semibold">
                                                    {selectedEntry.address}
                                                </p>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Description */}
                                {selectedEntry.description && (
                                    <div className="border-t border-gray-200 pt-4">
                                        <h4 className="text-sm font-semibold text-gray-700 mb-2">বিবরণ</h4>
                                        <p className="text-gray-600 leading-relaxed">
                                            {selectedEntry.description}
                                        </p>
                                    </div>
                                )}

                                {/* Action Buttons */}
                                <div className="flex flex-col sm:flex-row gap-3 mt-6 pt-4 border-t border-gray-200">
                                    {selectedEntry.phone && (
                                        <a
                                            href={'tel:' + selectedEntry.phone}
                                            className="flex-1 px-6 py-3 bg-[#0F3A47] text-white font-semibold rounded-lg hover:bg-[#1a5a6b] transition-colors flex items-center justify-center gap-2"
                                        >
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                                            </svg>
                                            কল করুন
                                        </a>
                                    )}
                                    {selectedEntry.email && (
                                        <a
                                            href={'mailto:' + selectedEntry.email}
                                            className="flex-1 px-6 py-3 bg-gray-100 text-gray-900 font-semibold rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
                                        >
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                                            </svg>
                                            ইমেইল পাঠান
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CategoryDetailPage;
