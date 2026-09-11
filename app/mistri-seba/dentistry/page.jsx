'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    FiSearch, FiMapPin, FiPhone, FiCheckCircle, 
    FiPlusCircle, FiArrowLeft, FiDollarSign, FiSmile, FiClock
} from 'react-icons/fi';
import DentistryFormModal from '../../../src/features/dentistry/components/DentistryFormModal';
import DentistryDetailModal from '../../../src/features/dentistry/components/DentistryDetailModal';

const UPAZILAS = [
    'সকল উপজেলা', 'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const DENTISTRY_CATEGORIES = [
    'সকল ডেন্টিস্ট্রি সেবা',
    'ডেন্টাল সার্জারি & রুট ক্যানেল',
    'দাঁত বাঁধানো & ক্রাউন ব্রীজ',
    'অর্থোডন্টিক্স & ব্রেসেস সাজানো',
    'লেজার স্কেলিং & ওরাল কেয়ার'
];

const FALLBACK_DENTISTRY_DATA = [
    {
        id: 'den_1001',
        name: 'ডাঃ মোঃ শরিফুল ইসলাম (ডেন্টাল সার্জন)',
        degrees: 'BDS (Rajshahi University), PGT (Oral & Maxillofacial Surgery)',
        hospitalAffiliation: 'প্রাক্তন সিনিয়র ডেন্টাল সার্জন, দিনাজপুর এম আব্দুর রহিম মেডিকেল কলেজ',
        phone: '01714-667788',
        alternatePhone: '01817-990011',
        photo: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ডেন্টাল সার্জারি & রুট ক্যানেল',
        experienceYears: 14,
        specialties: [
            'এক সিটিংয়ে ব্যথামুক্ত আধুনিক রুট ক্যানেল (Single Visit RCT)',
            'আক্কেল দাঁত (Wisdom Tooth) জটিল অস্ত্রোপচার',
            'লেজার স্কেলিং, গাম ব্লিডিং সমাধান ও পলিশিং'
        ],
        visitingFee: 500,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:৩০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'মেডিক্যাল মোড়, ওরাল Care ডেন্টাল স্কয়ার (২য় তলা), দিনাজপুর সদর',
        isAvailable: true,
        description: '১৪ বছরের অভিজ্ঞ ডেন্টাল সার্জন। দাঁতের ক্যানেল ট্রিটমেন্ট, ইমপ্ল্যান্ট ও আক্কেল দাঁতের জটিল অপারেশনে পারদর্শী।',
        workSampleImages: [
            'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=600&q=80'
        ],
        status: 'approved'
    },
    {
        id: 'den_1002',
        name: 'স্মাইল কেয়ার ডেন্টাল ক্লিনিক & ওরাল লেজার জোন',
        degrees: 'বিশেষায়িত ডেন্টাল ইমপ্ল্যান্ট ও অর্থোডন্টিক্স সেন্টার',
        hospitalAffiliation: 'দিনাজপুর সেন্ট্রাল ডেন্টাল পয়েন্ট',
        phone: '01732-778899',
        alternatePhone: '01920-112233',
        photo: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=600&q=80',
        serviceType: 'অর্থোডন্টিক্স & ব্রেসেস সাজানো',
        experienceYears: 12,
        specialties: [
            'দাঁত সোজা করার জন্য ইম্পোর্টেড মেটাল & সিরামিক ব্রেসেস',
            'স্থায়ী দাঁত বাঁধানো (পোর্সেলিন & জিরকোনিয়া ক্যাপ-ব্রীজ)',
            'বাচ্চাদের দাঁতের যত্ন ও স্পেস মেনটেইনার'
        ],
        visitingFee: 600,
        chamberTime: 'সকাল ১০:০০ - দুপুর ১:৩০ ও বিকাল ৪:৩০ - রাত ৯:০০',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'জেল রোড, স্মাইল টাওয়ার (৩য় তলা), দিনাজপুর সদর',
        isAvailable: true,
        description: 'উন্নত প্রযুক্তির রুট ক্যানেল মডিউল, অর্থোডন্টিকস ব্রেসেস ও ফিক্সড ক্যাটালগ দাঁত বাঁধানোর বিশেষায়িত ডেন্টাল হাসপাতাল।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'den_1003',
        name: 'ডাঃ নুসরাত জাহান (ডেন্টিস্ট)',
        degrees: 'BDS (Dhaka), FCPS (Orthodontics Part-II)',
        hospitalAffiliation: 'ডেন্টাল কনসালটেন্ট, দিনাজপুর ইডেন ডেন্টাল কেয়ার',
        phone: '01823-889900',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1594824813571-24a69c100d37?auto=format&fit=crop&w=600&q=80',
        serviceType: 'দাঁত বাঁধানো & ক্রাউন ব্রীজ',
        experienceYears: 10,
        specialties: [
            'লেজার কসমোটোলজি ও দাঁতের ফাক বন্ধ করা',
            'মেছতা ও দাঁতের হলুদ দাগ দূরীকরণ কেমিক্যাল ওয়াশ',
            'ফ্লেক্সিবল ডেনচার (নমনীয় দাঁতের সেট)'
        ],
        visitingFee: 500,
        chamberTime: 'বিকাল ৪:৩০ - রাত ৮:৩০ (বৃহস্পতিবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'পাহাড়পুর, মহিলা কলেজ রোড, দিনাজপুর সদর',
        isAvailable: true,
        description: 'মহিলা ও শিশুদের দাঁতের সুক্ষ্ম লাইট কিউর ফিলিং ও কসমোটোলজি ডেন্টাল বিশেষজ্ঞ।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'den_1004',
        name: 'বীরগঞ্জ ডেন্টাল স্পেশালিস্ট পয়েন্ট',
        degrees: 'দন্ত রোগ ও ওরাল সার্জারি সেন্টার',
        hospitalAffiliation: 'বীরগঞ্জ রয়্যাল ডেন্টাল হসপিটাল',
        phone: '01744-001122',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=600&q=80',
        serviceType: 'লেজার স্কেলিং & ওরাল কেয়ার',
        experienceYears: 9,
        specialties: [
            'দাঁত থেকে পাথর ও কালো দাগ পরিষ্কার (Scaling)',
            'ক্ষয়প্রাপ্ত দাঁতের লেজার কসমোটোলজি ফিলিং',
            'অস্থায়ী ও স্থায়ী দাঁত তুলে ফেলা ও ড্র্রেসিং'
        ],
        visitingFee: 400,
        chamberTime: 'বিকাল ৩:৩০ - রাত ৮:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'বীরগঞ্জ',
        address: 'বীরগঞ্জ জিরো পয়েন্ট, নতুন ডেন্টাল মার্কেট, দিনাজপুর',
        isAvailable: true,
        description: 'বীরগঞ্জ উপজেলায় কম খরচে সম্পূর্ণ জীবানুমুক্ত অটো ক্লেভ যন্ত্রাংশ দ্বারা দাঁতের চিকিৎসা সেবা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'den_1005',
        name: 'পার্বতীপুর ডেন্টাল কেয়ার & ওরাল সার্জারি',
        degrees: 'ডেন্টাল সার্জন ও টুথ কেয়ার সেন্টার',
        hospitalAffiliation: 'পার্বতীপুর জংশন ডেন্টাল ক্লিনিক',
        phone: '01924-334455',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ডেন্টাল সার্জারি & রুট ক্যানেল',
        experienceYears: 11,
        specialties: [
            'পাইনলেস রুট ক্যানেল ও ক্রাউন ক্যাপ',
            'দাঁতের মাড়ির পায়োরিয়া রোগের চিকিৎসা',
            'নতুন কায়দায় খুলতে পারা দাঁতের বাঁধন'
        ],
        visitingFee: 500,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:৩০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'পার্বতীপুর',
        address: 'পার্বতীপুর বাসস্ট্যান্ড রোড, দিনাজপুর',
        isAvailable: true,
        description: 'পার্বতীপুরে অভিজ্ঞ ডেন্টাল সার্জন দ্বারা দাঁতের সকল প্রকার ব্যথমুক্ত চিকিৎসা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'den_1006',
        name: 'ফুলবাড়ী সানরাইজ ডেন্টাল চেম্বার',
        degrees: 'BDS (CU), PGT (Dental Surgery)',
        hospitalAffiliation: 'কনসালটেন্ট ডেন্টিস্ট, ফুলবাড়ী ক্রিসেন্ট ল্যাব',
        phone: '01755-445566',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ডেন্টাল সার্জারি & রুট ক্যানেল',
        experienceYears: 8,
        specialties: [
            'দাঁতের পোকা লাগা ও গর্তের লাইট ফিলিং',
            'শিশুদের দুধ দাঁত তোলার পর কেয়ার',
            'মুখের দুর্গন্ধ ও মাড়ি ফোলা প্রতিরোধ'
        ],
        visitingFee: 400,
        chamberTime: 'সকাল ১০:০০ - দুপুর ২:০০ ও বিকাল ৫:০০ - রাত ৮:০০',
        district: 'দিনাজপুর',
        upazila: 'ফুলবাড়ী',
        address: 'ফুলবাড়ী নিমতলা মোড়, ডেন্টাল গলি, দিনাজপুর',
        isAvailable: true,
        description: 'ফুলবাড়ীতে আধুনিক যন্ত্রপাতিতে দাঁত তোলা, স্কেলিং ও রুট ক্যানেল চিকিৎসা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'den_1007',
        name: 'নবাবগঞ্জ ওরাল হেলথ ডেন্টাল পয়েন্ট',
        degrees: 'ডেন্টাল সার্জন চেম্বার',
        hospitalAffiliation: 'নবাবগঞ্জ হেলথ সেন্টার',
        phone: '01836-556677',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=600&q=80',
        serviceType: 'লেজার স্কেলিং & ওরাল কেয়ার',
        experienceYears: 7,
        specialties: [
            'দাঁত পরিষ্কারকরণ ও স্কেলিং',
            'দাঁত নড়া স্থায়ীভাবে জালি দিয়ে আটকানো',
            'সহজে দাঁত বাঁধানো ডেনচার'
        ],
        visitingFee: 400,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'নবাবগঞ্জ',
        address: 'নবাবগঞ্জ সদর বাজার, দিনাজপুর',
        isAvailable: true,
        description: 'নবাবগঞ্জে কম খরচে দাঁতের যত্ন ও ডেন্টাল এক্স-রে সুবিধা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'den_1008',
        name: 'বোচাগঞ্জ সেতাবগঞ্জ ওরাল & ডেন্টাল সার্জারি',
        degrees: 'BDS, MS (Pediatric Dentistry)',
        hospitalAffiliation: 'সিনিয়র ডেন্টাল সার্জন, সেতাবগঞ্জ ডক্টরস কেয়ার',
        phone: '01946-667788',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1594824813571-24a69c100d37?auto=format&fit=crop&w=600&q=80',
        serviceType: 'অর্থোডন্টিক্স & ব্রেসেস সাজানো',
        experienceYears: 10,
        specialties: [
            'অসামঞ্জস্য ও আঁকাবাঁকা দাঁত সোজা করা',
            'স্থায়ী দাঁত প্রতিস্থাপন ও ফিলিং',
            'আক্কেল দাঁতের যন্ত্রণা লাঘব'
        ],
        visitingFee: 500,
        chamberTime: 'বিকাল ৩:৩০ - রাত ৮:০০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'বোচাগঞ্জ',
        address: 'সেতাবগঞ্জ পৌর মার্কেট, বোচাগঞ্জ, দিনাজপুর',
        isAvailable: true,
        description: 'সেতাবগঞ্জে আঁকাবাঁকা দাঁতের ব্রেসেস ও বাচ্চাদের দাঁতের বিশেষ ডেন্টাল সেবা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'den_1009',
        name: 'চিরিরবন্দর ডেন্টাল কেয়ার ফার্স্ট এইড',
        degrees: 'প্রাথমিক ডেন্টাল সেবা ও এক্স-রে',
        hospitalAffiliation: 'চিরিরবন্দর ডিজিটাল ল্যাব',
        phone: '01766-778899',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=600&q=80',
        serviceType: 'লেজার স্কেলিং & ওরাল কেয়ার',
        experienceYears: 6,
        specialties: [
            'জরুরি দাঁতের ব্যথার ফার্স্ট এইড',
            'ডিজিটাল ইনট্রা ওরাল ডেন্টাল এক্স-রে',
            'দাঁত পরিষ্কার ও হালকা ফিলিং'
        ],
        visitingFee: 300,
        chamberTime: 'সকাল ৯:০০ - রাত ৯:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'চিরিরবন্দর',
        address: 'চিরিরবন্দর রাণীরবন্দর মোড়, দিনাজপুর',
        isAvailable: true,
        description: 'চিরিরবন্দরে কম খরচে তাৎক্ষণিক দাঁতের ব্যথা উপশম ও পরামর্শ কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'den_1010',
        name: 'ঘোড়াঘাট সিটি ডেন্টাল ক্লিনিক',
        degrees: 'BDS, PGT',
        hospitalAffiliation: 'ঘোড়াঘাট হেলথ ডায়াগনস্টিক',
        phone: '01856-889900',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=600&q=80',
        serviceType: 'দাঁত বাঁধানো & ক্রাউন ব্রীজ',
        experienceYears: 9,
        specialties: [
            'দাঁতের ক্রাউন কভার ও স্থায়ী ব্রীজ',
            'রুট ক্যানেল ক্যাপ লাগানো',
            'মাড়ির ফোলা ও রক্ত পড়া নিরাময়'
        ],
        visitingFee: 400,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:০০ (শনিবার ও মঙ্গলবার)',
        district: 'দিনাজপুর',
        upazila: 'ঘোড়াঘাট',
        address: 'ঘোড়াঘাট জিরো পয়েন্ট, দিনাজপুর',
        isAvailable: true,
        description: 'ঘোড়াঘাটে অভিজ্ঞ দন্ত চিকিৎসক দ্বারা দাঁতের স্থায়ী সাজসজ্জা ও ট্রিটমেন্ট।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'den_1011',
        name: 'কাহারোল কান্তনগর ডেন্টাল চেম্বার',
        degrees: 'ডেন্টাল টেকনিশিয়ান ও দন্ত সেবা',
        hospitalAffiliation: 'কাহারোল সেবা ডিজিটাল ডেন্টাল ল্যাব',
        phone: '01957-990011',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=600&q=80',
        serviceType: 'লেজার স্কেলিং & ওরাল কেয়ার',
        experienceYears: 6,
        specialties: [
            'দাঁত পরিষ্কার ও ড্রেসিং',
            'দাঁতের অস্থায়ী ও স্থায়ী ফিলিং',
            'সহজে সেট করার দাঁতের বাঁধন'
        ],
        visitingFee: 300,
        chamberTime: 'সকাল ১০:০০ - রাত ৮:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'কাহারোল',
        address: 'কাহারোল বাজার রোড, দিনাজপুর',
        isAvailable: true,
        description: 'কাহারোলে বয়স্ক ও সাধারণ রোগীদের সাশ্রয়ী দন্ত চিকিৎসা কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    }
];

export default function DentistryPublicPage() {
    const [doctorList, setDoctorList] = useState(FALLBACK_DENTISTRY_DATA);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedUpazila, setSelectedUpazila] = useState('সকল উপজেলা');
    const [selectedCategory, setSelectedCategory] = useState('সকল ডেন্টিস্ট্রি সেবা');
    
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    const fetchDentistryServices = async () => {
        try {
            setLoading(true);
            const res = await fetch(`${apiBaseUrl}/api/dentistry?status=approved`);
            if (res.ok) {
                const data = await res.json();
                if (data.success && Array.isArray(data.data) && data.data.length > 0) {
                    setDoctorList(data.data);
                    setLoading(false);
                    return;
                }
            }
            setDoctorList(FALLBACK_DENTISTRY_DATA);
        } catch (err) {
            setDoctorList(FALLBACK_DENTISTRY_DATA);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDentistryServices();
    }, []);

    const handleFormSubmit = async (formData) => {
        try {
            setIsSubmitting(true);
            const res = await fetch(`${apiBaseUrl}/api/dentistry`, {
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
        const matchesCategory = selectedCategory === 'সকল ডেন্টিস্ট্রি সেবা' || doc.serviceType === selectedCategory;

        return matchesSearch && matchesUpazila && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-gray-50/50 pb-16">
            
            {/* Toast Banner */}
            {toastMessage && (
                <div className="fixed top-5 right-5 z-50 bg-cyan-950 text-white px-5 py-3 rounded-2xl shadow-2xl text-xs font-bold flex items-center space-x-2 border border-cyan-700">
                    <FiCheckCircle className="w-4 h-4 text-emerald-400" />
                    <span>{toastMessage}</span>
                </div>
            )}

            {/* Top Navigation Bar */}
            <div className="bg-white border-b border-gray-200/80 sticky top-0 z-30 backdrop-blur-md bg-white/90">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
                    <Link 
                        href="/mistri-seba" 
                        className="inline-flex items-center space-x-2 text-gray-600 hover:text-cyan-800 transition-colors text-xs font-bold bg-gray-100/80 hover:bg-gray-200/80 px-3.5 py-2 rounded-xl"
                    >
                        <FiArrowLeft className="w-4 h-4" />
                        <span>সেবা ডিরেক্টরিতে ফিরে যান</span>
                    </Link>

                    <button
                        onClick={() => setIsFormOpen(true)}
                        className="inline-flex items-center space-x-2 bg-cyan-800 hover:bg-cyan-900 text-white text-xs font-extrabold px-4 py-2 rounded-xl shadow-md hover:shadow-lg transition-all"
                    >
                        <FiPlusCircle className="w-4 h-4" />
                        <span>দন্ত চিকিৎসক বা ডেন্টাল চেম্বার যুক্ত করুন</span>
                    </button>
                </div>
            </div>

            {/* Hero Header */}
            <div className="bg-gradient-to-r from-cyan-950 via-teal-950 to-blue-900 text-white py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-cyan-500/20 via-transparent to-transparent pointer-events-none" />
                
                <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
                    <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-white/90 text-xs font-bold">
                        <FiSmile className="w-4 h-4 text-cyan-300" />
                        <span>দিনাজপুর জেলা প্রফেশনাল দন্ত চিকিৎসা (Dentistry) & ওরাল সার্জারি ডিরেক্টরি</span>
                    </div>

                    <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                        দন্ত চিকিৎসক (Dentist) & ডেন্টাল ক্লিনিক ডিরেক্টরি
                    </h1>
                    
                    <p className="text-xs sm:text-sm text-cyan-100/90 font-medium max-w-2xl mx-auto leading-relaxed">
                        রুট ক্যানেল, দাঁত বাঁধানো, স্কেলিং, আক্কেল দাঁতের অপারেশন ও ব্রেসেস সাজানোর অভিজ্ঞ দন্ত চিকিৎসকদের চেম্বার সময়সূচী ও সিরিয়াল নম্বর।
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
                
                {/* Category Pill Quick Filters */}
                <div className="mb-6 overflow-x-auto pb-2 scrollbar-none">
                    <div className="flex space-x-2">
                        {DENTISTRY_CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all ${
                                    selectedCategory === cat
                                        ? 'bg-cyan-950 text-white shadow-md'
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
                        <span>উপলব্ধ দন্ত চিকিৎসক ও ডেন্টাল ক্লিনিক</span>
                        <span className="bg-cyan-100 text-cyan-900 px-2.5 py-0.5 rounded-full text-xs font-black">
                            {filteredList.length} জন
                        </span>
                    </h2>
                </div>

                {/* Grid of Dentistry Providers */}
                {loading ? (
                    <div className="text-center py-16">
                        <div className="animate-spin w-8 h-8 border-4 border-cyan-800 border-t-transparent rounded-full mx-auto mb-3" />
                        <p className="text-xs font-bold text-gray-500">দন্ত চিকিৎসকদের তথ্য লোড হচ্ছে...</p>
                    </div>
                ) : filteredList.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center border border-gray-200/80 shadow-xs">
                        <FiSmile className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <h3 className="text-sm font-black text-gray-700 mb-1">কোনো দন্ত চিকিৎসক তথ্য পাওয়া যায়নি</h3>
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
                                            src={doc.photo || 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=600&q=80'} 
                                            alt={doc.name}
                                            className="w-16 h-16 rounded-2xl object-cover border-2 border-cyan-100 shadow-sm flex-shrink-0 group-hover:scale-105 transition-transform"
                                        />
                                        <div className="space-y-1 min-w-0 flex-1">
                                            <div className="flex items-center space-x-2">
                                                <span className="px-2 py-0.5 rounded-md bg-cyan-50 text-cyan-800 text-[10px] font-black border border-cyan-100">
                                                    {doc.experienceYears} বছর অভিজ্ঞতা
                                                </span>
                                            </div>
                                            <h3 className="text-sm font-black text-gray-900 truncate group-hover:text-cyan-700 transition-colors">
                                                {doc.name}
                                            </h3>
                                            {doc.degrees && (
                                                <p className="text-[11px] font-bold text-gray-500 truncate">
                                                    {doc.degrees}
                                                </p>
                                            )}
                                            <p className="text-[11px] font-extrabold text-cyan-700 truncate">
                                                {doc.serviceType}
                                            </p>
                                            <p className="text-xs text-gray-500 font-bold flex items-center space-x-1">
                                                <FiMapPin className="text-cyan-600 w-3 h-3 flex-shrink-0" />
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
                                                <span className="px-2 py-1 rounded-xl bg-cyan-50 text-cyan-800 text-[10px] font-black">
                                                    +{doc.specialties.length - 3} আরও
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Wage / Rate */}
                                    <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs">
                                        <span className="text-gray-500 font-bold flex items-center space-x-1">
                                            <FiDollarSign className="text-cyan-600 w-3.5 h-3.5" />
                                            <span>ভিজিটিং ফি:</span>
                                        </span>
                                        <span className="font-extrabold text-cyan-950 bg-cyan-50 px-2.5 py-1 rounded-xl">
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
                                        className="w-full py-2.5 px-3 rounded-xl bg-cyan-800 hover:bg-cyan-900 text-white text-xs font-extrabold flex items-center justify-center space-x-1.5 shadow-sm transition-colors"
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
            <DentistryFormModal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleFormSubmit}
                isSubmitting={isSubmitting}
            />

            <DentistryDetailModal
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
