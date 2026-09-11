'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    FiSearch, FiMapPin, FiPhone, FiCheckCircle, 
    FiPlusCircle, FiArrowLeft, FiDollarSign, FiShield, FiClock
} from 'react-icons/fi';
import EntFormModal from '../../../src/features/ent/components/EntFormModal';
import EntDetailModal from '../../../src/features/ent/components/EntDetailModal';

const UPAZILAS = [
    'সকল উপজেলা', 'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const ENT_CATEGORIES = [
    'সকল নাক কান ও গলা সেবা',
    'নাক, কান & গলা রোগ বিশেষজ্ঞ ও হেড-নেক সার্জন',
    'শ্রবণ যন্ত্র (Hearing Aid) & অডিওমেট্রি সেন্টার',
    'মহিলা ও শিশুদের ইএনটি কেয়ার',
    'সাইনাস & টনসিল বিশেষায়িত চেম্বার'
];

const FALLBACK_ENT_DATA = [
    {
        id: 'ent_1001',
        name: 'ডাঃ প্রফেসর মোঃ মোসাদ্দেক হোসেন',
        degrees: 'MBBS, DLO (DU), FCPS (ENT), MS (Otolaryngology)',
        hospitalAffiliation: 'প্রাক্তন প্রধান (ইএনটি বিভাগ), দিনাজপুর এম আব্দুর রহিম মেডিকেল কলেজ',
        phone: '01714-112233',
        alternatePhone: '01818-445566',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'নাক, কান & গলা রোগ বিশেষজ্ঞ ও হেড-নেক সার্জন',
        experienceYears: 18,
        specialties: [
            'মাইক্রো কান অপারেশন (কানের পর্দা পুনর্গঠন & টিম্পানোপ্লাস্টি)',
            'সাইনাসাইটিস & নাকের হাড় বাঁকা (DNS) লেজার সার্জারি',
            'টনসিল ও এডিনয়েড ব্যথমুক্ত প্লাজমা কোবলেশন অপারেশন'
        ],
        visitingFee: 800,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:৩০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'মেডিক্যাল মোড়, ইএনটি হেড-নেক কেয়ার সেন্টার (২য় তলা), দিনাজপুর সদর',
        isAvailable: true,
        description: '১৮ বছরের অভিজ্ঞ প্রখ্যাত নাক, কান, গলা ও হেড-নেক সার্জন ডাক্তার।',
        workSampleImages: [
            'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80'
        ],
        status: 'approved'
    },
    {
        id: 'ent_1002',
        name: 'দিনাজপুর ইএনটি & অডিওলজি হেয়ারিং সেন্টার',
        degrees: 'বিশেষায়িত শ্রবণ পরীক্ষা, স্পিচ থেরাপি ও ইএনটি ডায়াগনস্টিক',
        hospitalAffiliation: 'দিনাজপুর সেন্ট্রাল ইএনটি অ্যান্ড অডিওলজি হাসপাতাল',
        phone: '01735-667788',
        alternatePhone: '01914-990011',
        photo: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
        serviceType: 'শ্রবণ যন্ত্র (Hearing Aid) & অডিওমেট্রি সেন্টার',
        experienceYears: 15,
        specialties: [
            'ডিজিটাল পিটিএ (PTA) শ্রবণশক্তি ও কম শোনার অডিওমেট্রি টেস্ট',
            'কাটিং এজ ডিজিটাল হিয়ারিং এইড (কানে শোনার ডিজিটাল মেশিন)',
            'কথা বলায় জড়তা ও বাক-প্রতিবন্ধীদের স্পিচ থেরাপি'
        ],
        visitingFee: 600,
        chamberTime: 'সকাল ৯:০০ - দুপুর ১:৩০ ও বিকাল ৪:৩০ - রাত ৯:০০',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'জেল রোড, অডিওলজি টাওয়ার (৩য় তলা), দিনাজপুর সদর',
        isAvailable: true,
        description: 'কানে কম শোনা, কানের ভেতরের ভোঁ ভোঁ শব্দ (Tinnitus) ও হিয়ারিং এইড ফিটিং সেন্টার।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'ent_1003',
        name: 'ডাঃ শামিমা পারভীন (ইএনটি স্পেশালিস্ট)',
        degrees: 'MBBS, DLO (BSMMU), MS (ENT)',
        hospitalAffiliation: 'কনসালটেন্ট (ইএনটি), দিনাজপুর জেনারেল হাসপাতাল',
        phone: '01826-889900',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1594824813571-24a69c100d37?auto=format&fit=crop&w=600&q=80',
        serviceType: 'মহিলা ও শিশুদের ইএনটি কেয়ার',
        experienceYears: 11,
        specialties: [
            'শিশুদের কান পাকা, কানের ব্যথায় পুঁজ পড়া ও পানি জমিন নিরাময়',
            'গলার স্বরভঙ্গ (Voice Hoarseness) ও থাইরয়েড গ্ল্যান্ড টিউমার',
            'নাক দিয়ে রক্ত পড়া (Epistaxis) ও এলার্জিক রাইনাইটিস'
        ],
        visitingFee: 600,
        chamberTime: 'বিকাল ৪:৩০ - রাত ৮:০০ (বৃহস্পতিবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'পাহাড়পুর, চিলড্রেন & উইমেন ইএনটি চেম্বার, দিনাজপুর সদর',
        isAvailable: true,
        description: 'মহিলা ও শিশুদের নাক, কান ও গলার যেকোনো জটিলতার অভিজ্ঞ চিকিৎসক।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'ent_1004',
        name: 'বীরগঞ্জ ইএনটি কেয়ার & সাইনাস পয়েন্ট',
        degrees: 'নাক, কান ও গলা রোগ চেম্বার',
        hospitalAffiliation: 'বীরগঞ্জ রয়্যাল ইএনটি অ্যান্ড সার্জিক্যাল ডায়াগনস্টিক',
        phone: '01747-334455',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'নাক, কান & গলা রোগ বিশেষজ্ঞ ও হেড-নেক সার্জন',
        experienceYears: 10,
        specialties: [
            'টনসিল, গলার ইনফেকশন ও মাথা ঘোরার (Vertigo) চিকিৎসা',
            'নাক বন্ধ থাকা ও নাকের মাংস বৃদ্ধির ওষুধ ও এন্ডোস্কোপি',
            'কানের মইল ওয়াশ ও জীবানুমুক্ত মাইক্রো ক্লিনিং'
        ],
        visitingFee: 500,
        chamberTime: 'বিকাল ৩:৩০ - রাত ৮:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'বীরগঞ্জ',
        address: 'বীরগঞ্জ জিরো পয়েন্ট, নতুন ডক্টরস ল্যাব, দিনাজপুর',
        isAvailable: true,
        description: 'বীরগঞ্জে নাক, কান ও গলার সকল রোগের নিয়মিত চিকিৎসা সেবা কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'ent_1005',
        name: 'পার্বতীপুর ইএনটি & হেড-নেক সার্জারি',
        degrees: 'MBBS, DLO (Dhaka)',
        hospitalAffiliation: 'সিনিয়র মেডিকেল অফিসার (ইএনটি), পার্বতীপুর জংশন হাসপাতাল',
        phone: '01927-667788',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
        serviceType: 'নাক, কান & গলা রোগ বিশেষজ্ঞ ও হেড-নেক সার্জন',
        experienceYears: 13,
        specialties: [
            'টনসিল ও সাইনাসাইটিস আধুনিক চিকিৎসা',
            'গলায় খাবার আটকানোর অনুভূতি (Globus) সমাধান',
            'কানে পর্দা ফাটার চিকিৎসায় ড্রপ ও ওষুধ'
        ],
        visitingFee: 500,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:৩০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'পার্বতীপুর',
        address: 'পার্বতীপুর বাসস্ট্যান্ড মোড়, ইএনটি স্পেশালিস্ট কেয়ার, দিনাজপুর',
        isAvailable: true,
        description: 'পার্বতীপুরে অভিজ্ঞ ইএনটি সার্জন দ্বারা কানে কম দেখা ও গলা ব্যথার আধুনিক চিকিৎসা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'ent_1006',
        name: 'ফুলবাড়ী সানরাইজ ইএনটি চেম্বার',
        degrees: 'MBBS, FCPS (ENT Part-II)',
        hospitalAffiliation: 'কনসালটেন্ট (ইএনটি), ফুলবাড়ী জেনারেল ডায়াগনস্টিক',
        phone: '01758-778899',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'নাক, কান & গলা রোগ বিশেষজ্ঞ ও হেড-নেক সার্জন',
        experienceYears: 9,
        specialties: [
            'নাক ডাকা (Snoring) ও ঘুমে শ্বাসকষ্ট সমস্যা',
            'কানের চুলকানি ও ফাঙ্গাল ছত্রাক ইনফেকশন',
            'জিহ্বায় ঘা ও মুখের ভেতরের ক্যানসার স্ক্রিনিং'
        ],
        visitingFee: 500,
        chamberTime: 'বিকাল ৩:৩০ - রাত ৮:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'ফুলবাড়ী',
        address: 'ফুলবাড়ী নিমতলা মোড়, ইএনটি স্পেশাল ক্লিনিক, দিনাজপুর',
        isAvailable: true,
        description: 'ফুলবাড়ীতে নাক, কান ও গলা ব্যথার জন্য নির্ভরযোগ্য চিকিৎসা কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'ent_1007',
        name: 'নবাবগঞ্জ ইএনটি & নোজ কেয়ার',
        degrees: 'নাক, কান ও গলা রোগ প্রাথমিক চেম্বার',
        hospitalAffiliation: 'নবাবগঞ্জ হেলথ সেন্টার',
        phone: '01839-889900',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
        serviceType: 'নাক, কান & গলা রোগ বিশেষজ্ঞ ও হেড-নেক সার্জন',
        experienceYears: 8,
        specialties: [
            'নাক দিয়ে পানি পড়া ও হাঁচি এলার্জি নিরাময়',
            'কানে ফরেন বডি (বস্তু/পোকা) বের করা',
            'টনসিলের ব্যথা কমানো'
        ],
        visitingFee: 400,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'নবাবগঞ্জ',
        address: 'নবাবগঞ্জ বাজার রোড, দিনাজপুর',
        isAvailable: true,
        description: 'নবাবগঞ্জে কম খরচে নাক, কান ও গলার ফার্স্ট এইড ও চিকিৎসা কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'ent_1008',
        name: 'বোচাগঞ্জ সেতাবগঞ্জ ইএনটি ক্লিনিক',
        degrees: 'MBBS, DLO',
        hospitalAffiliation: 'সিনিয়র ইএনটি স্পেশালিস্ট, সেতাবগঞ্জ ডায়াগনস্টিক',
        phone: '01949-990011',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1594824813571-24a69c100d37?auto=format&fit=crop&w=600&q=80',
        serviceType: 'নাক, কান & গলা রোগ বিশেষজ্ঞ ও হেড-নেক সার্জন',
        experienceYears: 11,
        specialties: [
            'কানে শোঁ শোঁ শব্দ হওয়া চিকিৎসা',
            'নাক বন্ধ হয়ে যাওয়া ওষুধ ও ড্রপ',
            'গলার ভেতর শক্ত কিছু আটকে থাকা আমেজ'
        ],
        visitingFee: 500,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:০০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'বোচাগঞ্জ',
        address: 'সেতাবগঞ্জ পৌর মার্কেট, বোচাগঞ্জ, দিনাজপুর',
        isAvailable: true,
        description: 'সেতাবগঞ্জে ইএনটি বিশেষজ্ঞ ডাক্তার দ্বারা নাক, কান ও গলার সম্পূর্ণ যত্ন।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'ent_1009',
        name: 'চিরিরবন্দর ইএনটি ফার্স্ট এইড পয়েন্ট',
        degrees: 'নাক কান গলা প্রাথমিক সেবা',
        hospitalAffiliation: 'চিরিরবন্দর মেডিকেল কেয়ার',
        phone: '01769-001122',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'নাক, কান & গলা রোগ বিশেষজ্ঞ ও হেড-নেক সার্জন',
        experienceYears: 7,
        specialties: [
            'কানের ময়লা সফটেনিং ও ওয়াশ',
            'হঠাৎ কানের তীব্র ব্যথা নিরাময়',
            'গলা ও গ্ল্যান্ডের ফোলা পরামর্শ'
        ],
        visitingFee: 300,
        chamberTime: 'সকাল ৯:০০ - রাত ৯:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'চিরিরবন্দর',
        address: 'চিরিরবন্দর রাণীরবন্দর বাজার, দিনাজপুর',
        isAvailable: true,
        description: 'চিরিরবন্দরে কম খরচে নাক ও কানের সমস্যায় সাধারণ রোগীদের পরামর্শ কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'ent_1010',
        name: 'ঘোড়াঘাট ইএনটি অ্যান্ড সাইনাস সেন্টার',
        degrees: 'MBBS, PGT (ENT)',
        hospitalAffiliation: 'ঘোড়াঘাট ডায়াগনস্টিক অ্যান্ড ইএনটি কেয়ার',
        phone: '01859-112233',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
        serviceType: 'নাক, কান & গলা রোগ বিশেষজ্ঞ ও হেড-নেক সার্জন',
        experienceYears: 9,
        specialties: [
            'দীর্ঘদিনের সাইনাস ও মাথাব্যথা সমাধান',
            'টনসিল প্রদাহ প্রতিরোধ',
            'কানে কম শোনার প্রাথমিক কারণ নির্ণয়'
        ],
        visitingFee: 400,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:০০ (শনি ও মঙ্গলবার)',
        district: 'দিনাজপুর',
        upazila: 'ঘোড়াঘাট',
        address: 'ঘোড়াঘাট জিরো পয়েন্ট, দিনাজপুর',
        isAvailable: true,
        description: 'ঘোড়াঘাটে অভিজ্ঞ চিকিৎসক দ্বারা নাক, কান ও গলা রোগের চিকিৎসাসেবা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'ent_1011',
        name: 'কাহারোল কান্তনগর ইএনটি সেবা চেম্বার',
        degrees: 'ইএনটি স্বাস্থ্য পরামর্শ কেন্দ্র',
        hospitalAffiliation: 'কাহারোল সেবা ডিজিটাল ল্যাব',
        phone: '01950-223344',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'নাক, কান & গলা রোগ বিশেষজ্ঞ ও হেড-নেক সার্জন',
        experienceYears: 6,
        specialties: [
            'কানে পানি ঢুকে ব্যথা উপশম',
            'গলার খুসখুস কাশি ও টনসিল ড্রপ',
            'নাক পরিষ্কার ও স্টিম ইনহেলেশন টিপস'
        ],
        visitingFee: 300,
        chamberTime: 'সকাল ১০:০০ - রাত ৮:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'কাহারোল',
        address: 'কাহারোল বাজার রোড, দিনাজপুর',
        isAvailable: true,
        description: 'কাহারোলে সাধারণ রোগীদের সাশ্রয়ী ইএনটি সেবা কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    }
];

export default function EntPublicPage() {
    const [doctorList, setDoctorList] = useState(FALLBACK_ENT_DATA);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedUpazila, setSelectedUpazila] = useState('সকল উপজেলা');
    const [selectedCategory, setSelectedCategory] = useState('সকল নাক কান ও গলা সেবা');
    
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    const fetchEntServices = async () => {
        try {
            setLoading(true);
            const res = await fetch(`${apiBaseUrl}/api/ent?status=approved`);
            if (res.ok) {
                const data = await res.json();
                if (data.success && Array.isArray(data.data) && data.data.length > 0) {
                    setDoctorList(data.data);
                    setLoading(false);
                    return;
                }
            }
            setDoctorList(FALLBACK_ENT_DATA);
        } catch (err) {
            setDoctorList(FALLBACK_ENT_DATA);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEntServices();
    }, []);

    const handleFormSubmit = async (formData) => {
        try {
            setIsSubmitting(true);
            const res = await fetch(`${apiBaseUrl}/api/ent`, {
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
        const matchesCategory = selectedCategory === 'সকল নাক কান ও গলা সেবা' || doc.serviceType === selectedCategory;

        return matchesSearch && matchesUpazila && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-stone-50/50 pb-16">
            
            {/* Toast Banner */}
            {toastMessage && (
                <div className="fixed top-5 right-5 z-50 bg-amber-950 text-white px-5 py-3 rounded-2xl shadow-2xl text-xs font-bold flex items-center space-x-2 border border-amber-700">
                    <FiCheckCircle className="w-4 h-4 text-amber-400" />
                    <span>{toastMessage}</span>
                </div>
            )}

            {/* Top Navigation Bar */}
            <div className="bg-white border-b border-gray-200/80 sticky top-0 z-30 backdrop-blur-md bg-white/90">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
                    <Link 
                        href="/mistri-seba" 
                        className="inline-flex items-center space-x-2 text-gray-600 hover:text-amber-900 transition-colors text-xs font-bold bg-gray-100/80 hover:bg-gray-200/80 px-3.5 py-2 rounded-xl"
                    >
                        <FiArrowLeft className="w-4 h-4" />
                        <span>সেবা ডিরেক্টরিতে ফিরে যান</span>
                    </Link>

                    <button
                        onClick={() => setIsFormOpen(true)}
                        className="inline-flex items-center space-x-2 bg-amber-950 hover:bg-slate-900 text-white text-xs font-extrabold px-4 py-2 rounded-xl shadow-md hover:shadow-lg transition-all"
                    >
                        <FiPlusCircle className="w-4 h-4" />
                        <span>নাক, কান ও গলা বিশেষজ্ঞ যুক্ত করুন</span>
                    </button>
                </div>
            </div>

            {/* Hero Header */}
            <div className="bg-gradient-to-r from-amber-950 via-stone-900 to-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-500/20 via-transparent to-transparent pointer-events-none" />
                
                <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
                    <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-white/90 text-xs font-bold">
                        <FiShield className="w-4 h-4 text-amber-300" />
                        <span>দিনাজপুর জেলা প্রফেশনাল নাক, কান & গলা (ENT) & অডিওলজি ডিরেক্টরি</span>
                    </div>

                    <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                        নাক, কান ও গলা রোগ বিশেষজ্ঞ (ENT Specialist) ডিরেক্টরি
                    </h1>
                    
                    <p className="text-xs sm:text-sm text-amber-100/90 font-medium max-w-2xl mx-auto leading-relaxed">
                        টনসিল, সাইনাসাইটিস, কানের পর্দা পুনর্গঠন, কানে শোনার হিয়ারিং এইড টেস্ট ও নাক ডাকার অভিজ্ঞ ইএনটি ডাক্তারদের চেম্বার সময়সূচী ও সিরিয়াল নম্বর।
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
                                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white text-gray-900 text-xs font-semibold placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-400 shadow-md"
                            />
                        </div>

                        <div className="sm:col-span-5">
                            <select
                                value={selectedUpazila}
                                onChange={(e) => setSelectedUpazila(e.target.value)}
                                className="w-full px-3.5 py-2.5 rounded-xl bg-white text-gray-900 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-amber-400 shadow-md cursor-pointer"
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
                        {ENT_CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all ${
                                    selectedCategory === cat
                                        ? 'bg-amber-950 text-white shadow-md'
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
                        <span>উপলব্ধ নাক, কান ও গলা বিশেষজ্ঞ</span>
                        <span className="bg-amber-100 text-amber-950 px-2.5 py-0.5 rounded-full text-xs font-black">
                            {filteredList.length} জন
                        </span>
                    </h2>
                </div>

                {/* Grid of ENT Providers */}
                {loading ? (
                    <div className="text-center py-16">
                        <div className="animate-spin w-8 h-8 border-4 border-amber-900 border-t-transparent rounded-full mx-auto mb-3" />
                        <p className="text-xs font-bold text-gray-500">ইএনটি চিকিৎসকদের তথ্য লোড হচ্ছে...</p>
                    </div>
                ) : filteredList.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center border border-gray-200/80 shadow-xs">
                        <FiShield className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <h3 className="text-sm font-black text-gray-700 mb-1">কোনো নাক, কান ও গলা বিশেষজ্ঞ পাওয়া যায়নি</h3>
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
                                            className="w-16 h-16 rounded-2xl object-cover border-2 border-amber-100 shadow-sm flex-shrink-0 group-hover:scale-105 transition-transform"
                                        />
                                        <div className="space-y-1 min-w-0 flex-1">
                                            <div className="flex items-center space-x-2">
                                                <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-900 text-[10px] font-black border border-amber-100">
                                                    {doc.experienceYears} বছর অভিজ্ঞতা
                                                </span>
                                            </div>
                                            <h3 className="text-sm font-black text-gray-900 truncate group-hover:text-amber-800 transition-colors">
                                                {doc.name}
                                            </h3>
                                            {doc.degrees && (
                                                <p className="text-[11px] font-bold text-gray-500 truncate">
                                                    {doc.degrees}
                                                </p>
                                            )}
                                            <p className="text-[11px] font-extrabold text-amber-900 truncate">
                                                {doc.serviceType}
                                            </p>
                                            <p className="text-xs text-gray-500 font-bold flex items-center space-x-1">
                                                <FiMapPin className="text-amber-700 w-3 h-3 flex-shrink-0" />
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
                                                <span className="px-2 py-1 rounded-xl bg-amber-50 text-amber-900 text-[10px] font-black">
                                                    +{doc.specialties.length - 3} আরও
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Wage / Rate */}
                                    <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs">
                                        <span className="text-gray-500 font-bold flex items-center space-x-1">
                                            <FiDollarSign className="text-amber-700 w-3.5 h-3.5" />
                                            <span>ভিজিটিং ফি:</span>
                                        </span>
                                        <span className="font-extrabold text-amber-950 bg-amber-50 px-2.5 py-1 rounded-xl">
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
                                        className="w-full py-2.5 px-3 rounded-xl bg-amber-950 hover:bg-slate-900 text-white text-xs font-extrabold flex items-center justify-center space-x-1.5 shadow-sm transition-colors"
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
            <EntFormModal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleFormSubmit}
                isSubmitting={isSubmitting}
            />

            <EntDetailModal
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
