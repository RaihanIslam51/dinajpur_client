'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    FiSearch, FiMapPin, FiPhone, FiCheckCircle, FiXCircle, 
    FiBriefcase, FiDollarSign, FiPlusCircle, FiArrowLeft, FiTv, FiTv as FiMonitor
} from 'react-icons/fi';
import TvServicingFormModal from '../../../src/features/tvServicing/components/TvServicingFormModal';
import TvServicingDetailModal from '../../../src/features/tvServicing/components/TvServicingDetailModal';

const UPAZILAS = [
    'সকল উপজেলা', 'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const TV_SPECIALTIES = [
    'স্মার্ট অ্যান্ড্রয়েড, 4K UHD ও 8K OLED টিভি সার্ভিসিং',
    'এলইডি টিভি নো-ডিসপ্লে (No Display) ও ডিসপ্লে বার্নিং প্যানেল রিপেয়ার',
    'টিভি মাদারবোর্ড (Motherboard), প্রসেসর আইসি ও পাওয়ার সাপ্লাই মেরামত',
    'এলইডি টিভির ব্যাকলাইট (LED Backlight) চেঞ্জ ও ব্রাইটনেস ফিক্স',
    'পিকচার ভার্টিকাল/হরিজন্টাল দাগ (Vertical Lines) ও ডাবল ইমেজিং মেরামত',
    'স্মার্ট টিভি সফটওয়্যার ইনস্টলেশন ও রিমোট সেন্সর রিপেয়ার'
];

const FALLBACK_TV_LIST = [
    {
        id: 'tv_1001',
        name: 'মোঃ হারুনুর রশিদ (চিফ স্মার্ট টিভি ও প্যানেল ইঞ্জিনিয়ার)',
        phone: '01715-998877',
        alternatePhone: '01812-334455',
        photo: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&w=600&q=80',
        experienceYears: 12,
        specialties: [
            'স্মার্ট অ্যান্ড্রয়েড, 4K UHD ও 8K OLED টিভি সার্ভিসিং',
            'এলইডি টিভি নো-ডিসপ্লে (No Display) ও ডিসপ্লে বার্নিং প্যানেল রিপেয়ার',
            'টিভি মাদারবোর্ড (Motherboard), প্রসেসর আইসি ও পাওয়ার সাপ্লাই মেরামত'
        ],
        dailyWage: 600,
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'স্টেশন রোড, আধুনিক ইলেক্ট্রনিক্স মার্কেট (৩য় তলা), দিনাজপুর সদর',
        isAvailable: true,
        description: '১২ বছরের অভিজ্ঞ সার্টিফাইড টিভি ইঞ্জিনিয়ার। সোনি (Sony), স্যামসাং (Samsung), এলজি (LG), ওয়ালটন (Walton) ও ভিশন (Vision) স্মার্ট টিভির ডিসপ্লে প্যানেল বন্ডিং, নো-পাওয়ার ও সকার আইসি প্রবলেম ফিক্স করি।',
        workSampleImages: [
            'https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=600&q=80',
            'https://images.unsplash.com/photo-1461151304267-38535e780c79?auto=format&fit=crop&w=600&q=80'
        ],
        status: 'approved'
    },
    {
        id: 'tv_1002',
        name: 'মোঃ শফিকুল ইসলাম (ব্যাকলাইট ও পিকচার প্যানেল স্পেশালিস্ট)',
        phone: '01726-112233',
        alternatePhone: '01918-445566',
        photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
        experienceYears: 9,
        specialties: [
            'এলইডি টিভির ব্যাকলাইট (LED Backlight) চেঞ্জ ও ব্রাইটনেস ফিক্স',
            'পিকচার ভার্টিকাল/হরিজন্টাল দাগ (Vertical Lines) ও ডাবল ইমেজিং মেরামত',
            'স্মার্ট টিভি সফটওয়্যার ইনস্টলেশন ও রিমোট সেন্সর রিপেয়ার'
        ],
        dailyWage: 500,
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'চারু বাবুর মোড়, ইলেকট্রনিক্স প্লাজা, দিনাজপুর সদর',
        isAvailable: true,
        description: 'অরিজিনাল ব্যাকলাইট স্ট্রিপ প্রতিস্থাপন, স্ক্রিন লাইনের কাজ এবং সফটওয়্যার ঝুলন্ত (Logo Sticking) প্রবলেম ১০০% গ্যারান্টিসহ সমাধান করি।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'tv_1003',
        name: 'মোঃ লিটন ইসলাম',
        phone: '01834-889900',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
        experienceYears: 7,
        specialties: [
            'চায়না অ্যান্ডয়েড টিভি মেকার ও সিস্টেম সার্ভিস',
            'টিভি অডিও সাউন্ড প্রবলেম ও স্পিকার চেঞ্জ',
            'এচডিএমআই (HDMI) ও এভি (AV) পোর্ট সোল্ডারিং ও পার্টস চেঞ্জ'
        ],
        dailyWage: 500,
        district: 'দিনাজপুর',
        upazila: 'বীরগঞ্জ',
        address: 'বীরগঞ্জ পুরানো বাসস্ট্যান্ড সংলগ্ন টিভি মেকানিক সেন্টার, দিনাজপুর',
        isAvailable: true,
        description: 'বীরগঞ্জ এলাকার বিশ্বস্ত টিভি মিস্ত্রি। চায়না এলইডি, অ্যান্ড্রয়েড টিভি ও নরমাল এলইডি টিভির সাউন্ড, পিকচার ও পাওয়ার সেকশন দ্রুত সার্ভিসিং করি।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'tv_1004',
        name: 'মোঃ আজহারুল ইসলাম (পাওয়ার ব্যাংক ও সার্কিট বোর্ড মাস্টার)',
        phone: '01741-556677',
        alternatePhone: '01611-223344',
        photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
        experienceYears: 10,
        specialties: [
            'পাওয়ার কার্ড (Power Board) ও ডেড টিভি সার্ভিসিং',
            'ইউনিভার্সেল টিভি মাদারবোর্ড (Universal Combo Board) ফিটিং',
            'ভোল্টেজ প্রটেকশন ফিউজ ও ক্যাপাসিটর চেঞ্জ'
        ],
        dailyWage: 550,
        district: 'দিনাজপুর',
        upazila: 'পার্বতীপুর',
        address: 'পার্বতীপুর নতুন বাজার ইলেকট্রিক মার্কেট, দিনাজপুর',
        isAvailable: true,
        description: 'বজ্রপাত বা ভোল্টেজ শর্টে নষ্ট হওয়া ডেড এলইডি টিভি সচল করতে সার্বিক সার্কিট আইসি পরিবর্তন ও মাদারবোর্ড ফিটিং সার্ভিস প্রদান করি।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'tv_1005',
        name: 'মোঃ জাহিদ হাসান (স্মার্ট টিভি ও সাউন্ড সিস্টেম টেকনিশিয়ান)',
        phone: '01925-334455',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80',
        experienceYears: 6,
        specialties: [
            'অ্যান্ড্রয়েড স্মার্ট টিভি ওাইফাই (WiFi) ও ব্লুটুথ প্রবলেম ফিক্স',
            'হোম থিয়েটার ও টিভি সাউন্ড আউটপুট প্যানেল মেরামত',
            'ওয়াল মাউন্ট ব্র্যাকেট (Wall Mount) ও টিভি ফিটিং'
        ],
        dailyWage: 450,
        district: 'দিনাজপুর',
        upazila: 'ফুলবাড়ী',
        address: 'ফুলবাড়ী নিমতলা মোড়, স্যাটেলাইট ও টিভি কেয়ার, দিনাজপুর',
        isAvailable: true,
        description: 'ফুলবাড়ীতে বাসা ও অফিসে গিয়ে স্মার্ট টিভি ওয়ালে ফিটিং, ওয়াইফাই সংযোগ ও অ্যান্ডয়েড অপটিমাইজেশন সার্ভিস দিয়ে থাকি।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'tv_1006',
        name: 'মোঃ শামীম হোসেন',
        phone: '01718-443322',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
        experienceYears: 8,
        specialties: [
            'সিআরটি (CRT) পুরানো টিভি ও কারেন্ট মেকানিক সার্ভিস',
            'এলইডি টিভি রেড লাইট ইন্ডিকেটর ব্লিন্কিং ব্লকিং সমাধান',
            'পাওয়ার ক্যাবল ও ইনভার্টার প্যানেল মেকানিক্স'
        ],
        dailyWage: 450,
        district: 'দিনাজপুর',
        upazila: 'নবাবগঞ্জ',
        address: 'নবাবগঞ্জ কেন্দ্রীয় বাজার, টিভি গ্যারেজ, দিনাজপুর',
        isAvailable: true,
        description: '৮ বছরের অভিজ্ঞতায় সিআরটি এবং এলইডি টিভির সব ধরনের হার্ডওয়্যার ত্রুটি দক্ষ হাতে মেরামত করি।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'tv_1007',
        name: 'মোঃ আসাদুজ্জামান (প্যানেল কোফ আইসি বন্ডিং এক্সপার্ট)',
        phone: '01815-776655',
        alternatePhone: '01799-881122',
        photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
        experienceYears: 11,
        specialties: [
            'COF IC ও গ্লাস প্যানেল রিপেয়ার বন্ডিং মেশিন টেকনোলজি',
            '4K/8K স্মার্ট টিভি কালার ফ্লিকারিং ও ব্লার স্ক্রিন সমাধান',
            'এলজি ও সোনি ট্রু-কালার ডিসপ্লে টিউনিং'
        ],
        dailyWage: 600,
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'মালদহ পটি, হাইটেক টিভি সার্ভিসিং সেন্টার, দিনাজপুর সদর',
        isAvailable: true,
        description: 'লেজার ও কোফ বন্ডিং মেশিনের মাধ্যমে ডিসপ্লে প্যানেল নতুন মতন মেরামত করা হয়। অরিজিনাল পার্টসের নিশ্চয়তা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'tv_1008',
        name: 'মোঃ তানভীর আহমেদ',
        phone: '01914-665544',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80',
        experienceYears: 5,
        specialties: [
            'স্মার্ট টিভি অ্যান্ডয়েড ফ্রেমওয়্যার রি-ফ্ল্যাশ',
            'ওয়াল মার্সেল ও সিঙ্গার টিভি মাদারবোর্ড সার্ভিস',
            'ব্যাকলাইট চেঞ্জ ও রি-সোল্ডারিং'
        ],
        dailyWage: 400,
        district: 'দিনাজপুর',
        upazila: 'বোচাগঞ্জ',
        address: 'সেতাবগঞ্জ বাজার, বোচাগঞ্জ, দিনাজপুর',
        isAvailable: true,
        description: 'বোচাগঞ্জ এলাকায় স্বল্প খরচে বাসাবাড়ির এলইডি ও স্মার্ট টিভি টিউনিং ও মেকানিক সেবা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'tv_1009',
        name: 'মোঃ মোবারক হোসেন',
        phone: '01735-990011',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=600&q=80',
        experienceYears: 7,
        specialties: [
            'স্মার্ট ও সিআরটি টিভি মাদারবোর্ড প্রসেসর কুলিং ফিক্স',
            'টিভি অটো-অফ (Auto Shut-Off) প্রবলেম সল্যুশন',
            'পাওয়ার ট্রান্সফরমার ও ড্রাইভার বোর্ড চেইঞ্জ'
        ],
        dailyWage: 450,
        district: 'দিনাজপুর',
        upazila: 'চিরিরবন্দর',
        address: 'চিরিরবন্দর রেলগেট সংলগ্ন টিভি মেকানিক শপ, দিনাজপুর',
        isAvailable: true,
        description: 'চিরিরবন্দরের অভিজ্ঞ মেকানিক। টিভির অটোমেটিক বন্ধ হয়ে যাওয়া এবং ডিসপ্লে আবছা হওয়া দ্রুত ফিক্স করি।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'tv_1010',
        name: 'মোঃ মোস্তাক হোসেন (হোম ডেলিভারি ও হোম সার্ভিস মেকানিক)',
        phone: '01844-332211',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80',
        experienceYears: 9,
        specialties: [
            'বাসায় গিয়ে অন-স্পট ব্যাকলাইট ও সার্কিট সার্ভিস',
            'ওয়াল্টন, ভিশন ও মিনিস্টার টিভি প্যানেল ও পার্টস ফেচিং',
            'স্মার্ট টিভি অ্যাপস ও ইউটিউব কনফিগারেশন'
        ],
        dailyWage: 500,
        district: 'দিনাজপুর',
        upazila: 'ঘোড়াঘাট',
        address: 'ঘোড়াঘাট বাসস্ট্যান্ড, ডিজিটাল টিভি সার্ভিস, দিনাজপুর',
        isAvailable: true,
        description: 'ঘোড়াঘাট ও আশপাশের এলাকায় বাসায় গিয়ে টিভি দেখা ও কাস্টমার ফ্রেন্ডলি সার্ভিসের নির্ভরযোগ্য নাম।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'tv_1011',
        name: 'মোঃ কামরুল হাসান (ডিসপ্লে ও গ্লাস প্যানেল টেকনিশিয়ান)',
        phone: '01755-667788',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=600&q=80',
        experienceYears: 6,
        specialties: [
            'এলইডি ও ওএলইডি ভাঙা স্ক্রিন চেঞ্জ ও ডিসপ্লে ফ্রেম রিপেয়ার',
            'টিভি নো-পাওয়ার অ্যান্ড নো-পিকচার ট্রাবলশুটিং',
            'ইউনিভার্সেল টিভি রিমোট ও সেন্সর টিউনিং'
        ],
        dailyWage: 450,
        district: 'দিনাজপুর',
        upazila: 'কাহারোল',
        address: 'কাহারোল বাজার, ইলেকট্রনিক্স সার্ভিস সেন্টার, দিনাজপুর',
        isAvailable: true,
        description: 'কাহারোলে সততার সাথে এলইডি ও স্মার্ট টিভির সমস্ত মেকানিক্যাল ও ইলেকট্রনিক প্রবলেম সলভ করে থাকি।',
        workSampleImages: [],
        status: 'approved'
    }
];

export default function TvServicingPage() {
    const [mistriList, setMistriList] = useState(FALLBACK_TV_LIST);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedUpazila, setSelectedUpazila] = useState('সকল উপজেলা');
    const [selectedSpecialty, setSelectedSpecialty] = useState('');
    
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [selectedMistri, setSelectedMistri] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    const fetchTvServicings = async () => {
        try {
            setLoading(true);
            const res = await fetch(`${apiBaseUrl}/api/tv-servicing?status=approved`);
            if (res.ok) {
                const data = await res.json();
                if (data.success && Array.isArray(data.data) && data.data.length > 0) {
                    setMistriList(data.data);
                    setLoading(false);
                    return;
                }
            }
            setMistriList(FALLBACK_TV_LIST);
        } catch (err) {
            setMistriList(FALLBACK_TV_LIST);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTvServicings();
    }, []);

    const handleFormSubmit = async (formData) => {
        try {
            setIsSubmitting(true);
            const res = await fetch(`${apiBaseUrl}/api/tv-servicing`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            const data = await res.json();
            if (res.ok && data.success) {
                setToastMessage('আপনার আবেদন সফলভাবে জমা হয়েছে! অনুমোদনের পর নাম প্রদর্শিত হবে।');
                setIsFormOpen(false);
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

    const filteredList = mistriList.filter(mistri => {
        const matchesSearch = 
            mistri.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            mistri.phone.includes(searchTerm) ||
            mistri.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (mistri.specialties && mistri.specialties.some(s => s.toLowerCase().includes(searchTerm.toLowerCase())));
        
        const matchesUpazila = selectedUpazila === 'সকল উপজেলা' || mistri.upazila === selectedUpazila;
        const matchesSpecialty = !selectedSpecialty || (mistri.specialties && mistri.specialties.includes(selectedSpecialty));

        return matchesSearch && matchesUpazila && matchesSpecialty;
    });

    return (
        <div className="min-h-screen bg-gray-50/50 pb-16">
            
            {/* Toast Banner */}
            {toastMessage && (
                <div className="fixed top-5 right-5 z-50 bg-indigo-900 text-white px-5 py-3 rounded-2xl shadow-2xl text-xs font-bold flex items-center space-x-2 border border-indigo-700">
                    <FiCheckCircle className="w-4 h-4 text-emerald-400" />
                    <span>{toastMessage}</span>
                </div>
            )}

            {/* Top Navigation Bar */}
            <div className="bg-white border-b border-gray-200/80 sticky top-0 z-30 backdrop-blur-md bg-white/90">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
                    <Link 
                        href="/mistri-seba" 
                        className="inline-flex items-center space-x-2 text-gray-600 hover:text-indigo-800 transition-colors text-xs font-bold bg-gray-100/80 hover:bg-gray-200/80 px-3.5 py-2 rounded-xl"
                    >
                        <FiArrowLeft className="w-4 h-4" />
                        <span>মিস্ত্রি সেবায় ফিরে যান</span>
                    </Link>

                    <button
                        onClick={() => setIsFormOpen(true)}
                        className="inline-flex items-center space-x-2 bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-extrabold px-4 py-2 rounded-xl shadow-md hover:shadow-lg transition-all"
                    >
                        <FiPlusCircle className="w-4 h-4" />
                        <span>টিভি মিস্ত্রি নিবন্ধন করুন</span>
                    </button>
                </div>
            </div>

            {/* Hero Header */}
            <div className="bg-gradient-to-r from-indigo-950 via-blue-900 to-indigo-900 text-white py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-500/20 via-transparent to-transparent pointer-events-none" />
                
                <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
                    <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-white/90 text-xs font-bold">
                        <FiMonitor className="w-4 h-4 text-blue-300" />
                        <span>দিনাজপুর জেলা ডিজিটাল স্মার্ট সার্ভিস</span>
                    </div>

                    <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                        স্মার্ট অ্যান্ডয়েড ও এলইডি টিভি সার্ভিসিং মিস্ত্রি
                    </h1>
                    
                    <p className="text-xs sm:text-sm text-indigo-100/90 font-medium max-w-2xl mx-auto leading-relaxed">
                        দিনাজপুর জেলা সদর ও সকল উপজেলার অভিজ্ঞ টিভি মেকানিক, ব্যাকলাইট ও 4K/OLED ডিসপ্লে প্যানেল বন্ডিং এক্সপার্টদের সাথে সরাসরি ফোনে যোগাযোগ করুন।
                    </p>

                    {/* Search & Filter Controls */}
                    <div className="pt-4 grid grid-cols-1 sm:grid-cols-12 gap-3 max-w-3xl mx-auto">
                        <div className="sm:col-span-7 relative">
                            <FiSearch className="absolute left-3.5 top-3.5 text-gray-400 w-4 h-4" />
                            <input
                                type="text"
                                placeholder="নাম, এলাকা বা টিভির সমস্যা লিখে খুঁজুন..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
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
                
                {/* Specialty Pill Quick Filters */}
                <div className="mb-6 overflow-x-auto pb-2 scrollbar-none">
                    <div className="flex space-x-2">
                        <button
                            onClick={() => setSelectedSpecialty('')}
                            className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all ${
                                selectedSpecialty === ''
                                    ? 'bg-indigo-800 text-white shadow-md'
                                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                            }`}
                        >
                            সকল কাজ
                        </button>
                        {TV_SPECIALTIES.map((spec) => (
                            <button
                                key={spec}
                                onClick={() => setSelectedSpecialty(selectedSpecialty === spec ? '' : spec)}
                                className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all ${
                                    selectedSpecialty === spec
                                        ? 'bg-indigo-800 text-white shadow-md'
                                        : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                                }`}
                            >
                                {spec}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Count Header */}
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-sm font-black text-gray-800 flex items-center space-x-2">
                        <span>উপলব্ধ টিভি মিস্ত্রি তালিকা</span>
                        <span className="bg-indigo-100 text-indigo-800 px-2.5 py-0.5 rounded-full text-xs font-black">
                            {filteredList.length} জন
                        </span>
                    </h2>
                </div>

                {/* Grid of Mistris */}
                {loading ? (
                    <div className="text-center py-16">
                        <div className="animate-spin w-8 h-8 border-4 border-indigo-700 border-t-transparent rounded-full mx-auto mb-3" />
                        <p className="text-xs font-bold text-gray-500">টিভি মেকানিক তথ্য লোড হচ্ছে...</p>
                    </div>
                ) : filteredList.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center border border-gray-200/80 shadow-xs">
                        <FiMonitor className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <h3 className="text-sm font-black text-gray-700 mb-1">কোনো টিভি মিস্ত্রি পাওয়া যায়নি</h3>
                        <p className="text-xs text-gray-500 font-medium">অন্য কোনো উপজেলা বা সার্চ টার্ম দিয়ে চেষ্টা করুন।</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredList.map((mistri) => (
                            <div 
                                key={mistri.id} 
                                className="bg-white rounded-3xl border border-gray-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:-translate-y-1"
                            >
                                <div className="p-5 space-y-4">
                                    
                                    {/* Profile Header */}
                                    <div className="flex items-start space-x-4">
                                        <img 
                                            src={mistri.photo || 'https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=600&q=80'} 
                                            alt={mistri.name}
                                            className="w-16 h-16 rounded-2xl object-cover border-2 border-indigo-100 shadow-sm flex-shrink-0 group-hover:scale-105 transition-transform"
                                        />
                                        <div className="space-y-1 min-w-0 flex-1">
                                            <div className="flex items-center space-x-2">
                                                <span className="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 text-[10px] font-black border border-indigo-100">
                                                    {mistri.experienceYears} বছর অভিজ্ঞতা
                                                </span>
                                            </div>
                                            <h3 className="text-sm font-black text-gray-900 truncate group-hover:text-indigo-700 transition-colors">
                                                {mistri.name}
                                            </h3>
                                            <p className="text-xs text-gray-500 font-bold flex items-center space-x-1">
                                                <FiMapPin className="text-indigo-600 w-3 h-3 flex-shrink-0" />
                                                <span className="truncate">{mistri.upazila}, {mistri.district}</span>
                                            </p>
                                        </div>
                                    </div>

                                    {/* Specialties */}
                                    <div className="space-y-1.5">
                                        <p className="text-[11px] font-extrabold text-gray-400 uppercase tracking-wider">বিশেষজ্ঞতা:</p>
                                        <div className="flex flex-wrap gap-1.5">
                                            {mistri.specialties && mistri.specialties.slice(0, 3).map((spec, i) => (
                                                <span key={i} className="px-2.5 py-1 rounded-xl bg-gray-100 text-gray-800 text-[11px] font-bold border border-gray-200">
                                                    {spec}
                                                </span>
                                            ))}
                                            {mistri.specialties && mistri.specialties.length > 3 && (
                                                <span className="px-2 py-1 rounded-xl bg-indigo-50 text-indigo-700 text-[10px] font-black">
                                                    +{mistri.specialties.length - 3} আরও
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Wage / Rate */}
                                    <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs">
                                        <span className="text-gray-500 font-bold flex items-center space-x-1">
                                            <FiDollarSign className="text-indigo-600 w-3.5 h-3.5" />
                                            <span>সার্ভিস ফি:</span>
                                        </span>
                                        <span className="font-extrabold text-indigo-900 bg-indigo-50 px-2.5 py-1 rounded-xl">
                                            {mistri.dailyWage ? `৳${mistri.dailyWage}` : 'আলোচনা সাপেক্ষে'}
                                        </span>
                                    </div>
                                </div>

                                {/* Card Footer Actions */}
                                <div className="p-4 bg-gray-50/80 border-t border-gray-100 grid grid-cols-2 gap-2">
                                    <button
                                        onClick={() => {
                                            setSelectedMistri(mistri);
                                            setIsDetailOpen(true);
                                        }}
                                        className="w-full py-2.5 px-3 rounded-xl bg-white hover:bg-gray-100 text-gray-800 text-xs font-bold border border-gray-200 transition-colors"
                                    >
                                        বিস্তারিত দেখুন
                                    </button>

                                    <a
                                        href={`tel:${mistri.phone}`}
                                        className="w-full py-2.5 px-3 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-extrabold flex items-center justify-center space-x-1.5 shadow-sm transition-colors"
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
            <TvServicingFormModal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleFormSubmit}
                isSubmitting={isSubmitting}
            />

            <TvServicingDetailModal
                isOpen={isDetailOpen}
                onClose={() => {
                    setIsDetailOpen(false);
                    setSelectedMistri(null);
                }}
                mistri={selectedMistri}
            />
        </div>
    );
}
