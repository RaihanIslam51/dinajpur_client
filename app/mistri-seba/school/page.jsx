'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    FiSearch, FiMapPin, FiPhone, FiCheckCircle, 
    FiPlusCircle, FiArrowLeft, FiBookOpen, FiGlobe, FiMail, FiCalendar, FiUserCheck, FiExternalLink, FiShield
} from 'react-icons/fi';
import SchoolFormModal from '../../../src/features/school/components/SchoolFormModal';
import SchoolDetailModal from '../../../src/features/school/components/SchoolDetailModal';

const UPAZILAS = [
    'সকল উপজেলা', 'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const SCHOOL_CATEGORIES = [
    'সকল প্রতিষ্ঠান',
    'স্কুল',
    'কলেজ',
    'মাদ্রাসা',
    'কোচিং সেন্টার',
    'প্রশিক্ষণ কেন্দ্র'
];

const FALLBACK_SCHOOL_DATA = [
    {
        id: 'sch-101',
        name: 'দিনাজপুর জিলা স্কুল (Dinajpur Zilla School)',
        address: 'জিলা স্কুল রোড, কালীতলা, দিনাজপুর সদর',
        upazila: 'দিনাজপুর সদর',
        latitude: 25.6279,
        longitude: 88.6332,
        established_year: '1854',
        head_name: 'মো: আব্দুর রাজ্জাক',
        head_title: 'প্রধান শিক্ষক',
        contact_number: '01711-224455',
        email: 'info@dinajpurzillaschool.edu.bd',
        website: 'https://dinajpurzillaschool.edu.bd',
        logo: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=300',
        cover_image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800',
        description: 'উত্তরবঙ্গের ঐতিহ্যবাহী ও প্রাচীনতম সরকারি বালক উচ্চ বিদ্যালয়। আধুনিক বিজ্ঞান ল্যাব, সুবিশাল খেলার মাঠ, কম্পিউটার ল্যাব ও সেরা এসএসসি ফলাফলের জন্য প্রশংসিত।',
        subcategory: 'স্কুল',
        rating: 4.9,
        reviewCount: 156,
        isApproved: true,
    },
    {
        id: 'sch-102',
        name: 'দিনাজপুর সরকারি বালিকা উচ্চ বিদ্যালয় (Govt Girls High School)',
        address: 'হাসপাতাল রোড, সুইহারী, দিনাজপুর সদর',
        upazila: 'দিনাজপুর সদর',
        latitude: 25.6245,
        longitude: 88.6385,
        established_year: '1869',
        head_name: 'মোসাম্মাত রেহানা পারভীন',
        head_title: 'প্রধান শিক্ষিকা',
        contact_number: '01712-335566',
        email: 'contact@dinajpurgovtgirlsschool.edu.bd',
        website: 'https://dinajpurgovtgirlsschool.edu.bd',
        logo: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80&w=300',
        cover_image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800',
        description: 'দিনাজপুর জেলার শীর্ষস্থানীয় সরকারি বালিকা বিদ্যাপীঠ। সমৃদ্ধ লাইব্রেরি, বিজ্ঞানাগার ও সহ-শিক্ষা কার্যক্রমে অগ্রগামী।',
        subcategory: 'স্কুল',
        rating: 4.9,
        reviewCount: 142,
        isApproved: true,
    },
    {
        id: 'sch-103',
        name: 'সেন্ট ফিলিপস হাই স্কুল অ্যান্ড কলেজ (St. Philip\'s High School)',
        address: 'কেবি রোড, সুইহারী, দিনাজপুর সদর',
        upazila: 'দিনাজপুর সদর',
        latitude: 25.6291,
        longitude: 88.6412,
        established_year: '1961',
        head_name: 'ব্রাদার আলবার্ট রত্ন সিএসসি',
        head_title: 'অধ্যক্ষ/পরিচালক',
        contact_number: '01713-446677',
        email: 'principal@stphilipsbd.org',
        website: 'https://stphilipsbd.org',
        logo: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=300&q=80',
        cover_image: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80',
        description: 'ক্যাথলিক শিক্ষা ট্রাস্ট পরিচালিত দিনাজপুর শহরের অন্যতম সেরা ইংরেজি ও বাংলা মাধ্যম শিক্ষাপ্রতিষ্ঠান। শৃঙ্খলাপরায়ণ পরিবেশ ও চমৎকার বোর্ড রেজাল্ট।',
        subcategory: 'স্কুল',
        rating: 4.8,
        reviewCount: 128,
        isApproved: true,
    },
    {
        id: 'sch-104',
        name: 'দিনাজপুর কালেক্টরেট স্কুল অ্যান্ড কলেজ',
        address: 'জেলা প্রশাসক কার্যালয় সংলগ্ন, দিনাজপুর সদর',
        upazila: 'দিনাজপুর সদর',
        latitude: 25.6268,
        longitude: 88.6360,
        established_year: '2008',
        head_name: 'মো: জহুরুল ইসলাম',
        head_title: 'অধ্যক্ষ',
        contact_number: '01714-557788',
        email: 'dcsk.dinajpur@gmail.com',
        website: 'https://dcskdinajpur.edu.bd',
        logo: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=300&q=80',
        cover_image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80',
        description: 'জেলা প্রশাসন পরিচালিত আধুনিক মাল্টিমিডিয়া ক্লাসরুম ও বিশ্বস্ত পরিবেশ সমৃদ্ধ ডিজিটাল বিদ্যাপীঠ।',
        subcategory: 'স্কুল',
        rating: 4.7,
        reviewCount: 98,
        isApproved: true,
    },
    {
        id: 'sch-105',
        name: 'বীরগঞ্জ সরকারি পাইলট সরকারি উচ্চ বিদ্যালয়',
        address: 'বীরগঞ্জ পৌরসভা, বীরগঞ্জ, দিনাজপুর',
        upazila: 'বীরগঞ্জ',
        latitude: 25.8562,
        longitude: 88.6621,
        established_year: '1962',
        head_name: 'মো: নজরুল ইসলাম',
        head_title: 'প্রধান শিক্ষক',
        contact_number: '01715-668899',
        email: 'birganjgovths@gmail.com',
        website: 'https://birganjgovths.edu.bd',
        logo: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=300&q=80',
        cover_image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80',
        description: 'বীরগঞ্জ উপজেলার প্রধান সরকারি মডেল মাধ্যমিক বিদ্যালয়। বিজ্ঞান ও মানবিক শাখায় আধুনিক ল্যাব সুবিধা।',
        subcategory: 'স্কুল',
        rating: 4.6,
        reviewCount: 84,
        isApproved: true,
    },
    {
        id: 'sch-106',
        name: 'পার্বতীপুর সরকারি রেলওয়ে হাই স্কুল',
        address: 'রেলওয়ে জংশন মোড়, পার্বতীপুর, দিনাজপুর',
        upazila: 'পার্বতীপুর',
        latitude: 25.6601,
        longitude: 88.9168,
        established_year: '1944',
        head_name: 'মো: তৌহিদুল আলম',
        head_title: 'প্রধান শিক্ষক',
        contact_number: '01716-779900',
        email: 'parbatipurrhs@yahoo.com',
        website: 'https://parbatipurrhs.edu.bd',
        logo: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=300&q=80',
        cover_image: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80',
        description: 'পার্বতীপুর জংশন এলাকার শতবর্ষী ঐতিহাসিক রেলওয়ে সরকারি উচ্চ বিদ্যালয়। সাংস্কৃতিক ও ক্রীড়া প্রতিযোগিতায় সুখ্যাত।',
        subcategory: 'স্কুল',
        rating: 4.8,
        reviewCount: 92,
        isApproved: true,
    }
];

export default function SchoolPublicPage() {
    const [schools, setSchools] = useState(FALLBACK_SCHOOL_DATA);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedUpazila, setSelectedUpazila] = useState('সকল উপজেলা');
    const [selectedCategory, setSelectedCategory] = useState('সকল প্রতিষ্ঠান');
    
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [selectedSchool, setSelectedSchool] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    const fetchSchools = async () => {
        try {
            setLoading(true);
            const res = await fetch(`${apiBaseUrl}/api/schools`);
            if (res.ok) {
                const data = await res.json();
                if (data.success && Array.isArray(data.data) && data.data.length > 0) {
                    setSchools(data.data);
                    setLoading(false);
                    return;
                }
            }
            setSchools(FALLBACK_SCHOOL_DATA);
        } catch (err) {
            setSchools(FALLBACK_SCHOOL_DATA);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSchools();
    }, []);

    const handleFormSubmit = async (formData) => {
        try {
            setIsSubmitting(true);
            const res = await fetch(`${apiBaseUrl}/api/schools`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            const data = await res.json();
            if (res.ok && data.success) {
                setToastMessage('আপনার স্কুল / প্রতিষ্ঠানের তথ্য সফলভাবে জমা হয়েছে!');
                setIsFormOpen(false);
                fetchSchools();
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

    const filteredSchools = schools.filter((item) => {
        const matchesUpazila = selectedUpazila === 'সকল উপজেলা' || (item.upazila && item.upazila === selectedUpazila);
        
        const q = searchQuery.toLowerCase().trim();
        const matchesSearch =
            !q ||
            (item.name && item.name.toLowerCase().includes(q)) ||
            (item.head_name && item.head_name.toLowerCase().includes(q)) ||
            (item.address && item.address.toLowerCase().includes(q)) ||
            (item.description && item.description.toLowerCase().includes(q));

        let matchesCategory = true;
        if (selectedCategory !== 'সকল প্রতিষ্ঠান') {
            matchesCategory = item.subcategory === selectedCategory;
        }

        return matchesUpazila && matchesSearch && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-slate-50/50 pb-16">
            
            {/* Toast Notification */}
            {toastMessage && (
                <div className="fixed top-5 right-5 z-50 bg-slate-950 text-white px-5 py-3 rounded-2xl shadow-2xl text-xs font-bold flex items-center space-x-2 border border-emerald-500">
                    <FiCheckCircle className="w-4 h-4 text-emerald-400" />
                    <span>{toastMessage}</span>
                </div>
            )}

            {/* Top Navigation Bar */}
            <div className="bg-white border-b border-gray-200/80 sticky top-0 z-30 backdrop-blur-md bg-white/90">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
                    <Link 
                        href="/mistri-seba" 
                        className="inline-flex items-center space-x-2 text-gray-600 hover:text-emerald-900 transition-colors text-xs font-bold bg-gray-100/80 hover:bg-gray-200/80 px-3.5 py-2 rounded-xl"
                    >
                        <FiArrowLeft className="w-4 h-4" />
                        <span>সেবা ডিরেক্টরিতে ফিরে যান</span>
                    </Link>

                    <button
                        onClick={() => setIsFormOpen(true)}
                        className="inline-flex items-center space-x-2 bg-slate-950 hover:bg-emerald-950 text-white text-xs font-extrabold px-4 py-2 rounded-xl shadow-md hover:shadow-lg transition-all"
                    >
                        <FiPlusCircle className="w-4 h-4" />
                        <span>প্রতিষ্ঠানের তথ্য যুক্ত করুন</span>
                    </button>
                </div>
            </div>

            {/* Hero Header */}
            <div className="bg-gradient-to-r from-slate-950 via-emerald-950 to-teal-900 text-white py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-500/20 via-transparent to-transparent pointer-events-none" />
                
                <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
                    <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-white/90 text-xs font-bold">
                        <FiBookOpen className="w-4 h-4 text-emerald-300" />
                        <span>দিনাজপুর জেলা বিদ্যালয় ও শিক্ষা প্রতিষ্ঠান (School) ডিরেক্টরি</span>
                    </div>

                    <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                        স্কুল ও শিক্ষা প্রতিষ্ঠান (School Directory)
                    </h1>
                    
                    <p className="text-xs sm:text-sm text-emerald-100/90 font-medium max-w-2xl mx-auto leading-relaxed">
                        দিনাজপুরের ঐতিহ্যবাহী সরকারি ও বেসরকারি স্কুল, কলেজ, মাদ্রাসা ও কোচিং সেন্টারের বিস্তারিত ঠিকানা, ম্যাপ লোকেশন, যোগাযোগের নম্বর ও বিবরণ।
                    </p>

                    {/* Search & Filter Controls */}
                    <div className="pt-4 grid grid-cols-1 sm:grid-cols-12 gap-3 max-w-3xl mx-auto">
                        <div className="sm:col-span-7 relative">
                            <FiSearch className="absolute left-3.5 top-3.5 text-gray-400 w-4 h-4" />
                            <input
                                type="text"
                                placeholder="প্রতিষ্ঠানের নাম, প্রধান শিক্ষক বা এলাকা লিখে খুঁজুন..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white text-gray-900 text-xs font-semibold placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 shadow-md"
                            />
                        </div>

                        <div className="sm:col-span-5">
                            <select
                                value={selectedUpazila}
                                onChange={(e) => setSelectedUpazila(e.target.value)}
                                className="w-full px-3.5 py-2.5 rounded-xl bg-white text-gray-900 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-emerald-400 shadow-md cursor-pointer"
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
                        {SCHOOL_CATEGORIES.map((cat) => (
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
                        <span>তালিকাভুক্ত শিক্ষা প্রতিষ্ঠান</span>
                        <span className="bg-emerald-100 text-emerald-950 px-2.5 py-0.5 rounded-full text-xs font-black">
                            {filteredSchools.length} টি
                        </span>
                    </h2>
                </div>

                {/* Grid of Schools */}
                {loading ? (
                    <div className="text-center py-16">
                        <div className="animate-spin w-8 h-8 border-4 border-emerald-900 border-t-transparent rounded-full mx-auto mb-3" />
                        <p className="text-xs font-bold text-gray-500">প্রতিষ্ঠানের তথ্য লোড হচ্ছে...</p>
                    </div>
                ) : filteredSchools.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center border border-gray-200/80 shadow-xs">
                        <FiShield className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <h3 className="text-sm font-black text-gray-700 mb-1">কোনো প্রতিষ্ঠান পাওয়া যায়নি</h3>
                        <p className="text-xs text-gray-500 font-medium">অন্য কোনো উপজেলা বা ক্যাটাগরি দিয়ে চেষ্টা করুন।</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredSchools.map((item) => {
                            const mapUrl = (item.latitude && item.longitude)
                                ? `https://www.google.com/maps/search/?api=1&query=${item.latitude},${item.longitude}`
                                : (item.address ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.address)}` : null);

                            return (
                                <div 
                                    key={item._id || item.id} 
                                    className="bg-white rounded-3xl border border-gray-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:-translate-y-1"
                                >
                                    <div>
                                        {/* Cover Image & Logo Badge */}
                                        <div className="relative h-44 w-full bg-slate-100 overflow-hidden">
                                            <img 
                                                src={item.cover_image || 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800'} 
                                                alt={item.name}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                                            
                                            {/* Subcategory Badge */}
                                            <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md text-emerald-300 border border-emerald-500/30 px-3 py-1 rounded-xl text-[10px] font-black uppercase tracking-wider">
                                                {item.subcategory || 'স্কুল'}
                                            </div>

                                            {/* Established Year */}
                                            {item.established_year && (
                                                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md text-gray-900 px-2.5 py-1 rounded-xl text-[10px] font-black shadow-xs flex items-center space-x-1">
                                                    <FiCalendar className="w-3 h-3 text-emerald-700" />
                                                    <span>স্থাপাল: {item.established_year}</span>
                                                </div>
                                            )}

                                            {/* Logo Avatar */}
                                            <div className="absolute -bottom-4 left-5 w-14 h-14 rounded-2xl bg-white p-1 shadow-md border border-gray-100">
                                                <img 
                                                    src={item.logo || 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=300'} 
                                                    alt="logo" 
                                                    className="w-full h-full object-cover rounded-xl"
                                                />
                                            </div>
                                        </div>

                                        <div className="pt-6 px-5 pb-4 space-y-3">
                                            <div>
                                                <h3 className="text-sm font-black text-gray-900 line-clamp-1 group-hover:text-emerald-800 transition-colors">
                                                    {item.name}
                                                </h3>
                                                <p className="text-xs text-gray-500 font-bold flex items-center space-x-1 mt-1">
                                                    <FiMapPin className="text-emerald-700 w-3.5 h-3.5 flex-shrink-0" />
                                                    <span className="truncate">{item.address || item.upazila}</span>
                                                </p>
                                            </div>

                                            {/* Head Teacher / Principal Info */}
                                            {item.head_name && (
                                                <div className="bg-emerald-50/60 border border-emerald-100 rounded-2xl p-3 flex items-center space-x-3">
                                                    <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center flex-shrink-0">
                                                        <FiUserCheck className="w-4 h-4" />
                                                    </div>
                                                    <div className="min-w-0 flex-1">
                                                        <p className="text-[10px] font-extrabold text-emerald-800 uppercase tracking-wide">
                                                            {item.head_title || 'প্রধান শিক্ষক/অধ্যক্ষ'}
                                                        </p>
                                                        <p className="text-xs font-black text-gray-900 truncate">
                                                            {item.head_name}
                                                        </p>
                                                    </div>
                                                </div>
                                            )}

                                            {item.description && (
                                                <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
                                                    {item.description}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Action Bar */}
                                    <div className="p-4 bg-gray-50/80 border-t border-gray-100 grid grid-cols-3 gap-2">
                                        <button
                                            onClick={() => {
                                                setSelectedSchool(item);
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
                                                className="col-span-1 py-2.5 px-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-950 text-[11px] font-black border border-emerald-200 transition-colors flex items-center justify-center space-x-1"
                                            >
                                                <FiMapPin className="w-3 h-3 text-emerald-700" />
                                                <span>ম্যাপ</span>
                                            </a>
                                        ) : (
                                            <div className="col-span-1" />
                                        )}

                                        <a
                                            href={`tel:${item.contact_number}`}
                                            className="col-span-1 py-2.5 px-2 rounded-xl bg-slate-950 hover:bg-emerald-950 text-white text-[11px] font-black flex items-center justify-center space-x-1 shadow-sm transition-colors"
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
            <SchoolFormModal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleFormSubmit}
                isSubmitting={isSubmitting}
            />

            <SchoolDetailModal
                isOpen={isDetailOpen}
                onClose={() => {
                    setIsDetailOpen(false);
                    setSelectedSchool(null);
                }}
                school={selectedSchool}
            />
        </div>
    );
}
