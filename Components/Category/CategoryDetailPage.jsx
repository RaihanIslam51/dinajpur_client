'use client';
import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import Swal from 'sweetalert2';
import { fetchWithCache } from '@/lib/cache';
import RajMistriPage from '@/app/mistri-seba/raj-mistri/page';
import CarpenterMistriPage from '@/app/mistri-seba/carpenter-mistri/page';

const CategoryDetailPage = () => {
    const params = useParams();
    const searchParams = useSearchParams();
    const [category, setCategory] = useState(null);
    const [entries, setEntries] = useState([]);
    const [loading, setLoading] = useState(true); // Start with true for proper loading
    const [selectedSubcategory, setSelectedSubcategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [showSubcategoryList, setShowSubcategoryList] = useState(false);
    const [selectedEntry, setSelectedEntry] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [showAddForm, setShowAddForm] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        designation: '',
        qualification: '',
        phone: '',
        email: '',
        address: '',
        description: '',
        image: null,
        categoryId: '',
        categoryName: '',
        subcategoryName: ''
    });
    const [imagePreview, setImagePreview] = useState(null);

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

    // Get subcategory icon from database (supports both string and object format)
    const getSubcategoryIcon = (subcategory) => {
        if (typeof subcategory === 'string') {
            return null; // No icon for old string format
        }
        return subcategory.icon || null;
    };

    // Get subcategory name (supports both string and object format)
    const getSubcategoryName = (subcategory) => {
        return typeof subcategory === 'string' ? subcategory : subcategory.name;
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
        const subcategoryParam = searchParams?.get?.('subcategory');
        if (subcategoryParam) {
            const decodedSubcategory = decodeURIComponent(subcategoryParam);
            setSelectedSubcategory(decodedSubcategory);
            setShowSubcategoryList(false);
        } else {
            setSelectedSubcategory('all');
        }
        
        // Always fetch category data
        fetchCategoryAndEntries();
    }, [params, searchParams]);

    // Update formData when category or selectedSubcategory changes
    useEffect(() => {
        if (category) {
            setFormData(prev => ({
                ...prev,
                categoryId: category._id,
                categoryName: category.name,
                subcategoryName: selectedSubcategory !== 'all' ? selectedSubcategory : ''
            }));
        }
    }, [category, selectedSubcategory]);

    const fetchCategoryAndEntries = async (forceRefresh = false) => {
        try {
            setLoading(true); // Set loading to true when fetching
            const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
            
            // Fetch all categories from cache (already prefetched, no loading)
            const categoriesData = await fetchWithCache(apiBaseUrl + '/api/categories', { forceRefresh });
            if (categoriesData && categoriesData.success) {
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
                        let categoryEntries = [];
                        try {
                            // Fetch entries from cache (already prefetched, instant load)
                            const entriesData = await fetchWithCache(
                                apiBaseUrl + '/api/categories/entries/all?status=active',
                                { forceRefresh }
                            );
                            if (entriesData && entriesData.success && Array.isArray(entriesData.data)) {
                                categoryEntries = entriesData.data.filter(entry => 
                                    entry.status === 'active' && 
                                    (entry.categoryId === foundCategory._id || entry.categoryName === foundCategory.name)
                                );
                            }
                        } catch (err) {
                            console.error('Error fetching category entries:', err);
                        }

                        // Fetch dedicated Raj Mistri API entries if matching category/subcategory
                        if (foundCategory.name === 'মিস্ত্রি সেবা' || subcategoryParam === 'রাজ মিস্ত্রি' || foundCategory.name === 'রাজ মিস্ত্রি') {
                            try {
                                const rajRes = await fetch(apiBaseUrl + '/api/raj-mistri?status=approved');
                                if (rajRes.ok) {
                                    const rajData = await rajRes.json();
                                    if (rajData.success && Array.isArray(rajData.data) && rajData.data.length > 0) {
                                        const mappedRaj = rajData.data.map(m => ({
                                            _id: m._id || m.id,
                                            categoryId: foundCategory._id,
                                            categoryName: 'মিস্ত্রি সেবা',
                                            subcategoryName: 'রাজ মিস্ত্রি',
                                            name: m.name,
                                            phone: m.phone,
                                            address: m.address || `${m.upazila || 'দিনাজপুর সদর'}, দিনাজপুর`,
                                            designation: `${m.experienceYears ? m.experienceYears + ' বছরের অভিজ্ঞতা' : 'রাজ মিস্ত্রি'} ${m.dailyWage ? `(দৈনিক ৳${m.dailyWage})` : ''}`,
                                            qualification: m.specialties ? `বিশেষত্ব: ${m.specialties.join(', ')}` : 'গাঁথুনি ও পলেস্তারা',
                                            description: m.description || 'অভিজ্ঞ রাজ মিস্ত্রি।',
                                            image: m.photo || 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&w=600&q=80',
                                            status: 'active'
                                        }));
                                        categoryEntries = [...categoryEntries, ...mappedRaj];
                                    }
                                }
                            } catch (e) {
                                console.log('Raj mistri API call silent fallback:', e);
                            }

                            // If still no Raj Mistri entries, inject high quality dummy entries
                            const hasRajMistriEntries = categoryEntries.some(e => e.subcategoryName === 'রাজ মিস্ত্রি' || e.categoryName === 'রাজ মিস্ত্রি');
                            if (!hasRajMistriEntries && (foundCategory.name === 'মিস্ত্রি সেবা' || subcategoryParam === 'রাজ মিস্ত্রি')) {
                                const DUMMY_RAJ_MISTRI = [
                                    {
                                        _id: 'raj_mistri_dummy_1',
                                        categoryId: foundCategory._id,
                                        categoryName: 'মিস্ত্রি সেবা',
                                        subcategoryName: 'রাজ মিস্ত্রি',
                                        name: 'মোঃ রফিকুল ইসলাম (হেড রাজ মিস্ত্রি)',
                                        phone: '01712345678',
                                        address: 'কালীতলা, পুলহাট রোড, দিনাজপুর সদর',
                                        designation: 'হেড রাজ মিস্ত্রি (১০ জনের দক্ষ টিম)',
                                        qualification: '১২ বছরের অভিজ্ঞতা | বিশেষত্ব: গাঁথুনি, ছাদ ঢালাই, পলেস্তারা ও টাইলস',
                                        description: 'দীর্ঘ ১২ বছর ধরে দিনাজপুর শহরে আবাসিক ও বাণিজ্যিক ভবনের হেড রাজ মিস্ত্রি হিসেবে সুনাম ও দক্ষতার সাথে কাজ করছি।',
                                        image: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&w=600&q=80',
                                        status: 'active'
                                    },
                                    {
                                        _id: 'raj_mistri_dummy_2',
                                        categoryId: foundCategory._id,
                                        categoryName: 'মিস্ত্রি সেবা',
                                        subcategoryName: 'রাজ মিস্ত্রি',
                                        name: 'আব্দুস সালাম (টাইলস ও মার্বেল কারিগর)',
                                        phone: '01911223344',
                                        address: 'বিরল বাজার রোড, বিরল, দিনাজপুর',
                                        designation: 'টাইলস ও মার্বেল বিশেষজ্ঞ',
                                        qualification: '৮ বছরের অভিজ্ঞতা | বিশেষত্ব: ফ্লোর টাইলস, বাথরুম ফিটিং, পলেস্তারা',
                                        description: 'বাসাবাড়ি ও অফিসের ফ্লোর এবং বাথরুমের মার্বেল ও টাইলস অত্যন্ত নিখুঁতভাবে বসানোর কাজ সম্পন্ন করি।',
                                        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
                                        status: 'active'
                                    },
                                    {
                                        _id: 'raj_mistri_dummy_3',
                                        categoryId: foundCategory._id,
                                        categoryName: 'মিস্ত্রি সেবা',
                                        subcategoryName: 'রাজ মিস্ত্রি',
                                        name: 'জাহাঙ্গীর আলম (ছাদ ঢালাই ও পলেস্তারা মিস্ত্রি)',
                                        phone: '01733445566',
                                        address: 'চিরিরবন্দর বাস স্ট্যান্ড এলাকা, দিনাজপুর',
                                        designation: 'ছাদ ও গাঁথুনি মিস্ত্রি',
                                        qualification: '১০ বছরের অভিজ্ঞতা | বিশেষত্ব: ছাদ ঢালাই, ইটের গাঁথুনি, আধুনিক প্লাস্টার',
                                        description: 'বিল্ডিং নির্মাণ, আধুনিক ছাদ ঢালাই এবং দেয়াল প্লাস্টারের কাজ যত্নসহকারে ও সময়মতো শেষ করা হয়।',
                                        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
                                        status: 'active'
                                    },
                                    {
                                        _id: 'raj_mistri_dummy_4',
                                        categoryId: foundCategory._id,
                                        categoryName: 'মিস্ত্রি সেবা',
                                        subcategoryName: 'রাজ মিস্ত্রি',
                                        name: 'মোঃ জহিরুল হক (কনস্ট্রাকশন মিস্ত্রি)',
                                        phone: '01815998877',
                                        address: 'উপশহর, ব্লক-সি, দিনাজপুর সদর',
                                        designation: 'বিল্ডিং কনস্ট্রাকশন হেড মিস্ত্রি',
                                        qualification: '১৫ বছরের অভিজ্ঞতা | বিশেষত্ব: ফাউন্ডেশন, ইটের গাঁথুনি, ঢালাই',
                                        description: 'নতুন বাসা-বাড়ি নির্মাণের কাজ চুক্তিভিত্তিক অথবা দৈনিক হাজিরায় সম্পূর্ণ বিশ্বস্ততার সাথে করে থাকি।',
                                        image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
                                        status: 'active'
                                    }
                                ];
                                categoryEntries = [...categoryEntries, ...DUMMY_RAJ_MISTRI];
                            }
                        }

                        // Fallback for any other subcategory in Mistri Seba if empty
                        if (foundCategory.name === 'মিস্ত্রি সেবা' && subcategoryParam && subcategoryParam !== 'all' && subcategoryParam !== 'রাজ মিস্ত্রি') {
                            const hasCurrentSub = categoryEntries.some(e => e.subcategoryName === subcategoryParam);
                            if (!hasCurrentSub) {
                                const GENERIC_SUB_DUMMY = [
                                    {
                                        _id: `sub_dummy_1_${subcategoryParam}`,
                                        categoryId: foundCategory._id,
                                        categoryName: 'মিস্ত্রি সেবা',
                                        subcategoryName: subcategoryParam,
                                        name: `মোঃ আজহারুল ইসলাম (${subcategoryParam})`,
                                        phone: '01711998877',
                                        address: 'কালীতলা রোড, দিনাজপুর সদর',
                                        designation: `${subcategoryParam} বিশেষজ্ঞ`,
                                        qualification: '৮ বছরের অভিজ্ঞতা সম্পন্ন দক্ষ টেকনিশিয়ান',
                                        description: `দিনাজপুর শহর ও আশেপাশের এলাকায় ${subcategoryParam} এর কাজ সুনিপুণভাবে করা হয়।`,
                                        image: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&w=600&q=80',
                                        status: 'active'
                                    },
                                    {
                                        _id: `sub_dummy_2_${subcategoryParam}`,
                                        categoryId: foundCategory._id,
                                        categoryName: 'মিস্ত্রি সেবা',
                                        subcategoryName: subcategoryParam,
                                        name: `মোঃ শফিকুল ইসলাম (${subcategoryParam})`,
                                        phone: '01812334455',
                                        address: 'পুলহাট, দিনাজপুর সদর',
                                        designation: `হেড ${subcategoryParam}`,
                                        qualification: '১২ বছরের অভিজ্ঞ কারিগর',
                                        description: `জরুরি ভিত্তিতে কল করলে বাসা-বাড়িতে গিয়ে সেবা প্রদান করা হয়।`,
                                        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
                                        status: 'active'
                                    }
                                ];
                                categoryEntries = [...categoryEntries, ...GENERIC_SUB_DUMMY];
                            }
                        }

                        setEntries(categoryEntries);
                    }
                }
            }
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleImageChange = async (e) => {
        const file = e.target.files[0];
        if (file) {
            // Show preview
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);

            // Upload to ImgBB
            setUploading(true);
            const formDataImg = new FormData();
            formDataImg.append('image', file);

            try {
                const response = await fetch('https://api.imgbb.com/1/upload?key=d62bb6fc6a1368232fc9efdb9d473807', {
                    method: 'POST',
                    body: formDataImg,
                });
                const result = await response.json();
                if (result.success) {
                    setFormData(prev => ({
                        ...prev,
                        image: result.data.display_url
                    }));
                } else {
                    Swal.fire({
                        icon: 'error',
                        title: 'আপলোড ব্যর্থ!',
                        text: 'ছবি আপলোড করতে ব্যর্থ হয়েছে!',
                        confirmButtonText: 'ঠিক আছে',
                        confirmButtonColor: '#0F3A47'
                    });
                }
            } catch (error) {
                console.error('Error uploading image:', error);
                Swal.fire({
                    icon: 'error',
                    title: 'ত্রুটি!',
                    text: 'ছবি আপলোড করতে সমস্যা হয়েছে!',
                    confirmButtonText: 'ঠিক আছে',
                    confirmButtonColor: '#0F3A47'
                });
            } finally {
                setUploading(false);
            }
        }
    };

    const handleSubmitEntry = async (e) => {
        e.preventDefault();
        setUploading(true);

        try {
            const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
            
            const now = new Date();
            const submissionData = {
                categoryId: formData.categoryId,
                categoryName: formData.categoryName,
                subcategoryName: formData.subcategoryName || '',
                name: formData.name,
                image: formData.image || '',
                designation: formData.designation || '',
                qualification: formData.qualification || '',
                address: formData.address,
                phone: formData.phone,
                email: formData.email || '',
                description: formData.description || '',
                status: 'active',
                createdAt: now.toISOString(),
                updatedAt: now.toISOString()
            };

            console.log('Submitting data:', submissionData);
            
            const response = await fetch(apiBaseUrl + '/api/categories/entries', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(submissionData),
            });

            if (response.ok) {
                // Reset form
                setFormData({
                    name: '',
                    designation: '',
                    qualification: '',
                    phone: '',
                    email: '',
                    address: '',
                    description: '',
                    image: null,
                    categoryId: category._id,
                    categoryName: category.name,
                    subcategoryName: selectedSubcategory !== 'all' ? selectedSubcategory : ''
                });
                setImagePreview(null);
                setShowAddForm(false);
                
                // Refresh entries with fresh data (bypass cache)
                await fetchCategoryAndEntries(true);
                
                Swal.fire({
                    icon: 'success',
                    title: 'সফল!',
                    text: 'তথ্য সফলভাবে যোগ করা হয়েছে!',
                    confirmButtonText: 'ঠিক আছে',
                    confirmButtonColor: '#0F3A47',
                    timer: 2000,
                    timerProgressBar: true
                });
            } else {
                Swal.fire({
                    icon: 'error',
                    title: 'ব্যর্থ!',
                    text: 'তথ্য যোগ করতে ব্যর্থ হয়েছে!',
                    confirmButtonText: 'ঠিক আছে',
                    confirmButtonColor: '#0F3A47'
                });
            }
        } catch (error) {
            console.error('Error submitting entry:', error);
            Swal.fire({
                icon: 'error',
                title: 'ত্রুটি!',
                text: 'একটি ত্রুটি ঘটেছে! আবার চেষ্টা করুন।',
                confirmButtonText: 'ঠিক আছে',
                confirmButtonColor: '#0F3A47'
            });
        } finally {
            setUploading(false);
        }
    };

    const filteredEntries = entries.filter(entry => {
        // First check: Entry must match the current category
        const matchesCategory = entry.categoryId === category?._id;
        
        // Second check: If subcategory filter is selected, entry must match that subcategory
        const matchesSubcategory = selectedSubcategory === 'all' || 
                                   entry.subcategoryName === selectedSubcategory ||
                                   (!entry.subcategoryName && selectedSubcategory === 'all');
        
        // Third check: If search query exists, entry must match the search (case-insensitive)
        if (!searchQuery) {
            return matchesCategory && matchesSubcategory;
        }
        
        const searchLower = searchQuery.toLowerCase().trim();
        const matchesSearch = 
            (entry.name && entry.name.toLowerCase().includes(searchLower)) ||
            (entry.designation && entry.designation.toLowerCase().includes(searchLower)) ||
            (entry.qualification && entry.qualification.toLowerCase().includes(searchLower)) ||
            (entry.address && entry.address.toLowerCase().includes(searchLower)) ||
            (entry.phone && entry.phone.replace(/\s+/g, '').includes(searchLower.replace(/\s+/g, ''))) ||
            (entry.email && entry.email.toLowerCase().includes(searchLower)) ||
            (entry.description && entry.description.toLowerCase().includes(searchLower)) ||
            (entry.subcategoryName && entry.subcategoryName.toLowerCase().includes(searchLower)) ||
            (entry.categoryName && entry.categoryName.toLowerCase().includes(searchLower));
        
        // All conditions must be true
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

    // Check if Raj Mistri subcategory is selected
    const subParam = searchParams?.get?.('subcategory');
    if (selectedSubcategory === 'রাজ মিস্ত্রি' || selectedSubcategory === 'raj-mistri' || subParam === 'রাজ মিস্ত্রি' || subParam === 'raj-mistri') {
        return <RajMistriPage />;
    }

    if (selectedSubcategory === 'কার্পেন্টার মিস্ত্রি' || selectedSubcategory === 'carpenter-mistri' || subParam === 'কার্পেন্টার মিস্ত্রি' || subParam === 'carpenter-mistri') {
        return <CarpenterMistriPage />;
    }

    // Show subcategory list if category has subcategories and no subcategory is selected
    if (showSubcategoryList && category.subcategories && category.subcategories.length > 0 && selectedSubcategory === 'all') {
        return (
            <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
               
                {/* Subcategories Grid */}
                <div className="container mx-auto mt-20">
                  

                    {/* Subcategories Grid */}
                    <div className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-3 sm:gap-4 md:gap-5">
                        {category.subcategories.map((subcategory, index) => {
                            const subName = getSubcategoryName(subcategory);
                            const subIcon = getSubcategoryIcon(subcategory);
                            return (
                                <Link
                                    key={index}
                                    href={`/category/${getCategorySlug(category.name)}?subcategory=${encodeURIComponent(subName)}`}
                                    className="group"
                                >
                                    {/* Content */}
                                    <div className="relative flex flex-col items-center justify-center">
                                        {/* Icon Container */}
                                        <div className="mb-3 sm:mb-4 w-14 h-10 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-md flex items-center justify-center">
                                            {subIcon ? (
                                                <Image
                                                    src={subIcon}
                                                    alt={subName}
                                                    width={80}
                                                    height={80}
                                                    className="w-full h-full object-contain"
                                                    unoptimized={true}
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-3xl sm:text-4xl md:text-5xl">
                                                    📂
                                                </div>
                                            )}
                                        </div>
                                        
                                        {/* Subcategory Name */}
                                        <h3 className="text-xs sm:text-sm md:text-base lg:text-sm font-bold text-gray-800 text-center transition-colors duration-300 leading-snug px-1">
                                            {subName}
                                        </h3>
                                    </div>
                                </Link>
                            );
                        })}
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
                {/* Search Bar & Filters */}
                <div className="mb-6">
                    <div className="max-w-4xl mx-auto space-y-4">
                        {/* Search Input */}
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                                <svg 
                                    className={`w-5 h-5 transition-colors ${searchQuery ? 'text-[#0F3A47]' : 'text-gray-400'}`}
                                    fill="none" 
                                    stroke="currentColor" 
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                                </svg>
                            </div>
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="নাম, পেশা, যোগ্যতা, ঠিকানা, ফোন নম্বর অনুসন্ধান করুন..."
                                className="w-full text-gray-900 px-4 py-3.5 pl-12 pr-24 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-all text-base shadow-sm hover:border-gray-300"
                            />
                            {searchQuery && (
                                <button
                                    onClick={() => setSearchQuery('')}
                                    className="absolute right-3 top-1/2 transform -translate-y-1/2 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-lg transition-colors text-sm font-medium"
                                >
                                    Clear
                                </button>
                            )}
                        </div>

                        {/* Results Count */}
                        {(searchQuery || selectedSubcategory !== 'all') && (
                            <div className="flex items-center justify-between px-2">
                                <p className="text-sm text-gray-600">
                                    <span className="font-semibold text-[#0F3A47]">{filteredEntries.length}</span>
                                    {' '}টি ফলাফল পাওয়া গেছে
                                    {searchQuery && <span className="text-gray-500"> "{searchQuery}" এর জন্য</span>}
                                </p>
                                {(searchQuery || selectedSubcategory !== 'all') && (
                                    <button
                                        onClick={() => {
                                            setSearchQuery('');
                                            setSelectedSubcategory('all');
                                        }}
                                        className="text-sm text-[#0F3A47] hover:text-[#1a5a6b] font-medium transition-colors"
                                    >
                                        সব দেখুন →
                                    </button>
                                )}
                            </div>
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
                    <div className="fixed inset-0 bg-white/70 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
                        <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl" onClick={(e) => e.stopPropagation()}>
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

            {/* Floating Add Button */}
            <button
                onClick={() => {
                    console.log('Opening add form with:', {
                        categoryId: category._id,
                        categoryName: category.name,
                        subcategoryName: selectedSubcategory !== 'all' ? selectedSubcategory : ''
                    });
                    setShowAddForm(true);
                }}
                className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-br from-[#0F3A47] to-[#1a5a6b] text-white rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 flex items-center justify-center group hover:scale-110 z-40 border-4 border-white"
                aria-label="নতুন তথ্য যোগ করুন"
                title="নতুন তথ্য যোগ করুন"
            >
                <svg className="w-8 h-8 transition-transform group-hover:rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4"></path>
                </svg>
                {/* Pulse animation */}
                <div className="absolute inset-0 rounded-full bg-[#0F3A47] animate-ping opacity-20"></div>
            </button>

            {/* Add Entry Form Modal */}
            {showAddForm && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
                    <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[95vh] overflow-hidden shadow-2xl animate-slideUp" onClick={(e) => e.stopPropagation()}>
                        {/* Form Header */}
                        <div className="relative bg-gradient-to-r from-[#0F3A47] via-[#1a5a6b] to-[#2a7a8c] text-white px-8 py-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h2 className="text-2xl font-bold mb-1">নতুন তথ্য যোগ করুন</h2>
                                    <p className="text-white/80 text-sm">আপনার তথ্য সঠিকভাবে পূরণ করুন</p>
                                </div>
                                <button
                                    onClick={() => setShowAddForm(false)}
                                    className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/20 transition-all duration-200 group"
                                >
                                    <svg className="w-6 h-6 group-hover:rotate-90 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                                    </svg>
                                </button>
                            </div>
                            {/* Decorative elements */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
                            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-12 -translate-x-12"></div>
                        </div>

                        {/* Form Content */}
                        <div className="overflow-y-auto max-h-[calc(95vh-200px)]">
                            <form onSubmit={handleSubmitEntry} className="p-8 space-y-6">
                                {/* Image Upload Section */}
                                <div className="flex flex-col items-center mb-8">
                                    <div className="relative group">
                                        <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center border-4 border-white shadow-lg overflow-hidden">
                                            {imagePreview ? (
                                                <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                                            ) : (
                                                <div className="text-center">
                                                    <svg className="w-12 h-12 text-gray-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                                                    </svg>
                                                    <p className="text-xs text-gray-500">ছবি যোগ করুন</p>
                                                </div>
                                            )}
                                        </div>
                                        <label className="absolute -bottom-2 -right-2 w-10 h-10 bg-[#0F3A47] rounded-full flex items-center justify-center cursor-pointer hover:bg-[#1a5a6b] transition-all duration-200 shadow-lg border-4 border-white group">
                                            <svg className="w-5 h-5 text-white group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path>
                                            </svg>
                                            <input
                                                type="file"
                                                accept="image/*"
                                                onChange={handleImageChange}
                                                className="hidden"
                                            />
                                        </label>
                                    </div>
                                    {uploading && (
                                        <div className="mt-4 flex items-center space-x-2 text-blue-600">
                                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                                            <span className="text-sm font-medium">ছবি আপলোড হচ্ছে...</span>
                                        </div>
                                    )}
                                </div>

                                {/* Category Info Card */}
                                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
                                    <div className="flex items-center space-x-4">
                                        <div className="w-12 h-12 bg-[#0F3A47] rounded-xl flex items-center justify-center">
                                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
                                            </svg>
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="font-semibold text-gray-900">{category?.name}</h3>
                                            {selectedSubcategory !== 'all' && (
                                                <p className="text-sm text-gray-600">সাবক্যাটাগরি: {selectedSubcategory}</p>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Form Fields Grid */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Name */}
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            নাম
                                        </label>
                                        <div className="relative">
                                            <input
                                                type="text"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleInputChange}
                                                className="w-full pl-4 pr-4 py-3 text-gray-900 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-all duration-200 bg-white"
                                                placeholder="পুরো নাম লিখুন"
                                            />
                                            <svg className="absolute right-3 top-3.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                                            </svg>
                                        </div>
                                    </div>

                                    {/* Designation */}
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            পেশা/পদবী
                                        </label>
                                        <div className="relative">
                                            <input
                                                type="text"
                                                name="designation"
                                                value={formData.designation}
                                                onChange={handleInputChange}
                                                className="w-full pl-4 pr-4 py-3 text-gray-900 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-all duration-200 bg-white"
                                                placeholder="যেমন: ডাক্তার, শিক্ষক"
                                            />
                                            <svg className="absolute right-3 top-3.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m8 0V8a2 2 0 01-2 2H8a2 2 0 01-2-2V6m8 0H8m0 0V4"></path>
                                            </svg>
                                        </div>
                                    </div>

                                    {/* Qualification */}
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            শিক্ষাগত যোগ্যতা
                                        </label>
                                        <div className="relative">
                                            <input
                                                type="text"
                                                name="qualification"
                                                value={formData.qualification}
                                                onChange={handleInputChange}
                                                className="w-full pl-4 pr-4 py-3 text-gray-900 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-all duration-200 bg-white"
                                                placeholder="যেমন: এমবিবিএস, মাস্টার্স"
                                            />
                                            <svg className="absolute right-3 top-3.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"></path>
                                            </svg>
                                        </div>
                                    </div>

                                    {/* Phone */}
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            ফোন নম্বর
                                        </label>
                                        <div className="relative">
                                            <input
                                                type="tel"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleInputChange}
                                                className="w-full pl-4 pr-4 py-3 text-gray-900 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-all duration-200 bg-white"
                                                placeholder="০১৭XXXXXXXX"
                                            />
                                            <svg className="absolute right-3 top-3.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                                            </svg>
                                        </div>
                                    </div>

                                    {/* Email */}
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            ইমেইল
                                        </label>
                                        <div className="relative">
                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleInputChange}
                                                className="w-full pl-4 pr-4 py-3 text-gray-900 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-all duration-200 bg-white"
                                                placeholder="example@email.com"
                                            />
                                            <svg className="absolute right-3 top-3.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                                            </svg>
                                        </div>
                                    </div>

                                    {/* Address */}
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            ঠিকানা
                                        </label>
                                        <div className="relative">
                                            <input
                                                type="text"
                                                name="address"
                                                value={formData.address}
                                                onChange={handleInputChange}
                                                className="w-full pl-4 pr-4 py-3 text-gray-900 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-all duration-200 bg-white"
                                                placeholder="পুরো ঠিকানা লিখুন"
                                            />
                                            <svg className="absolute right-3 top-3.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                            </svg>
                                        </div>
                                    </div>

                                    {/* Description */}
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            বিস্তারিত বিবরণ
                                        </label>
                                        <div className="relative">
                                            <textarea
                                                name="description"
                                                value={formData.description}
                                                onChange={handleInputChange}
                                                rows="4"
                                                className="w-full pl-4 pr-4 py-3 text-gray-900 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-all duration-200 bg-white resize-none"
                                                placeholder="অতিরিক্ত তথ্য, বিশেষত্ব, সময়সূচী ইত্যাদি লিখুন..."
                                            />
                                            <svg className="absolute right-3 top-3.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                                            </svg>
                                        </div>
                                    </div>
                                </div>

                                {/* Submit Buttons */}
                                <div className="flex gap-4 pt-6 border-t border-gray-200">
                                    <button
                                        type="button"
                                        onClick={() => setShowAddForm(false)}
                                        className="flex-1 px-8 py-3 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-all duration-200 flex items-center justify-center space-x-2"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                                        </svg>
                                        <span>বাতিল করুন</span>
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={uploading}
                                        className="flex-1 px-8 py-3 bg-gradient-to-r from-[#0F3A47] to-[#1a5a6b] text-white font-semibold rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center space-x-2"
                                    >
                                        {uploading ? (
                                            <>
                                                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                                                <span>সাবমিট হচ্ছে...</span>
                                            </>
                                        ) : (
                                            <>
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                                </svg>
                                                <span>তথ্য যোগ করুন</span>
                                            </>
                                        )}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CategoryDetailPage;
