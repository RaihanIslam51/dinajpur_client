'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
    FiSearch, FiMapPin, FiPhone, FiCheckCircle, 
    FiPlusCircle, FiArrowLeft, FiDollarSign, FiShield, FiClock, FiActivity, FiAward
} from 'react-icons/fi';
import AnesthesiologyDetailModal from '../../../src/features/anesthesiology/components/AnesthesiologyDetailModal';
import AnesthesiologyFormModal from '../../../src/features/anesthesiology/components/AnesthesiologyFormModal';

const UPAZILAS = [
    'সকল উপজেলা', 'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const ANESTHESIOLOGY_CATEGORIES = [
    'সকল অ্যানেস্থেসিয়া সেবা',
    'জেনারেল অ্যানেস্থেসিয়া',
    'স্পাইনাল ও এপিডিউরাল ব্লক',
    'পেইন-ফ্রি ডেলিভারি (Epidural Analgesia)',
    'নিউরো & অর্থোপেডিক অ্যানেস্থেসিয়া',
    'আইসিইউ & পোস্ট-অপারেটিভ ক্রিটিক্যাল কেয়ার'
];

const FALLBACK_ANESTHESIOLOGY_DATA = [
    {
        _id: 'anes-101',
        name: 'প্রফেসর ডা. মো. আহসানুল কবীর',
        title: 'অ্যানেস্থেসিওলজি ও ক্রিটিক্যাল কেয়ার বিশেষজ্ঞ',
        degree: 'MBBS, DA, FCPS (Anesthesiology)',
        speciality: 'জেনারেল অ্যানেস্থেসিয়া, স্পাইনাল-এপিডিউরাল ও আইসিইউ কেয়ার',
        workplace: 'দিনাজপুর এম আব্দুর রহিম মেডিকেল কলেজ ও হাসপাতাল',
        chamber: 'দিনাজপুর সার্জিক্যাল অ্যানেস্থেসিয়া ও আইসিইউ কনসালটেশন সেন্টার',
        address: 'মেডিকেল কলেজ রোড, কেবি রোড, দিনাজপুর সদর',
        upazila: 'দিনাজপুর সদর',
        phone: '01711-223344',
        serialPhone: '01711-223345',
        visitingHours: 'বিকাল ৪:০০ - রাত ৯:০০ (ওটি ও আইসিইউ অন-কল)',
        offDay: 'শুক্রবার',
        fee: '৮০০ টাকা',
        experience: '১৮+ বছর',
        services: [
            'জেনারেল ও রিজিওনাল অ্যানেস্থেসিয়া',
            'স্পাইনাল ও এপিডিউরাল ব্লক',
            'পেইন-ফ্রি ডেলিভারি (Epidural Analgesia)',
            'আইসিইউ ও পোস্ট-অপারেটিভ ক্রিটিক্যাল কেয়ার'
        ],
        rating: 4.9,
        reviewCount: 78,
        image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400',
        isApproved: true
    },
    {
        _id: 'anes-102',
        name: 'ডা. মোসাম্মৎ তাহমিনা বেগম',
        title: 'কনসালটেন্ট - অ্যানেস্থেসিওলজি ও পেইন ম্যানেজমেন্ট',
        degree: 'MBBS, MCPS, MD (Anesthesiology)',
        speciality: 'গাইনি ও পেডিয়াট্রিক অ্যানেস্থেসিয়া, পোস্ট-ওটি পেইন রিলিফ',
        workplace: 'দিনাজপুর জেনারেল হাসপাতাল',
        chamber: 'বীরগঞ্জ আইসিইউ ও অ্যানেস্থেসিয়া কেয়ার পয়েন্ট',
        address: 'হাসপাতাল মোড়, বীরগঞ্জ, দিনাজপুর',
        upazila: 'বীরগঞ্জ',
        phone: '01712-334455',
        serialPhone: '01712-334456',
        visitingHours: 'বিকাল ৩:৩০ - রাত ৮:৩০',
        offDay: 'বৃহস্পতিবার',
        fee: '৭০০ টাকা',
        experience: '১২+ বছর',
        services: [
            'গাইনোকোলজিক্যাল সার্জারি অ্যানেস্থেসিয়া',
            'পেডিয়াট্রিক অ্যানেস্থেসিয়া',
            'লোকাল ও নার্ভ ব্লক ক্যাটালিসিস',
            'জরুরি আইসিইউ ভেন্টিলেটর ম্যানেজমেন্ট'
        ],
        rating: 4.8,
        reviewCount: 62,
        image: 'https://images.unsplash.com/photo-1594824813566-8885542f7d54?auto=format&fit=crop&q=80&w=400',
        isApproved: true
    },
    {
        _id: 'anes-103',
        name: 'ডা. মো. রফিকুল ইসলাম চৌধুরী',
        title: 'নিউরো ও অর্থোপেডিক অ্যানেস্থেসিয়া বিশেষজ্ঞ',
        degree: 'MBBS, DA (BSMMU), Fellow in Neuro-Anesthesia',
        speciality: 'ব্রেইন, স্পাইন ও মেজর অর্থোপেডিক ট্রমা সার্জারি অ্যানেস্থেসিয়া',
        workplace: 'দিনাজপুর ট্রমা ও অ্যানেস্থেসিয়া কেয়ার হাসপাতাল',
        chamber: 'পার্বতীপুর সার্জিক্যাল অ্যানেস্থেসিয়া সেন্টার',
        address: 'বাসস্ট্যান্ড রোড, পার্বতীপুর, দিনাজপুর',
        upazila: 'পার্বতীপুর',
        phone: '01713-445566',
        serialPhone: '01713-445567',
        visitingHours: 'বিকাল ৪:০০ - রাত ৮:০০',
        offDay: 'শুক্রবার',
        fee: '৭০০ টাকা',
        experience: '১৪+ বছর',
        services: [
            'নিউরোসার্জারি অ্যানেস্থেসিয়া',
            'অর্থোপেডিক স্পাইনাল ও সিডিউশন ব্লক',
            'ডিজিটাল সিসিইউ ও মনিটরিং কেয়ার',
            'অপারেশন পরবর্তী পেইন পাম্প ম্যানেজমেন্ট'
        ],
        rating: 4.7,
        reviewCount: 45,
        image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400',
        isApproved: true
    }
];

export default function AnesthesiologyPublicPage() {
    const [doctors, setDoctors] = useState(FALLBACK_ANESTHESIOLOGY_DATA);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedUpazila, setSelectedUpazila] = useState('সকল উপজেলা');
    const [selectedCategory, setSelectedCategory] = useState('সকল অ্যানেস্থেসিয়া সেবা');
    
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    const fetchAnesthesiologyServices = async () => {
        try {
            setLoading(true);
            const res = await fetch(`${apiBaseUrl}/api/anesthesiology`);
            if (res.ok) {
                const data = await res.json();
                if (data.success && Array.isArray(data.data) && data.data.length > 0) {
                    setDoctors(data.data);
                    setLoading(false);
                    return;
                }
            }
            setDoctors(FALLBACK_ANESTHESIOLOGY_DATA);
        } catch (err) {
            setDoctors(FALLBACK_ANESTHESIOLOGY_DATA);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAnesthesiologyServices();
    }, []);

    const handleFormSubmit = async (formData) => {
        try {
            setIsSubmitting(true);
            const res = await fetch(`${apiBaseUrl}/api/anesthesiology`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            const data = await res.json();
            if (res.ok && data.success) {
                setToastMessage('আপনার আবেদন সফলভাবে জমা হয়েছে! অনুমোদনের পর নাম প্রদর্শিত হবে।');
                setIsFormOpen(false);
                fetchAnesthesiologyServices();
            } else {
                setToastMessage(data.message || 'আবেদন জমা দেওয়া ব্যর্থ হয়েছে।');
            }
        } catch (err) {
            setToastMessage('নেটওয়ার্ক সমস্যা! পরে চেষ্টা করুন।');
        } finally {
            setIsSubmitting(false);
            setTimeout(() => setToastMessage(''), 5000);
        }
    };

    const filteredDoctors = doctors.filter((doc) => {
        const matchesUpazila = selectedUpazila === 'সকল উপজেলা' || (doc.upazila && doc.upazila === selectedUpazila);
        
        const q = searchQuery.toLowerCase().trim();
        const matchesSearch =
            !q ||
            (doc.name && doc.name.toLowerCase().includes(q)) ||
            (doc.speciality && doc.speciality.toLowerCase().includes(q)) ||
            (doc.serviceType && doc.serviceType.toLowerCase().includes(q)) ||
            (doc.chamber && doc.chamber.toLowerCase().includes(q)) ||
            (doc.degree && doc.degree.toLowerCase().includes(q)) ||
            (doc.degrees && doc.degrees.toLowerCase().includes(q)) ||
            (doc.workplace && doc.workplace.toLowerCase().includes(q)) ||
            (doc.hospitalAffiliation && doc.hospitalAffiliation.toLowerCase().includes(q));

        let matchesCategory = true;
        if (selectedCategory !== 'সকল অ্যানেস্থেসিয়া সেবা') {
            matchesCategory =
                (doc.serviceType && doc.serviceType === selectedCategory) ||
                (doc.speciality && doc.speciality.includes(selectedCategory)) ||
                (doc.services && doc.services.some((s) => s.includes(selectedCategory))) ||
                (doc.specialties && doc.specialties.some((s) => s.includes(selectedCategory)));
        }

        return matchesUpazila && matchesSearch && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-slate-50/50 pb-16">
            
            {/* Toast Notification */}
            {toastMessage && (
                <div className="fixed top-5 right-5 z-50 bg-slate-950 text-white px-5 py-3 rounded-2xl shadow-2xl text-xs font-bold flex items-center space-x-2 border border-indigo-700">
                    <FiCheckCircle className="w-4 h-4 text-indigo-400" />
                    <span>{toastMessage}</span>
                </div>
            )}

            {/* Top Navigation Bar */}
            <div className="bg-white border-b border-gray-200/80 sticky top-0 z-30 backdrop-blur-md bg-white/90">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
                    <Link 
                        href="/mistri-seba" 
                        className="inline-flex items-center space-x-2 text-gray-600 hover:text-indigo-900 transition-colors text-xs font-bold bg-gray-100/80 hover:bg-gray-200/80 px-3.5 py-2 rounded-xl"
                    >
                        <FiArrowLeft className="w-4 h-4" />
                        <span>সেবা ডিরেক্টরিতে ফিরে যান</span>
                    </Link>

                    <button
                        onClick={() => setIsFormOpen(true)}
                        className="inline-flex items-center space-x-2 bg-slate-950 hover:bg-indigo-950 text-white text-xs font-extrabold px-4 py-2 rounded-xl shadow-md hover:shadow-lg transition-all"
                    >
                        <FiPlusCircle className="w-4 h-4" />
                        <span>অ্যানেস্থেসিওলজিস্ট যুক্ত করুন</span>
                    </button>
                </div>
            </div>

            {/* Hero Header */}
            <div className="bg-gradient-to-r from-slate-950 via-indigo-950 to-violet-900 text-white py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-500/20 via-transparent to-transparent pointer-events-none" />
                
                <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
                    <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-white/90 text-xs font-bold">
                        <FiActivity className="w-4 h-4 text-indigo-300" />
                        <span>দিনাজপুর জেলা প্রফেশনাল অ্যানেস্থেসিওলজি & আইসিইউ ডিরেক্টরি</span>
                    </div>

                    <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                        অ্যানেস্থেসিওলজি & ক্রিটিক্যাল কেয়ার (Anesthesiology) ডিরেক্টরি
                    </h1>
                    
                    <p className="text-xs sm:text-sm text-indigo-100/90 font-medium max-w-2xl mx-auto leading-relaxed">
                        নিরাপদ অস্ত্রোপচার, ব্যথাহীন প্রসূতি সেবা (Epidural Analgesia), স্পাইনাল-এপিডিউরাল ও আইসিইউ ভেন্টিলেটর বিশেষজ্ঞদের সরাসরি ফোন নম্বর ও ওটি সময়সূচী।
                    </p>

                    {/* Search & Filter Controls */}
                    <div className="pt-4 grid grid-cols-1 sm:grid-cols-12 gap-3 max-w-3xl mx-auto">
                        <div className="sm:col-span-7 relative">
                            <FiSearch className="absolute left-3.5 top-3.5 text-gray-400 w-4 h-4" />
                            <input
                                type="text"
                                placeholder="ডাক্তারের নাম, ডিগ্রি, এলাকা বা বিষয় লিখে খুঁজুন..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white text-gray-900 text-xs font-semibold placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 shadow-md"
                            />
                        </div>

                        <div className="sm:col-span-5">
                            <select
                                value={selectedUpazila}
                                onChange={(e) => setSelectedUpazila(e.target.value)}
                                className="w-full px-3.5 py-2.5 rounded-xl bg-white text-gray-900 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-indigo-400 shadow-md cursor-pointer"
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
                
                {/* Category Pill Quick Filters */}
                <div className="mb-6 overflow-x-auto pb-2 scrollbar-none">
                    <div className="flex space-x-2">
                        {ANESTHESIOLOGY_CATEGORIES.map((cat) => (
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
                        <span>উপলব্ধ অ্যানেস্থেসিওলজিস্ট ও ক্রিটিক্যাল কেয়ার সেন্টারের তালিকা</span>
                        <span className="bg-indigo-100 text-indigo-950 px-2.5 py-0.5 rounded-full text-xs font-black">
                            {filteredDoctors.length} জন
                        </span>
                    </h2>
                </div>

                {/* Grid of Anesthesiologists */}
                {loading ? (
                    <div className="text-center py-16">
                        <div className="animate-spin w-8 h-8 border-4 border-indigo-900 border-t-transparent rounded-full mx-auto mb-3" />
                        <p className="text-xs font-bold text-gray-500">অ্যানেস্থেসিওলজিস্টদের তথ্য লোড হচ্ছে...</p>
                    </div>
                ) : filteredDoctors.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center border border-gray-200/80 shadow-xs">
                        <FiShield className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <h3 className="text-sm font-black text-gray-700 mb-1">কোনো অ্যানেস্থেসিওলজিস্ট পাওয়া যায়নি</h3>
                        <p className="text-xs text-gray-500 font-medium">অন্য কোনো উপজেলা বা ক্যাটাগরি দিয়ে চেষ্টা করুন।</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredDoctors.map((doc) => (
                            <div 
                                key={doc._id || doc.id} 
                                className="bg-white rounded-3xl border border-gray-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:-translate-y-1"
                            >
                                <div className="p-5 space-y-4">
                                    
                                    {/* Profile Header */}
                                    <div className="flex items-start space-x-4">
                                        <img 
                                            src={doc.photo || doc.image || 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=600&q=80'} 
                                            alt={doc.name}
                                            className="w-16 h-16 rounded-2xl object-cover border-2 border-indigo-100 shadow-sm flex-shrink-0 group-hover:scale-105 transition-transform"
                                        />
                                        <div className="space-y-1 min-w-0 flex-1">
                                            <div className="flex items-center space-x-2">
                                                <span className="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-900 text-[10px] font-black border border-indigo-100">
                                                    {doc.experienceYears ? `${doc.experienceYears} বছর অভিজ্ঞতা` : doc.experience || 'অভিজ্ঞ অ্যানেস্থেসিওলজিস্ট'}
                                                </span>
                                            </div>
                                            <h3 className="text-sm font-black text-gray-900 truncate group-hover:text-indigo-800 transition-colors">
                                                {doc.name}
                                            </h3>
                                            {(doc.degrees || doc.degree) && (
                                                <p className="text-[11px] font-bold text-gray-500 truncate">
                                                    {doc.degrees || doc.degree}
                                                </p>
                                            )}
                                            <p className="text-[11px] font-extrabold text-indigo-900 truncate">
                                                {doc.serviceType || doc.speciality}
                                            </p>
                                            <p className="text-xs text-gray-500 font-bold flex items-center space-x-1">
                                                <FiMapPin className="text-indigo-700 w-3 h-3 flex-shrink-0" />
                                                <span className="truncate">{doc.upazila || 'দিনাজপুর সদর'}</span>
                                            </p>
                                        </div>
                                    </div>

                                    {/* Specialties */}
                                    <div className="space-y-1.5">
                                        <p className="text-[11px] font-extrabold text-gray-400 uppercase tracking-wider">বিশেষ সেবা:</p>
                                        <div className="flex flex-wrap gap-1.5">
                                            {(doc.specialties || doc.services || []).slice(0, 3).map((spec, i) => (
                                                <span key={i} className="px-2.5 py-1 rounded-xl bg-gray-100 text-gray-800 text-[11px] font-bold border border-gray-200">
                                                    {spec}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Wage / Rate */}
                                    <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs">
                                        <span className="text-gray-500 font-bold flex items-center space-x-1">
                                            <FiDollarSign className="text-indigo-700 w-3.5 h-3.5" />
                                            <span>কনসালটেশন ফি:</span>
                                        </span>
                                        <span className="font-extrabold text-indigo-950 bg-indigo-50 px-2.5 py-1 rounded-xl">
                                            {doc.visitingFee ? `৳${doc.visitingFee}` : doc.fee || 'আলোচনা সাপেক্ষে'}
                                        </span>
                                    </div>
                                </div>

                                {/* Card Footer Actions */}
                                <div className="p-4 bg-gray-50/80 border-t border-gray-100 grid grid-cols-2 gap-2">
                                    <button
                                        onClick={() => {
                                            setSelectedDoctor(doc);
                                            setIsDetailOpen(true);
                                        }}
                                        className="w-full py-2.5 px-3 rounded-xl bg-white hover:bg-gray-100 text-gray-800 text-xs font-bold border border-gray-200 transition-colors"
                                    >
                                        বিস্তারিত দেখুন
                                    </button>

                                    <a
                                        href={`tel:${doc.phone || doc.serialPhone}`}
                                        className="w-full py-2.5 px-3 rounded-xl bg-slate-950 hover:bg-indigo-950 text-white text-xs font-extrabold flex items-center justify-center space-x-1.5 shadow-sm transition-colors"
                                    >
                                        <FiPhone className="w-3.5 h-3.5" />
                                        <span>কল করুন</span>
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Modals */}
            <AnesthesiologyFormModal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleFormSubmit}
                isSubmitting={isSubmitting}
            />

            <AnesthesiologyDetailModal
                isOpen={isDetailOpen}
                onClose={() => {
                    setIsDetailOpen(false);
                    setSelectedDoctor(null);
                }}
                doctor={selectedDoctor}
            />
        </div>
    );
}
