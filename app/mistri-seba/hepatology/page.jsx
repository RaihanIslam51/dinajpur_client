'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    FiSearch, FiMapPin, FiPhone, FiCheckCircle, 
    FiPlusCircle, FiArrowLeft, FiDollarSign, FiShield, FiClock, FiActivity
} from 'react-icons/fi';
import HepatologyFormModal from '../../../src/features/hepatology/components/HepatologyFormModal';
import HepatologyDetailModal from '../../../src/features/hepatology/components/HepatologyDetailModal';

const UPAZILAS = [
    'সকল উপজেলা', 'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const HEPATOLOGY_CATEGORIES = [
    'সকল লিভার সেবা',
    'লিভার & পেটরোগ বিশেষজ্ঞ (Hepatologist)',
    'গ্যাস্ট্রো-লিভার ডায়াগনস্টিক & ফাইব্রোস্ক্যান সেন্টার',
    'মহিলা ও শিশুদের গ্যাস্ট্রো-লিভার কেয়ার',
    'জন্ডিস, হেপাটাইটিস & ফ্যাটি লিভার চেম্বার'
];

const FALLBACK_HEPATOLOGY_DATA = [
    {
        id: 'hep_1001',
        name: 'ডাঃ প্রফেসর মোঃ শরিফুল ইসলাম (লিভার স্পেশালিস্ট)',
        degrees: 'MBBS, MD (Hepatology), FCPS (Medicine), MACP (USA)',
        hospitalAffiliation: 'প্রাক্তন বিভাগীয় প্রধান (হেপাটোলজি বিভাগ), দিনাজপুর এম আব্দুর রহিম মেডিকেল কলেজ',
        phone: '01713-223344',
        alternatePhone: '01819-556677',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'লিভার & পেটরোগ বিশেষজ্ঞ (Hepatologist)',
        experienceYears: 18,
        specialties: [
            'ফ্যাটি লিভার (Fatty Liver Grade I-III) আধুনিক স্থায়ী চিকিৎসা',
            'হেপাটাইটিস বি (HBsAg) ও সি ভাইরাসের অ্যান্টিভাইরাল থেরাপি',
            'লিভার সিরোসিস (Cirrhosis) ও পেটে পানি আসা জটিলতা মেটানো'
        ],
        visitingFee: 800,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:৩০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'মেডিক্যাল মোড়, দিনাজপুর গ্যাস্ট্রো-লিভার কেয়ার অ্যান্ড ফাইব্রোস্ক্যান সেন্টার, দিনাজপুর সদর',
        isAvailable: true,
        description: '১৮ বছরের অভিজ্ঞ প্রখ্যাত লিভার, হেপাটাইটিস ও গ্যাস্ট্রো-ইনটেস্টাইনাল রোগ বিশেষজ্ঞ ডাক্তার।',
        workSampleImages: [
            'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80'
        ],
        status: 'approved'
    },
    {
        id: 'hep_1002',
        name: 'দিনাজপুর সেন্ট্রাল গ্যাস্ট্রো-লিভার & এন্ডোস্কোপি সেন্টার',
        degrees: 'বিশেষায়িত হেপাটোলজি টেস্ট, লিভার ফাইব্রোস্ক্যান ও এন্ডোস্কোপি ল্যাব',
        hospitalAffiliation: 'দিনাজপুর সেন্ট্রাল স্পেশালাইজড লিভার হাসপাতাল',
        phone: '01737-889900',
        alternatePhone: '01916-334455',
        photo: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
        serviceType: 'গ্যাস্ট্রো-লিভার ডায়াগনস্টিক & ফাইব্রোস্ক্যান সেন্টার',
        experienceYears: 16,
        specialties: [
            'নন-ইনভেসিভ লিভার স্টিফনেস মেজারমেন্ট (FibroScan)',
            'পেইনলেস ভিডিও এন্ডোস্কোপি & কোলোনোস্কোপি বায়োপসি',
            'পিত্তনালী ও অগ্ন্যাশয়ের পাথর বের করার ইআরসিপি (ERCP)'
        ],
        visitingFee: 600,
        chamberTime: 'সকাল ৯:০০ - দুপুর ১:৩০ ও বিকাল ৪:৩০ - রাত ৯:০০',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'জেল রোড, লিভার টাওয়ার (৩য় তলা), দিনাজপুর সদর',
        isAvailable: true,
        description: 'লিভারের দীর্ঘস্থায়ী প্রদাহ, জন্ডিস, পিত্তথলির পাথর ও এন্ডোস্কোপির আধুনিক ডায়াগনস্টিক সেন্টার।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'hep_1003',
        name: 'ডাঃ রেজওয়ানা চৌধুরী (মহিলা লিভার বিশেষজ্ঞ)',
        degrees: 'MBBS, MD (Hepatology - BSMMU)',
        hospitalAffiliation: 'কনসালটেন্ট (হেপাটোলজি), দিনাজপুর জেনারেল হাসপাতাল',
        phone: '01829-667788',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1594824813571-24a69c100d37?auto=format&fit=crop&w=600&q=80',
        serviceType: 'মহিলা ও শিশুদের গ্যাস্ট্রো-লিভার কেয়ার',
        experienceYears: 11,
        specialties: [
            'গর্ভবতী নারীদের জন্ডিস (Jaundice in Pregnancy) বিশেষায়িত সেবা',
            'শিশুদের লিভার গ্লুকোজ ডিসঅর্ডার ও জন্মগত জন্ডিস নিরাময়',
            'ক্রনিক এসিডিটি, বুক জ্বালা ও বদহজম স্থায়ী চিকিৎসা'
        ],
        visitingFee: 700,
        chamberTime: 'বিকাল ৪:৩০ - রাত ৮:০০ (বৃহস্পতিবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'পাহাড়পুর, উইমেন & চাইল্ড গ্যাস্ট্রো-লিভার চেম্বার, দিনাজপুর সদর',
        isAvailable: true,
        description: 'মহিলা ও শিশুদের লিভার, জন্ডিস ও পরিপাকতন্ত্রের জটিলতার অভিজ্ঞ চিকিৎসক।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'hep_1004',
        name: 'বীরগঞ্জ গ্যাস্ট্রো-লিভার পয়েন্ট & জন্ডিস ক্লিনিক',
        degrees: 'লিভার ও পেটরোগ চেম্বার',
        hospitalAffiliation: 'বীরগঞ্জ রয়েল লিভার ডায়াগনস্টিক',
        phone: '01749-223344',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'লিভার & পেটরোগ বিশেষজ্ঞ (Hepatologist)',
        experienceYears: 10,
        specialties: [
            'জন্ডিস (acute viral hepatitis A/E) দ্রুত নিরাময় ড্রিপ ও ওষুধ',
            'পেটে তীব্র ব্যথা ও লিভারের চর্বি কমানোর খাদ্য তালিকা',
            'পিত্তথলির প্রদাহ (Cholecystitis) স্ক্রিনিং'
        ],
        visitingFee: 500,
        chamberTime: 'বিকাল ৩:৩০ - রাত ৮:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'বীরগঞ্জ',
        address: 'বীরগঞ্জ জিরো পয়েন্ট, নতুন ডক্টরস ডায়াগনস্টিক, দিনাজপুর',
        isAvailable: true,
        description: 'বীরগঞ্জে লিভারের চর্বি, জন্ডিস ও পেট ফাঁপা রোগের নিয়মিত চিকিৎসা সেবা কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'hep_1005',
        name: 'পার্বতীপুর লিভার কেয়ার & গ্যাস্ট্রো ডায়াগনস্টিক',
        degrees: 'MBBS, D-Card, PGT (Hepatology)',
        hospitalAffiliation: 'সিনিয়র মেডিকেল অফিসার (মেডিসিন ও লিভার), পার্বতীপুর জংশন হাসপাতাল',
        phone: '01929-445566',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
        serviceType: 'লিভার & পেটরোগ বিশেষজ্ঞ (Hepatologist)',
        experienceYears: 13,
        specialties: [
            'অ্যালকোহলিক ও নন-অ্যালকোহলিক ফ্যাটি লিভার চিকিৎসা',
            'পেটে গ্যাস, অরুচি ও রক্তবমি (Variceal Bleed) প্রতিরোধ',
            'লিভার ফাংশন টেস্ট (LFT - SGPT/SGOT/Bilirubin) মূল্যায়ন'
        ],
        visitingFee: 500,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:৩০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'পার্বতীপুর',
        address: 'পার্বতীপুর বাসস্ট্যান্ড মোড়, গ্যাস্ট্রো-লিভার স্পেশালিস্ট কেয়ার, দিনাজপুর',
        isAvailable: true,
        description: 'পার্বতীপুরে অভিজ্ঞ ডাক্তার দ্বারা লিভারের কার্যক্ষমতা বৃদ্ধি ও পেটরোগ সমাধান।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'hep_1006',
        name: 'ফুলবাড়ী সানরাইজ গ্যাস্ট্রো-লিভার চেম্বার',
        degrees: 'MBBS, FCPS (Medicine Part-II)',
        hospitalAffiliation: 'কনসালটেন্ট (মেডিসিন ও লিভার), ফুলবাড়ী জেনারেল ডায়াগনস্টিক',
        phone: '01760-556677',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'লিভার & পেটরোগ বিশেষজ্ঞ (Hepatologist)',
        experienceYears: 9,
        specialties: [
            'দীর্ঘদিনের পেটের গ্যাস ও পাতলা পায়খানা নিরাময়',
            'লিভারের ফোড়া (Amebic Liver Abscess) ওষুধে নিরাময়',
            'হেপাটাইটিস বি টিকার ডোজ পরামর্শ'
        ],
        visitingFee: 500,
        chamberTime: 'বিকাল ৩:৩০ - রাত ৮:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'ফুলবাড়ী',
        address: 'ফুলবাড়ী নিমতলা মোড়, লিভার হেলথ ক্লিনিক, দিনাজপুর',
        isAvailable: true,
        description: 'ফুলবাড়ীতে লিভারের জটিলতা ও জন্ডিস কমানোর জন্য নির্ভরযোগ্য চিকিৎসা কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'hep_1007',
        name: 'নবাবগঞ্জ লিভার & গ্যাস্ট্রিক কেয়ার Point',
        degrees: 'লিভার ও পেটরোগ প্রাথমিক চেম্বার',
        hospitalAffiliation: 'নবাবগঞ্জ হেলথ সেন্টার',
        phone: '01841-667788',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
        serviceType: 'লিভার & পেটরোগ বিশেষজ্ঞ (Hepatologist)',
        experienceYears: 8,
        specialties: [
            'প্রস্রাব হলুদ হওয়া ও জন্ডিসের ফার্স্ট এইড',
            'খাওয়ার অরুচি ও বুক জ্বালাপোড়া ড্রপ/ওষুধ',
            'লিভার টনিক ও সুস্থ জীবনধারা পরামর্শ'
        ],
        visitingFee: 400,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'নবাবগঞ্জ',
        address: 'নবাবগঞ্জ বাজার রোড, দিনাজপুর',
        isAvailable: true,
        description: 'নবাবগঞ্জে সাশ্রয়ী খরচে লিভার ও পাকস্থলীর প্রাথমিক সেবা কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'hep_1008',
        name: 'বোচাগঞ্জ সেতাবগঞ্জ লিভার ক্লিনিক',
        degrees: 'MBBS, MD (Medicine & Hepatology)',
        hospitalAffiliation: 'সিনিয়র স্পেশালিস্ট, সেতাবগঞ্জ ডায়াগনস্টিক',
        phone: '01951-778899',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1594824813571-24a69c100d37?auto=format&fit=crop&w=600&q=80',
        serviceType: 'লিভার & পেটরোগ বিশেষজ্ঞ (Hepatologist)',
        experienceYears: 12,
        specialties: [
            'ফ্যাটি লিভার রোগীর ওজন ও ডায়াবেটিস নিয়ন্ত্রণ নির্দেশিকা',
            'লিভার এনজাইম (ALT/AST) স্বাভাবিক করার চিকিৎসা',
            'পিত্তনালীর বাধা নির্ণয়'
        ],
        visitingFee: 500,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:০০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'বোচাগঞ্জ',
        address: 'সেতাবগঞ্জ পৌর মার্কেট, বোচাগঞ্জ, দিনাজপুর',
        isAvailable: true,
        description: 'সেতাবগঞ্জে অভিজ্ঞ চিকিৎসক দ্বারা লিভারের স্বাস্থ্য সুরক্ষার সম্পূর্ণ চিকিৎসা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'hep_1009',
        name: 'চিরিরবন্দর লিভার ফার্স্ট এইড পয়েন্ট',
        degrees: 'জন্ডিস ও লিভার পরামর্শ কেন্দ্র',
        hospitalAffiliation: 'চিরিরবন্দর মেডিকেল কেয়ার',
        phone: '01771-889900',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'লিভার & পেটরোগ বিশেষজ্ঞ (Hepatologist)',
        experienceYears: 7,
        specialties: [
            'জন্ডিস পরীক্ষার বিলিরুবিন টেস্ট পরামর্শ',
            'লিভার সুস্থ রাখার ভেষজ সতর্কতামূলক টিপস',
            'পেটে মেদ জমার ঝুঁকি কমানো'
        ],
        visitingFee: 300,
        chamberTime: 'সকাল ৯:০০ - রাত ৯:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'চিরিরবন্দর',
        address: 'চিরিরবন্দর রাণীরবন্দর বাজার, দিনাজপুর',
        isAvailable: true,
        description: 'চিরিরবন্দরে কম খরচে সাধারণ রোগীদের লিভার সমস্যার প্রাথমিক দিকনির্দেশনা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'hep_1010',
        name: 'ঘোড়াঘাট লিভার & জন্ডিস সেন্টার',
        degrees: 'MBBS, PGT (Hepatology)',
        hospitalAffiliation: 'ঘোড়াঘাট ডায়াগনস্টিক অ্যান্ড লিভার কেয়ার',
        phone: '01861-990011',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
        serviceType: 'লিভার & পেটরোগ বিশেষজ্ঞ (Hepatologist)',
        experienceYears: 9,
        specialties: [
            'হেপাটাইটিস আক্রান্ত রোগীদের কন্টিনিউয়াস ফলোআপ',
            'পেট ফোলা (Ascites) উপশম ওষুধ',
            'পিত্তপাথর শনাক্তকরণ'
        ],
        visitingFee: 400,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:০০ (শনি ও মঙ্গলবার)',
        district: 'দিনাজপুর',
        upazila: 'ঘোড়াঘাট',
        address: 'ঘোড়াঘাট জিরো পয়েন্ট, দিনাজপুর',
        isAvailable: true,
        description: 'ঘোড়াঘাটে অভিজ্ঞ হেপাটোলজিস্ট দ্বারা জন্ডিস ও ফ্যাটি লিভারের আধুনিক চিকিৎসা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'hep_1011',
        name: 'কাহারোল কান্তনগর লিভার সেবা চেম্বার',
        degrees: 'লিভার পরামর্শ কেন্দ্র',
        hospitalAffiliation: 'কাহারোল সেবা ল্যাব',
        phone: '01952-001122',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'লিভার & পেটরোগ বিশেষজ্ঞ (Hepatologist)',
        experienceYears: 6,
        specialties: [
            'পাকস্থলীর আলসার ও লিভার পরিষ্কার রাখার নিয়মাবলী',
            'প্রস্রাব হলুদ হলে করণীয় টিপস',
            'লিভার সুষম ডায়েট চার্ট'
        ],
        visitingFee: 300,
        chamberTime: 'সকাল ১০:০০ - রাত ৮:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'কাহারোল',
        address: 'কাহারোল বাজার রোড, দিনাজপুর',
        isAvailable: true,
        description: 'কাহারোলে সাধারণ রোগীদের জন্য সাশ্রয়ী লিভার সেবা চেম্বার।',
        workSampleImages: [],
        status: 'approved'
    }
];

export default function HepatologyPublicPage() {
    const [doctorList, setDoctorList] = useState(FALLBACK_HEPATOLOGY_DATA);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedUpazila, setSelectedUpazila] = useState('সকল উপজেলা');
    const [selectedCategory, setSelectedCategory] = useState('সকল লিভার সেবা');
    
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    const fetchHepatologyServices = async () => {
        try {
            setLoading(true);
            const res = await fetch(`${apiBaseUrl}/api/hepatology?status=approved`);
            if (res.ok) {
                const data = await res.json();
                if (data.success && Array.isArray(data.data) && data.data.length > 0) {
                    setDoctorList(data.data);
                    setLoading(false);
                    return;
                }
            }
            setDoctorList(FALLBACK_HEPATOLOGY_DATA);
        } catch (err) {
            setDoctorList(FALLBACK_HEPATOLOGY_DATA);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchHepatologyServices();
    }, []);

    const handleFormSubmit = async (formData) => {
        try {
            setIsSubmitting(true);
            const res = await fetch(`${apiBaseUrl}/api/hepatology`, {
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
        const matchesCategory = selectedCategory === 'সকল লিভার সেবা' || doc.serviceType === selectedCategory;

        return matchesSearch && matchesUpazila && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-stone-50/50 pb-16">
            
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
                        className="inline-flex items-center space-x-2 text-gray-600 hover:text-emerald-900 transition-colors text-xs font-bold bg-gray-100/80 hover:bg-gray-200/80 px-3.5 py-2 rounded-xl"
                    >
                        <FiArrowLeft className="w-4 h-4" />
                        <span>সেবা ডিরেক্টরিতে ফিরে যান</span>
                    </Link>

                    <button
                        onClick={() => setIsFormOpen(true)}
                        className="inline-flex items-center space-x-2 bg-emerald-950 hover:bg-slate-900 text-white text-xs font-extrabold px-4 py-2 rounded-xl shadow-md hover:shadow-lg transition-all"
                    >
                        <FiPlusCircle className="w-4 h-4" />
                        <span>লিভার বিশেষজ্ঞ যুক্ত করুন</span>
                    </button>
                </div>
            </div>

            {/* Hero Header */}
            <div className="bg-gradient-to-r from-emerald-950 via-teal-950 to-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-500/20 via-transparent to-transparent pointer-events-none" />
                
                <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
                    <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-white/90 text-xs font-bold">
                        <FiActivity className="w-4 h-4 text-emerald-300" />
                        <span>দিনাজপুর জেলা প্রফেশনাল লিভার ও হেপাটোলজি রোগ ডিরেক্টরি</span>
                    </div>

                    <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                        লিভার & হেপাটোলজি রোগ বিশেষজ্ঞ (Hepatologist) ডিরেক্টরি
                    </h1>
                    
                    <p className="text-xs sm:text-sm text-emerald-100/90 font-medium max-w-2xl mx-auto leading-relaxed">
                        ফ্যাটি লিভার, জন্ডিস, হেপাটাইটিস বি/সি ভাইরাস, লিভার সিরোসিস ও এন্ডোস্কোপি বিশেষজ্ঞ ডাক্তারদের চেম্বার সময়সূচী ও সরাসরি সিরিয়াল মোডাল।
                    </p>

                    {/* Search & Filter Controls */}
                    <div className="pt-4 grid grid-cols-1 sm:grid-cols-12 gap-3 max-w-3xl mx-auto">
                        <div className="sm:col-span-7 relative">
                            <FiSearch className="absolute left-3.5 top-3.5 text-gray-400 w-4 h-4" />
                            <input
                                type="text"
                                placeholder="ডাক্তারের নাম, ডিগ্রি, এলাকা বা বিষয় লিখে খুঁজুন..."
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
                        {HEPATOLOGY_CATEGORIES.map((cat) => (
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
                        <span>উপলব্ধ লিভার ও হেপাটোলজি বিশেষজ্ঞ</span>
                        <span className="bg-emerald-100 text-emerald-950 px-2.5 py-0.5 rounded-full text-xs font-black">
                            {filteredList.length} জন
                        </span>
                    </h2>
                </div>

                {/* Grid of Hepatology Providers */}
                {loading ? (
                    <div className="text-center py-16">
                        <div className="animate-spin w-8 h-8 border-4 border-emerald-900 border-t-transparent rounded-full mx-auto mb-3" />
                        <p className="text-xs font-bold text-gray-500">লিভার চিকিৎসকদের তথ্য লোড হচ্ছে...</p>
                    </div>
                ) : filteredList.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center border border-gray-200/80 shadow-xs">
                        <FiShield className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <h3 className="text-sm font-black text-gray-700 mb-1">কোনো লিভার বিশেষজ্ঞ পাওয়া যায়নি</h3>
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
                                            src={doc.photo || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80'} 
                                            alt={doc.name}
                                            className="w-16 h-16 rounded-2xl object-cover border-2 border-emerald-100 shadow-sm flex-shrink-0 group-hover:scale-105 transition-transform"
                                        />
                                        <div className="space-y-1 min-w-0 flex-1">
                                            <div className="flex items-center space-x-2">
                                                <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-900 text-[10px] font-black border border-emerald-100">
                                                    {doc.experienceYears} বছর অভিজ্ঞতা
                                                </span>
                                            </div>
                                            <h3 className="text-sm font-black text-gray-900 truncate group-hover:text-emerald-800 transition-colors">
                                                {doc.name}
                                            </h3>
                                            {doc.degrees && (
                                                <p className="text-[11px] font-bold text-gray-500 truncate">
                                                    {doc.degrees}
                                                </p>
                                            )}
                                            <p className="text-[11px] font-extrabold text-emerald-900 truncate">
                                                {doc.serviceType}
                                            </p>
                                            <p className="text-xs text-gray-500 font-bold flex items-center space-x-1">
                                                <FiMapPin className="text-emerald-700 w-3 h-3 flex-shrink-0" />
                                                <span className="truncate">{doc.upazila}, {doc.district}</span>
                                            </p>
                                        </div>
                                    </div>

                                    {/* Specialties */}
                                    <div className="space-y-1.5">
                                        <p className="text-[11px] font-extrabold text-gray-400 uppercase tracking-wider">বিশেষ সেবা:</p>
                                        <div className="flex flex-wrap gap-1.5">
                                            {doc.specialties && doc.specialties.slice(0, 3).map((spec, i) => (
                                                <span key={i} className="px-2.5 py-1 rounded-xl bg-gray-100 text-gray-800 text-[11px] font-bold border border-gray-200">
                                                    {spec}
                                                </span>
                                            ))}
                                            {doc.specialties && doc.specialties.length > 3 && (
                                                <span className="px-2 py-1 rounded-xl bg-emerald-50 text-emerald-900 text-[10px] font-black">
                                                    +{doc.specialties.length - 3} আরও
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Wage / Rate */}
                                    <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs">
                                        <span className="text-gray-500 font-bold flex items-center space-x-1">
                                            <FiDollarSign className="text-emerald-700 w-3.5 h-3.5" />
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
                                        className="w-full py-2.5 px-3 rounded-xl bg-emerald-950 hover:bg-slate-900 text-white text-xs font-extrabold flex items-center justify-center space-x-1.5 shadow-sm transition-colors"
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
            <HepatologyFormModal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleFormSubmit}
                isSubmitting={isSubmitting}
            />

            <HepatologyDetailModal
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
