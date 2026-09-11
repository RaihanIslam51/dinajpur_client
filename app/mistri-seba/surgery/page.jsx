'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    FiSearch, FiMapPin, FiPhone, FiCheckCircle, 
    FiPlusCircle, FiArrowLeft, FiDollarSign, FiActivity, FiClock
} from 'react-icons/fi';
import SurgeryFormModal from '../../../src/features/surgery/components/SurgeryFormModal';
import SurgeryDetailModal from '../../../src/features/surgery/components/SurgeryDetailModal';

const UPAZILAS = [
    'সকল উপজেলা', 'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const SURGERY_CATEGORIES = [
    'সকল সার্জারি সেবা',
    'জেনারেল & ল্যাপারোস্কোপিক সার্জারি',
    'লেজার পাইলস & ফিস্টুলা অপারেশন',
    'গলব্লাডার পাথর & হার্নিয়া সার্জারি',
    'স্তন্য, থাইরয়েড & টিউমার সার্জারি'
];

const FALLBACK_SURGERY_DATA = [
    {
        id: 'sur_1001',
        name: 'ডাঃ প্রফেসর মোঃ আনোয়ার হোসেন',
        degrees: 'MBBS, FCPS (Surgery), MS (General Surgery), FRCS (Glasgow)',
        hospitalAffiliation: 'প্রাক্তন প্রধান & কনসালটেন্ট (সার্জারি), দিনাজপুর এম আব্দুর রহিম মেডিকেল কলেজ',
        phone: '01713-556677',
        alternatePhone: '01816-889900',
        photo: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=600&q=80',
        serviceType: 'জেনারেল & ল্যাপারোস্কোপিক সার্জারি',
        experienceYears: 22,
        specialties: [
            'ল্যাপারোস্কোপিক পিত্তথলির (Gallbladder) পাথর অপসারণ',
            'বিনা কাটাকাটিতে ফুটো করে অ্যাপেন্ডিসাইটিস অপারেশন',
            'জটিল হার্নিয়া, হাইড্রোসিল & থাইরয়েড সার্জারি'
        ],
        visitingFee: 1000,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:৩০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'মেডিক্যাল মোড়, রয়্যাল সার্জিক্যাল কেয়ার পয়েন্ট (২য় তলা), দিনাজপুর সদর',
        isAvailable: true,
        description: '২২ বছরের অভিজ্ঞ সিনিয়র সার্জন। ল্যাপারোস্কোপিক পিত্তথলির পাথর, অ্যাপেন্ডিসাইটিস, থাইরয়েড ও জটিল পেটের অপারেশনে বিশেষজ্ঞ।',
        workSampleImages: [
            'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80'
        ],
        status: 'approved'
    },
    {
        id: 'sur_1002',
        name: 'দিনাজপুর ল্যাপারোস্কোপিক & লেজার সার্জারি কেন্দ্র',
        degrees: 'আধুনিক কি-হোল ও লেজার সার্জারি বিশেষায়িত হাসপাতাল',
        hospitalAffiliation: 'দিনাজপুর অ্যাডভান্সড সার্জিক্যাল ইনস্টিটিউট',
        phone: '01731-667788',
        alternatePhone: '01919-001122',
        photo: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'লেজার পাইলস & ফিস্টুলা অপারেশন',
        experienceYears: 16,
        specialties: [
            'যন্ত্রণা ছাড়া লেজার প্রোক্টোলজি (পাইলস, ফিশার & ফিস্টুলা)',
            'ল্যাপারোস্কোপিক ইনগুইনাল & ভেন্ট্রাল হার্নিয়া রিপেয়ার',
            'ব্রেস্ট টিউমার, সিস্ট & অনকোলজি সার্জারি'
        ],
        visitingFee: 900,
        chamberTime: 'সকাল ৯:০০ - রাত ৯:০০ (২৪ ঘণ্টা ওটি সাপোর্ট)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'জেল রোড, সেন্ট্রাল সার্জিক্যাল ভবন, দিনাজপুর সদর',
        isAvailable: true,
        description: 'দিনাজপুরের সর্বাধুনিক লেজার ও ল্যাপারোস্কোপিক ওটি সুবিধাসম্পন্ন বিশেষায়িত জেনারেল সার্জারি হাসপাতাল।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'sur_1003',
        name: 'ডাঃ মোঃ মাহবুবার রহমান (সার্জন)',
        degrees: 'MBBS, FCPS (Surgery)',
        hospitalAffiliation: 'সহযোগী অধ্যাপক (সার্জারি বিভাগ), এম আব্দুর রহিম মেডিকেল কলেজ',
        phone: '01822-778899',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'গলব্লাডার পাথর & হার্নিয়া সার্জারি',
        experienceYears: 15,
        specialties: [
            'পিত্তথলির পাথর কি-হোল লেজার সার্জারি',
            'মেশ প্লাস্টি সহ জটিল হার্নিয়া অপারেশন',
            'টিউমার ও চর্বির থলি (Lipoma) স্থায়ী অপসারণ'
        ],
        visitingFee: 800,
        chamberTime: 'বিকাল ৫:০০ - রাত ৯:০০ (বৃহস্পতিবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'পাহাড়পুর, পপুলার সার্জিক্যাল কনসালটেশন ল্যাব, দিনাজপুর সদর',
        isAvailable: true,
        description: '১৫ বছরের সফল ল্যাপারোস্কোপিক ও সাধারণ পেটের সার্জারি সেবা প্রদানকারী আন্তর্জাতিক প্রশিক্ষণপ্রাপ্ত সার্জন।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'sur_1004',
        name: 'বীরগঞ্জ সার্জিক্যাল কেয়ার & ট্রমা সেন্টার',
        degrees: 'জেনারেল সার্জারি ও অ্যাপেন্ডিক্স বিশেষজ্ঞ ক্লিনিক',
        hospitalAffiliation: 'বীরগঞ্জ হেলথ স্পেশালিস্ট কেয়ার',
        phone: '01743-990011',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=600&q=80',
        serviceType: 'জেনারেল & ল্যাপারোস্কোপিক সার্জারি',
        experienceYears: 12,
        specialties: [
            'জরুরি অ্যাপেন্ডিসাইটিস কি-হোল অপারেশন',
            'হাইড্রোসিল, ফোড়া ও পেটের গুটলি সার্জারি',
            'ক্ষত সেলাই ও ছোট দুর্ঘটনা পরবর্তী প্লাস্টিক সার্জারি'
        ],
        visitingFee: 700,
        chamberTime: 'বিকাল ৩:৩০ - রাত ৮:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'বীরগঞ্জ',
        address: 'বীরগঞ্জ জিরো পয়েন্ট, নতুন বাসস্ট্যান্ড রোড, দিনাজপুর',
        isAvailable: true,
        description: 'বীরগঞ্জ উপজেলায় রোগীদের জন্য আধুনিক ওটি ও অভিজ্ঞ সার্জনের পরামর্শ কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'sur_1005',
        name: 'পার্বতীপুর সার্জিক্যাল ডায়াগনস্টিক & ওটি সেন্টার',
        degrees: 'মেডিকেল সার্জন ও সার্জিক্যাল ইমেজিং সেন্টার',
        hospitalAffiliation: 'পার্বতীপুর জংশন সার্জিক্যাল হসপিটাল',
        phone: '01923-223344',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=600&q=80',
        serviceType: 'স্তন্য, থাইরয়েড & টিউমার সার্জারি',
        experienceYears: 14,
        specialties: [
            'ব্রেস্ট টিউমার ও সিস্ট নিরাপদ অপসারণ',
            'থাইরয়েড গ্রন্থির ফোলা ও গলগণ্ড অপারেশন',
            'পাইলস ও ফিশারের লেজার চিকিৎসা'
        ],
        visitingFee: 800,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:৩০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'পার্বতীপুর',
        address: 'পার্বতীপুর সেন্ট্রাল বাসস্ট্যান্ড সংলগ্ন, দিনাজপুর',
        isAvailable: true,
        description: 'পার্বতীপুরে আধুনিক পেইনলেস সার্জারি ও অভিজ্ঞ নারী ও পুরুষ সার্জন দ্বারা অপারেশন সুবিধা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'sur_1006',
        name: 'ফুলবাড়ী সার্জন চেম্বার & সার্জিক্যাল ল্যাব',
        degrees: 'MBBS, MS (Surgery)',
        hospitalAffiliation: 'কনসালটেন্ট সার্জন, ফুলবাড়ী ক্রিসেন্ট হসপিটাল',
        phone: '01754-334455',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80',
        serviceType: 'জেনারেল & ল্যাপারোস্কোপিক সার্জারি',
        experienceYears: 10,
        specialties: [
            'পিত্তথলির পাথর ও অ্যাপেন্ডিক্স সার্জারি',
            'পাইলস, ফিস্টুলা ও এনাল রক্তপাত সমাধান',
            'শরীরের যে কোনো স্থানের টিউমার অপসারণ'
        ],
        visitingFee: 600,
        chamberTime: 'সকাল ১০:০০ - দুপুর ১:৩০ ও বিকাল ৫:০০ - রাত ৮:০০',
        district: 'দিনাজপুর',
        upazila: 'ফুলবাড়ী',
        address: 'ফুলবাড়ী নিমতলা মোড়, ক্রিসেন্ট কমপ্লেক্স, দিনাজপুর',
        isAvailable: true,
        description: 'ফুলবাড়ীতে সাশ্রয়ী ও নিরাপদ পরিবেশের আধুনিক সার্জারি পরামর্শ কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'sur_1007',
        name: 'নবাবগঞ্জ সার্জিক্যাল ইউনিট & ওটি পয়েন্ট',
        degrees: 'জেনারেল ও ট্রমা সার্জারি সেন্টার',
        hospitalAffiliation: 'নবাবগঞ্জ সেন্ট্রাল হেলথ প্লাজা',
        phone: '01835-445566',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'গলব্লাডার পাথর & হার্নিয়া সার্জারি',
        experienceYears: 9,
        specialties: [
            'ল্যাপারোস্কোপিক পিত্তথলির পাথর ও হার্নিয়া',
            'জরুরি সেলাই ও দুর্ঘটনা আঘাত পরবর্তী ড্রেসিং',
            'অন-কল সার্জন ও জরুরি অ্যানেস্থেশিয়া সাপোর্ট'
        ],
        visitingFee: 600,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'নবাবগঞ্জ',
        address: 'নবাবগঞ্জ সদর বাজার, দিনাজপুর',
        isAvailable: true,
        description: 'নবাবগঞ্জ উপজেলায় জরুরি অ্যাপেন্ডিসাইটিস ও হার্নিয়া অপারেশনের নির্ভরযোগ্য সেন্টার।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'sur_1008',
        name: 'বোচাগঞ্জ সেতাবগঞ্জ সার্জারি & ল্যাপারোস্কোপি সেন্টার',
        degrees: 'MBBS, FCPS (Surgery Part-II), MS',
        hospitalAffiliation: 'সিনিয়র সার্জন, সেতাবগঞ্জ ডক্টরস পয়েন্ট',
        phone: '01945-556677',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=600&q=80',
        serviceType: 'জেনারেল & ল্যাপারোস্কোপিক সার্জারি',
        experienceYears: 11,
        specialties: [
            'পিত্তথলির ল্যাপারোস্কোপিক অপারেশন',
            'অর্শ রোগ ও পাইলসের সেফ সার্জারি',
            'হাইড্রোসিল ও হার্নিয়া মেশ রিপেয়ার'
        ],
        visitingFee: 700,
        chamberTime: 'বিকাল ৩:৩০ - রাত ৮:০০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'বোচাগঞ্জ',
        address: 'সেতাবগঞ্জ পৌর মার্কেট, বোচাগঞ্জ, দিনাজপুর',
        isAvailable: true,
        description: 'সেতাবগঞ্জে ছোট ফুটো করে আধুনিক পিত্তথলি ও পেটের দাগহীন অপারেশনের ব্যবস্থা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'sur_1009',
        name: 'চিরিরবন্দর সার্জিক্যাল ফার্স্ট এইড & ক্লিনিক',
        degrees: 'প্রাথমিক সার্জিক্যাল ও অ্যাপেন্ডিক্স স্ক্রিনিং',
        hospitalAffiliation: 'চিরিরবন্দর মেগা মডার্ন ল্যাব',
        phone: '01765-667788',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=600&q=80',
        serviceType: 'গলব্লাডার পাথর & হার্নিয়া সার্জারি',
        experienceYears: 8,
        specialties: [
            'জরুরি পেটের ব্যথার আলট্রাসাউন্ড ও সার্জিক্যাল অ্যাসেসমেন্ট',
            'ছোট কাটা-ছেঁড়া ও ফোঁড়া ইনসিশন ও ড্রেনেজ',
            'সদর মেডিকেল হাসপাতালে ডাইরেক্ট ওটি রেফারেল'
        ],
        visitingFee: 500,
        chamberTime: 'সকাল ৯:০০ - রাত ৯:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'চিরিরবন্দর',
        address: 'চিরিরবন্দর রাণীরবন্দর মোড়, দিনাজপুর',
        isAvailable: true,
        description: 'চিরিরবন্দরে দ্রুত পেটের ব্যথার সার্জিক্যাল জটিলতা নির্ণয় ও প্রাথমিক অপারেশন সাপোর্ট।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'sur_1010',
        name: 'ঘোড়াঘাট সার্জারি স্পেশালিস্ট চেম্বার',
        degrees: 'MBBS, FCPS (Surgery)',
        hospitalAffiliation: 'ঘোড়াঘাট জেনারেল সার্জিক্যাল কেয়ার',
        phone: '01855-778899',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80',
        serviceType: 'স্তন্য, থাইরয়েড & টিউমার সার্জারি',
        experienceYears: 10,
        specialties: [
            'থাইরয়েড রোগ ও স্তনের টিউমার সার্জারি',
            'পাইলস ও ফিস্টুলা স্থায়ী নিরাময়',
            'অ্যাপেন্ডিসাইটিস ও হার্নিয়ার অপারেশন'
        ],
        visitingFee: 700,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:০০ (শনিবার ও মঙ্গলবার)',
        district: 'দিনাজপুর',
        upazila: 'ঘোড়াঘাট',
        address: 'ঘোড়াঘাট জিরো পয়েন্ট, দিনাজপুর',
        isAvailable: true,
        description: 'ঘোড়াঘাটে নিয়মিত অভিজ্ঞ সার্জনের চেম্বার ও প্রি-অপারেটিভ কাউন্সেলিং।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'sur_1011',
        name: 'কাহারোল কান্তনগর সার্জারি পয়েন্ট',
        degrees: 'সার্জিক্যাল কনসালটেশন ও মাইনর ওটি',
        hospitalAffiliation: 'কাহারোল সেবা ডিজিটাল ওটি ল্যাব',
        phone: '01956-889900',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'জেনারেল & ল্যাপারোস্কোপিক সার্জারি',
        experienceYears: 7,
        specialties: [
            'মাইনর ওটিতে লিপোমা, সিস্ট ও কড়া (Corn) অপসারণ',
            'ড্রেসিং ও সেলাই ফ্রেশ করা',
            'সার্জারি পরবর্তী ফলোআপ ড্রেসিং'
        ],
        visitingFee: 500,
        chamberTime: 'সকাল ১০:০০ - রাত ৮:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'কাহারোল',
        address: 'কাহারোল বাজার রোড, দিনাজপুর',
        isAvailable: true,
        description: 'কাহারোলে সাধারণ ও মাইনর সার্জারি রোগীদের জন্য বিশ্বস্ত পরামর্শ সেবা।',
        workSampleImages: [],
        status: 'approved'
    }
];

export default function SurgeryPublicPage() {
    const [doctorList, setDoctorList] = useState(FALLBACK_SURGERY_DATA);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedUpazila, setSelectedUpazila] = useState('সকল উপজেলা');
    const [selectedCategory, setSelectedCategory] = useState('সকল সার্জারি সেবা');
    
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    const fetchSurgeryServices = async () => {
        try {
            setLoading(true);
            const res = await fetch(`${apiBaseUrl}/api/surgery?status=approved`);
            if (res.ok) {
                const data = await res.json();
                if (data.success && Array.isArray(data.data) && data.data.length > 0) {
                    setDoctorList(data.data);
                    setLoading(false);
                    return;
                }
            }
            setDoctorList(FALLBACK_SURGERY_DATA);
        } catch (err) {
            setDoctorList(FALLBACK_SURGERY_DATA);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSurgeryServices();
    }, []);

    const handleFormSubmit = async (formData) => {
        try {
            setIsSubmitting(true);
            const res = await fetch(`${apiBaseUrl}/api/surgery`, {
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

    const filteredList = doctorList.filter(doc => {
        const matchesSearch = 
            doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            doc.phone.includes(searchTerm) ||
            (doc.degrees && doc.degrees.toLowerCase().includes(searchTerm.toLowerCase())) ||
            (doc.hospitalAffiliation && doc.hospitalAffiliation.toLowerCase().includes(searchTerm.toLowerCase())) ||
            (doc.serviceType && doc.serviceType.toLowerCase().includes(searchTerm.toLowerCase())) ||
            doc.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (doc.specialties && doc.specialties.some(s => s.toLowerCase().includes(searchTerm.toLowerCase())));
        
        const matchesUpazila = selectedUpazila === 'সকল উপজেলা' || doc.upazila === selectedUpazila;
        const matchesCategory = selectedCategory === 'সকল সার্জারি সেবা' || doc.serviceType === selectedCategory;

        return matchesSearch && matchesUpazila && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-gray-50/50 pb-16">
            
            {/* Toast Banner */}
            {toastMessage && (
                <div className="fixed top-5 right-5 z-50 bg-emerald-950 text-white px-5 py-3 rounded-2xl shadow-2xl text-xs font-bold flex items-center space-x-2 border border-emerald-700">
                    <FiCheckCircle className="w-4 h-4 text-emerald-400" />
                    <span>{toastMessage}</span>
                </div>
            )}

            {/* Top Navigation Bar */}
            <div className="bg-white border-b border-gray-200/80 sticky top-0 z-30 backdrop-blur-md bg-white/90">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
                    <Link 
                        href="/mistri-seba" 
                        className="inline-flex items-center space-x-2 text-gray-600 hover:text-emerald-800 transition-colors text-xs font-bold bg-gray-100/80 hover:bg-gray-200/80 px-3.5 py-2 rounded-xl"
                    >
                        <FiArrowLeft className="w-4 h-4" />
                        <span>সেবা ডিরেক্টরিতে ফিরে যান</span>
                    </Link>

                    <button
                        onClick={() => setIsFormOpen(true)}
                        className="inline-flex items-center space-x-2 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-extrabold px-4 py-2 rounded-xl shadow-md hover:shadow-lg transition-all"
                    >
                        <FiPlusCircle className="w-4 h-4" />
                        <span>সার্জন বা সার্জিক্যাল চেম্বার যুক্ত করুন</span>
                    </button>
                </div>
            </div>

            {/* Hero Header */}
            <div className="bg-gradient-to-r from-emerald-950 via-teal-950 to-emerald-900 text-white py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-teal-500/20 via-transparent to-transparent pointer-events-none" />
                
                <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
                    <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-white/90 text-xs font-bold">
                        <FiActivity className="w-4 h-4 text-emerald-300" />
                        <span>দিনাজপুর জেলা জেনারেল & ল্যাপারোস্কোপিক সার্জারি ডিরেক্টরি</span>
                    </div>

                    <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                        সার্জন ডাক্তার & ল্যাপারোস্কোপিক সার্জারি ডিরেক্টরি
                    </h1>
                    
                    <p className="text-xs sm:text-sm text-emerald-100/90 font-medium max-w-2xl mx-auto leading-relaxed">
                        পিত্তথলির পাথর, অ্যাপেন্ডিসাইটিস, লেজার পাইলস, হার্নিয়া, থাইরয়েড ও ব্রেস্ট টিউমার বিশেষজ্ঞদের চেম্বার সময়সূচী এবং ওটি সিরিয়াল নম্বর।
                    </p>

                    {/* Search & Filter Controls */}
                    <div className="pt-4 grid grid-cols-1 sm:grid-cols-12 gap-3 max-w-3xl mx-auto">
                        <div className="sm:col-span-7 relative">
                            <FiSearch className="absolute left-3.5 top-3.5 text-gray-400 w-4 h-4" />
                            <input
                                type="text"
                                placeholder="সার্জনের নাম, ডিগ্রি, এলাকা বা বিষয় লিখে খুঁজুন..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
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
                
                {/* Category Pill Quick Filters */}
                <div className="mb-6 overflow-x-auto pb-2 scrollbar-none">
                    <div className="flex space-x-2">
                        {SURGERY_CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all ${
                                    selectedCategory === cat
                                        ? 'bg-emerald-950 text-white shadow-md'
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
                        <span>উপলব্ধ সার্জন ও সার্জিক্যাল ক্লিনিক</span>
                        <span className="bg-emerald-100 text-emerald-900 px-2.5 py-0.5 rounded-full text-xs font-black">
                            {filteredList.length} জন
                        </span>
                    </h2>
                </div>

                {/* Grid of Surgery Providers */}
                {loading ? (
                    <div className="text-center py-16">
                        <div className="animate-spin w-8 h-8 border-4 border-emerald-800 border-t-transparent rounded-full mx-auto mb-3" />
                        <p className="text-xs font-bold text-gray-500">সার্জনদের তথ্য লোড হচ্ছে...</p>
                    </div>
                ) : filteredList.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center border border-gray-200/80 shadow-xs">
                        <FiActivity className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <h3 className="text-sm font-black text-gray-700 mb-1">কোনো সার্জারি বিশেষজ্ঞ তথ্য পাওয়া যায়নি</h3>
                        <p className="text-xs text-gray-500 font-medium">অন্য কোনো উপজেলা বা ক্যাটাগরি দিয়ে চেষ্টা করুন।</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredList.map((doc) => (
                            <div 
                                key={doc.id} 
                                className="bg-white rounded-3xl border border-gray-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:-translate-y-1"
                            >
                                <div className="p-5 space-y-4">
                                    
                                    {/* Profile Header */}
                                    <div className="flex items-start space-x-4">
                                        <img 
                                            src={doc.photo || 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=600&q=80'} 
                                            alt={doc.name}
                                            className="w-16 h-16 rounded-2xl object-cover border-2 border-emerald-100 shadow-sm flex-shrink-0 group-hover:scale-105 transition-transform"
                                        />
                                        <div className="space-y-1 min-w-0 flex-1">
                                            <div className="flex items-center space-x-2">
                                                <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 text-[10px] font-black border border-emerald-100">
                                                    {doc.experienceYears} বছর অভিজ্ঞতা
                                                </span>
                                            </div>
                                            <h3 className="text-sm font-black text-gray-900 truncate group-hover:text-emerald-700 transition-colors">
                                                {doc.name}
                                            </h3>
                                            {doc.degrees && (
                                                <p className="text-[11px] font-bold text-gray-500 truncate">
                                                    {doc.degrees}
                                                </p>
                                            )}
                                            <p className="text-[11px] font-extrabold text-emerald-700 truncate">
                                                {doc.serviceType}
                                            </p>
                                            <p className="text-xs text-gray-500 font-bold flex items-center space-x-1">
                                                <FiMapPin className="text-emerald-600 w-3 h-3 flex-shrink-0" />
                                                <span className="truncate">{doc.upazila}, {doc.district}</span>
                                            </p>
                                        </div>
                                    </div>

                                    {/* Specialties */}
                                    <div className="space-y-1.5">
                                        <p className="text-[11px] font-extrabold text-gray-400 uppercase tracking-wider">বিশেষ ক্ষেত্র:</p>
                                        <div className="flex flex-wrap gap-1.5">
                                            {doc.specialties && doc.specialties.slice(0, 3).map((spec, i) => (
                                                <span key={i} className="px-2.5 py-1 rounded-xl bg-gray-100 text-gray-800 text-[11px] font-bold border border-gray-200">
                                                    {spec}
                                                </span>
                                            ))}
                                            {doc.specialties && doc.specialties.length > 3 && (
                                                <span className="px-2 py-1 rounded-xl bg-emerald-50 text-emerald-800 text-[10px] font-black">
                                                    +{doc.specialties.length - 3} আরও
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Wage / Rate */}
                                    <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs">
                                        <span className="text-gray-500 font-bold flex items-center space-x-1">
                                            <FiDollarSign className="text-emerald-600 w-3.5 h-3.5" />
                                            <span>ভিজিটিং ফি:</span>
                                        </span>
                                        <span className="font-extrabold text-emerald-950 bg-emerald-50 px-2.5 py-1 rounded-xl">
                                            {doc.visitingFee ? `৳${doc.visitingFee}` : 'আলোচনা সাপেক্ষে'}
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
                                        href={`tel:${doc.phone}`}
                                        className="w-full py-2.5 px-3 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-extrabold flex items-center justify-center space-x-1.5 shadow-sm transition-colors"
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
            <SurgeryFormModal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleFormSubmit}
                isSubmitting={isSubmitting}
            />

            <SurgeryDetailModal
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
