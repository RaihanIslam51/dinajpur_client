'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    FiSearch, FiMapPin, FiPhone, FiCheckCircle, 
    FiPlusCircle, FiArrowLeft, FiDollarSign, FiShield, FiClock, FiEye
} from 'react-icons/fi';
import OphthalmologyFormModal from '../../../src/features/ophthalmology/components/OphthalmologyFormModal';
import OphthalmologyDetailModal from '../../../src/features/ophthalmology/components/OphthalmologyDetailModal';

const UPAZILAS = [
    'সকল উপজেলা', 'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const OPHTHALMOLOGY_CATEGORIES = [
    'সকল চক্ষু সেবা',
    'চক্ষু রোগ বিশেষজ্ঞ & ফেকো সার্জন',
    'বিশেষায়িত চক্ষু হাসপাতাল & অপটিক্যাল কেন্দ্র',
    'শিশু চক্ষু রোগ & ছানি-টেরাবাক বিশেষজ্ঞ',
    'কম্পিউটারাইজড পাওয়ার চশমা & ভিশন কেয়ার'
];

const FALLBACK_OPHTHALMOLOGY_DATA = [
    {
        id: 'oph_1001',
        name: 'ডাঃ মোঃ হাবিবুর রহমান (ফেকো সার্জন)',
        degrees: 'MBBS, DO (DU), FCPS (Ophthalmology), MS (Eye)',
        hospitalAffiliation: 'প্রফেসর & বিভাগীয় প্রধান (চক্ষু বিভাগ), দিনাজপুর এম আব্দুর রহিম মেডিকেল কলেজ',
        phone: '01712-998877',
        alternatePhone: '01819-334455',
        photo: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
        serviceType: 'চক্ষু রোগ বিশেষজ্ঞ & ফেকো সার্জন',
        experienceYears: 19,
        specialties: [
            'মাইক্রো সার্জন ফেকো সার্জারি (ব্যথমুক্ত ও সেলাইবিহীন ছানি অপারেশন)',
            'গ্লকোমা (চোখের চাপ) ও রেটিনা ডায়াবেটিক রেটিনোপ্যাথি চিকিৎসা',
            'কম্পিউটারাইজড চশমা পাওয়ার ও দৃষ্টিশক্তি পরীক্ষা'
        ],
        visitingFee: 800,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:৩০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'মেডিক্যাল রোড, দিনাজপুর আই অ্যান্ড ফেকো সেন্টার (২য় তলা), দিনাজপুর সদর',
        isAvailable: true,
        description: '১৯ বছরের অভিজ্ঞ প্রখ্যাত চক্ষু বিশেষজ্ঞ ও ফেকো সার্জন ডাক্তার।',
        workSampleImages: [
            'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=600&q=80'
        ],
        status: 'approved'
    },
    {
        id: 'oph_1002',
        name: 'দিনাজপুর লায়ন্স চক্ষু হাসপাতাল & লেজার ফোটো ডায়াগনস্টিক',
        degrees: 'বিশেষায়িত চক্ষু হাসপাতাল, ফেকো অপারেশন ও অপটিক্যাল',
        hospitalAffiliation: 'দিনাজপুর লায়ন্স ট্রাস্ট আই হসপিটাল',
        phone: '01736-554433',
        alternatePhone: '01915-221100',
        photo: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=600&q=80',
        serviceType: 'বিশেষায়িত চক্ষু হাসপাতাল & অপটিক্যাল কেন্দ্র',
        experienceYears: 22,
        specialties: [
            'ছানি রোগী স্ক্রিনিং, বিনামূল্যে লেন্স সংযোজন সেবা শিবীর',
            'অটো রিফ্র্যাক্টোমিটার দ্বারা ডিজিটাল চশমার গ্লাস নির্বাচন',
            'জরুরি চোখের ইনজুরি ও কর্নিয়া আলসার চিকিৎসা'
        ],
        visitingFee: 500,
        chamberTime: 'সকাল ৮:৩০ - দুপুর ২:০০ ও বিকাল ৪:০০ - রাত ৮:০০',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'পাহাড়পুর লায়ন্স হাসপাতাল রোড, দিনাজপুর সদর',
        isAvailable: true,
        description: 'দিনাজপুরের সর্বাধুনিক লায়ন্স আই হসপিটাল ও লেজার ডায়াগনস্টিক সেন্টার।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'oph_1003',
        name: 'ডাঃ ফারজানা আক্তার (শিশু চক্ষু বিশেষজ্ঞ)',
        degrees: 'MBBS, DO (BSMMU), Fellow (Pediatric Ophthalmology & Strabismus)',
        hospitalAffiliation: 'কনসালটেন্ট (চক্ষু), দিনাজপুর জেনারেল হাসপাতাল',
        phone: '01828-445566',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1594824813571-24a69c100d37?auto=format&fit=crop&w=600&q=80',
        serviceType: 'শিশু চক্ষু রোগ & ছানি-টেরাবাক বিশেষজ্ঞ',
        experienceYears: 12,
        specialties: [
            'শিশুদের চালসে/টেরা চোখ (Squint) সংশোধন অপারেশন',
            'বাচ্চাদের চোখে পানি পড়া, অ্যালার্জি ও জন্মগত ছানি চিকিৎসা',
            'কম্পিউটার স্ক্রিন ভিশন সিন্ড্রোম ও নীল আলো প্রতিরোধী চশমা'
        ],
        visitingFee: 700,
        chamberTime: 'বিকাল ৪:৩০ - রাত ৮:০০ (বৃহস্পতিবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'জেল রোড, চাইল্ড আই স্পেশালিস্ট কেয়ার, দিনাজপুর সদর',
        isAvailable: true,
        description: 'শিশুদের চোখের যেকোনো সমস্যায় অভিজ্ঞ কনসালটেন্ট চক্ষু ডাক্তার।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'oph_1004',
        name: 'বীরগঞ্জ ভিশন চক্ষু কেয়ার & ফেকো সেন্টার',
        degrees: 'চক্ষু রোগ ও চশমা গ্যালারি',
        hospitalAffiliation: 'বীরগঞ্জ রয়েল অপটিকস অ্যান্ড আই ডায়াগনস্টিক',
        phone: '01748-112233',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
        serviceType: 'চক্ষু রোগ বিশেষজ্ঞ & ফেকো সার্জন',
        experienceYears: 11,
        specialties: [
            'চোখের ছানি পরীক্ষা ও আধুনিক লেন্স নির্বাচন',
            'চোখে মাংস বৃদ্ধি (Pterygium) গ্রাফটিং অপারেশন',
            'পাওয়ারের চশমা ও কন্টাক্ট লেন্স ট্রায়াল'
        ],
        visitingFee: 500,
        chamberTime: 'বিকাল ৩:৩০ - রাত ৮:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'বীরগঞ্জ',
        address: 'বীরগঞ্জ জিরো পয়েন্ট, অপটিকস বাজার, দিনাজপুর',
        isAvailable: true,
        description: 'বীরগঞ্জে অভিজ্ঞ চক্ষু সার্জন দ্বারা চোখের নিয়মিত চেকআপ ও ছানি অপারেশন সুবিধা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'oph_1005',
        name: 'পার্বতীপুর আই & ফেকো কেয়ার চেম্বার',
        degrees: 'MBBS, DO (Dhaka)',
        hospitalAffiliation: 'সিনিয়র মেডিকেল অফিসার (চক্ষু), পার্বতীপুর জংশন হাসপাতাল',
        phone: '01928-334455',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'চক্ষু রোগ বিশেষজ্ঞ & ফেকো সার্জন',
        experienceYears: 13,
        specialties: [
            'চোখে আবসা দেখা ও গ্লকোমা আই প্রেসার মেজারমেন্ট',
            'ডায়াবেটিক রোগীদের চোখের রেটিনা ফ্রি স্ক্রিনিং',
            'চোখ লাল হওয়া ও চুলকানির ড্রপ থেরাপি'
        ],
        visitingFee: 500,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:৩০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'পার্বতীপুর',
        address: 'পার্বতীপুর নতুন বাজার রোড, ভিশন পয়েন্ট, দিনাজপুর',
        isAvailable: true,
        description: 'পার্বতীপুরে অভিজ্ঞ ফেকো সার্জন দ্বারা চোখের দৃষ্টিশক্তি রক্ষা ও অপারেশনের পরামর্শ।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'oph_1006',
        name: 'ফুলবাড়ী সানরাইজ অপটিক্স & চক্ষু সেন্টার',
        degrees: 'MBBS, D-Ophthal',
        hospitalAffiliation: 'কনসালটেন্ট (চক্ষু), ফুলবাড়ী জেনারেল ক্লিনিক',
        phone: '01759-445566',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
        serviceType: 'চক্ষু রোগ বিশেষজ্ঞ & ফেকো সার্জন',
        experienceYears: 10,
        specialties: [
            'পাওয়ার গ্লাস নির্বাচন ও চশমার সঠিক পাওয়ার ফ্রেম',
            'চোখের পানি নালি বন্ধ (Dacryocystitis) পরীক্ষা',
            'বয়স্ক রোগীদের দৃষ্টিশক্তি পুনারুদ্ধার লেন্স'
        ],
        visitingFee: 500,
        chamberTime: 'বিকাল ৩:৩০ - রাত ৮:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'ফুলবাড়ী',
        address: 'ফুলবাড়ী নিমতলা মোড়, সানরাইজ আই কেয়ার, দিনাজপুর',
        isAvailable: true,
        description: 'ফুলবাড়ীতে নির্ভরযোগ্য চক্ষু চিকিৎসা ও চশমার নির্ভরযোগ্য শোরুম।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'oph_1007',
        name: 'নবাবগঞ্জ চক্ষু & ভিশন কেয়ার',
        degrees: 'চক্ষু রোগ প্রাথমিক সেবা চেম্বার',
        hospitalAffiliation: 'নবাবগঞ্জ হেলথ সেন্টার',
        phone: '01840-556677',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'চক্ষু রোগ বিশেষজ্ঞ & ফেকো সার্জন',
        experienceYears: 8,
        specialties: [
            'চোখের ধুলাবালিজনিত অ্যালার্জি ও ইনফেকশন সমাধান',
            'চশমার ফ্রেম নির্বাচন ও পাওয়ার গ্লাস',
            'জরুরি প্রাথমিক চক্ষু সেবা'
        ],
        visitingFee: 400,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'নবাবগঞ্জ',
        address: 'নবাবগঞ্জ থানা মোড়, দিনাজপুর',
        isAvailable: true,
        description: 'নবাবগঞ্জে কম খরচে সাধারণ রোগীদের চোখের প্রাথমিক পরীক্ষা ও সেবা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'oph_1008',
        name: 'বোচাগঞ্জ সেতাবগঞ্জ চক্ষু ক্লিনিক',
        degrees: 'MBBS, DO',
        hospitalAffiliation: 'সিনিয়র আই স্পেশালিস্ট, সেতাবগঞ্জ ডায়াগনস্টিক',
        phone: '01950-667788',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1594824813571-24a69c100d37?auto=format&fit=crop&w=600&q=80',
        serviceType: 'চক্ষু রোগ বিশেষজ্ঞ & ফেকো সার্জন',
        experienceYears: 12,
        specialties: [
            'চোখের ছানি রোগীর কম্পিউটারized পাওয়ার নির্ণয়',
            'চোখের এলার্জি ও শুষ্কতা (Dry Eye) ড্রাই আই কেয়ার',
            'চোখের নালী ওয়াশ'
        ],
        visitingFee: 500,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:০০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'বোচাগঞ্জ',
        address: 'সেতাবগঞ্জ স্টেশন রোড, বোচাগঞ্জ, দিনাজপুর',
        isAvailable: true,
        description: 'সেতাবগঞ্জে চক্ষু বিশেষজ্ঞ দ্বারা চোখের সকল আধুনিক চিকিৎসা ও ওষুধ পরামর্শ।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'oph_1009',
        name: 'চিরিরবন্দর চক্ষু ভিশন ফার্স্ট এইড',
        degrees: 'চক্ষু পরামর্শ কেন্দ্র',
        hospitalAffiliation: 'চিরিরবন্দর হেলথ সার্ভিসেস',
        phone: '01770-778899',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
        serviceType: 'চক্ষু রোগ বিশেষজ্ঞ & ফেকো সার্জন',
        experienceYears: 7,
        specialties: [
            'চোখের পাওয়ার চশমা নির্ধারণ',
            'হঠাৎ চোখে আঘাত বা ময়লা পড়লে ওয়াশ',
            'চোখের ছানির প্রাথমিক ধাপ শনাক্তকরণ'
        ],
        visitingFee: 300,
        chamberTime: 'সকাল ৯:০০ - রাত ৯:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'চিরিরবন্দর',
        address: 'চিরিরবন্দর রাণীরবন্দর বাজার, দিনাজপুর',
        isAvailable: true,
        description: 'চিরিরবন্দরে সাশ্রয়ী ফি-তে সাধারণ চোখের পরীক্ষা ও প্রাথমিক সেবা কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'oph_1010',
        name: 'ঘোড়াঘাট ভিশন আই কেয়ার',
        degrees: 'MBBS, PGT (Eye)',
        hospitalAffiliation: 'ঘোড়াঘাট আই ডায়াগনস্টিক 센터',
        phone: '01860-889900',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'চক্ষু রোগ বিশেষজ্ঞ & ফেকো সার্জন',
        experienceYears: 9,
        specialties: [
            'চোখের ছানি পরীক্ষা ও আধুনিক পরামর্শ',
            'কম্পিউটার চালকদের চোখ ব্যথা ও ব্লু-কার্ট ড্রপ',
            'চশমা ফিটিং'
        ],
        visitingFee: 400,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:০০ (শনি ও মঙ্গলবার)',
        district: 'দিনাজপুর',
        upazila: 'ঘোড়াঘাট',
        address: 'ঘোড়াঘাট জিরো পয়েন্ট, দিনাজপুর',
        isAvailable: true,
        description: 'ঘোড়াঘাটে অভিজ্ঞ চক্ষু চিকিৎসক দ্বারা দৃষ্টিশক্তি সুরক্ষা ও চোখের যত্ন।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'oph_1011',
        name: 'কাহারোল কান্তনগর চক্ষু সেবা সেন্টার',
        degrees: 'চক্ষু প্রাথমিক চিকিৎসা কেন্দ্র',
        hospitalAffiliation: 'কাহারোল সেবামূলক আই ল্যাব',
        phone: '01951-990011',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
        serviceType: 'চক্ষু রোগ বিশেষজ্ঞ & ফেকো সার্জন',
        experienceYears: 6,
        specialties: [
            'চোখে রোদ লাগলে লাল হওয়া উপশম',
            'বয়স্কদের চশমার পাওয়ার টেস্ট',
            'চোখের ড্রপ ব্যবহারের সঠিক নিয়মাবলী'
        ],
        visitingFee: 300,
        chamberTime: 'সকাল ১০:০০ - রাত ৮:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'কাহারোল',
        address: 'কাহারোল বাজার রোড, দিনাজপুর',
        isAvailable: true,
        description: 'কাহারোলে সাধারণ ও গ্রামীণ রোগীদের জন্য সাশ্রয়ী চোখের সেবা চেম্বার।',
        workSampleImages: [],
        status: 'approved'
    }
];

export default function OphthalmologyPublicPage() {
    const [doctorList, setDoctorList] = useState(FALLBACK_OPHTHALMOLOGY_DATA);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedUpazila, setSelectedUpazila] = useState('সকল উপজেলা');
    const [selectedCategory, setSelectedCategory] = useState('সকল চক্ষু সেবা');
    
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    const fetchOphthalmologyServices = async () => {
        try {
            setLoading(true);
            const res = await fetch(`${apiBaseUrl}/api/ophthalmology?status=approved`);
            if (res.ok) {
                const data = await res.json();
                if (data.success && Array.isArray(data.data) && data.data.length > 0) {
                    setDoctorList(data.data);
                    setLoading(false);
                    return;
                }
            }
            setDoctorList(FALLBACK_OPHTHALMOLOGY_DATA);
        } catch (err) {
            setDoctorList(FALLBACK_OPHTHALMOLOGY_DATA);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOphthalmologyServices();
    }, []);

    const handleFormSubmit = async (formData) => {
        try {
            setIsSubmitting(true);
            const res = await fetch(`${apiBaseUrl}/api/ophthalmology`, {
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
        const matchesCategory = selectedCategory === 'সকল চক্ষু সেবা' || doc.serviceType === selectedCategory;

        return matchesSearch && matchesUpazila && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-slate-50/50 pb-16">
            
            {/* Toast Banner */}
            {toastMessage && (
                <div className="fixed top-5 right-5 z-50 bg-blue-950 text-white px-5 py-3 rounded-2xl shadow-2xl text-xs font-bold flex items-center space-x-2 border border-sky-700">
                    <FiCheckCircle className="w-4 h-4 text-sky-400" />
                    <span>{toastMessage}</span>
                </div>
            )}

            {/* Top Navigation Bar */}
            <div className="bg-white border-b border-gray-200/80 sticky top-0 z-30 backdrop-blur-md bg-white/90">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
                    <Link 
                        href="/mistri-seba" 
                        className="inline-flex items-center space-x-2 text-gray-600 hover:text-sky-900 transition-colors text-xs font-bold bg-gray-100/80 hover:bg-gray-200/80 px-3.5 py-2 rounded-xl"
                    >
                        <FiArrowLeft className="w-4 h-4" />
                        <span>সেবা ডিরেক্টরিতে ফিরে যান</span>
                    </Link>

                    <button
                        onClick={() => setIsFormOpen(true)}
                        className="inline-flex items-center space-x-2 bg-blue-950 hover:bg-slate-900 text-white text-xs font-extrabold px-4 py-2 rounded-xl shadow-md hover:shadow-lg transition-all"
                    >
                        <FiPlusCircle className="w-4 h-4" />
                        <span>চক্ষু বিশেষজ্ঞ যুক্ত করুন</span>
                    </button>
                </div>
            </div>

            {/* Hero Header */}
            <div className="bg-gradient-to-r from-blue-950 via-sky-950 to-indigo-900 text-white py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-sky-500/20 via-transparent to-transparent pointer-events-none" />
                
                <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
                    <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-white/90 text-xs font-bold">
                        <FiEye className="w-4 h-4 text-sky-300" />
                        <span>দিনাজপুর জেলা প্রফেশনাল চক্ষু বিশেষজ্ঞ & ফেকো সার্জারি ডিরেক্টরি</span>
                    </div>

                    <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                        চক্ষু রোগ বিশেষজ্ঞ (Eye Specialist & Phaco Surgeon) ডিরেক্টরি
                    </h1>
                    
                    <p className="text-xs sm:text-sm text-sky-100/90 font-medium max-w-2xl mx-auto leading-relaxed">
                        সেলাইবিহীন ফেকো ছানি অপারেশন, গ্লকোমা, শিশুদের চালসে চোখ ও ডিজিটাল চশমা পাওয়ার পরীক্ষক চক্ষু বিশেষজ্ঞ চিকিৎসকদের চেম্বার সময়সূচী ও সরাসরি সিরিয়াল ফোন নম্বর।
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
                                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white text-gray-900 text-xs font-semibold placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-400 shadow-md"
                            />
                        </div>

                        <div className="sm:col-span-5">
                            <select
                                value={selectedUpazila}
                                onChange={(e) => setSelectedUpazila(e.target.value)}
                                className="w-full px-3.5 py-2.5 rounded-xl bg-white text-gray-900 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-sky-400 shadow-md cursor-pointer"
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
                        {OPHTHALMOLOGY_CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all ${
                                    selectedCategory === cat
                                        ? 'bg-blue-950 text-white shadow-md'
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
                        <span>উপলব্ধ চক্ষু রোগ বিশেষজ্ঞ</span>
                        <span className="bg-sky-100 text-sky-950 px-2.5 py-0.5 rounded-full text-xs font-black">
                            {filteredList.length} জন
                        </span>
                    </h2>
                </div>

                {/* Grid of Ophthalmology Providers */}
                {loading ? (
                    <div className="text-center py-16">
                        <div className="animate-spin w-8 h-8 border-4 border-sky-900 border-t-transparent rounded-full mx-auto mb-3" />
                        <p className="text-xs font-bold text-gray-500">চক্ষু চিকিৎসকদের তথ্য লোড হচ্ছে...</p>
                    </div>
                ) : filteredList.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center border border-gray-200/80 shadow-xs">
                        <FiEye className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <h3 className="text-sm font-black text-gray-700 mb-1">কোনো চক্ষু রোগ বিশেষজ্ঞ পাওয়া যায়নি</h3>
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
                                            src={doc.photo || 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80'} 
                                            alt={doc.name}
                                            className="w-16 h-16 rounded-2xl object-cover border-2 border-sky-100 shadow-sm flex-shrink-0 group-hover:scale-105 transition-transform"
                                        />
                                        <div className="space-y-1 min-w-0 flex-1">
                                            <div className="flex items-center space-x-2">
                                                <span className="px-2 py-0.5 rounded-md bg-sky-50 text-sky-900 text-[10px] font-black border border-sky-100">
                                                    {doc.experienceYears} বছর অভিজ্ঞতা
                                                </span>
                                            </div>
                                            <h3 className="text-sm font-black text-gray-900 truncate group-hover:text-sky-800 transition-colors">
                                                {doc.name}
                                            </h3>
                                            {doc.degrees && (
                                                <p className="text-[11px] font-bold text-gray-500 truncate">
                                                    {doc.degrees}
                                                </p>
                                            )}
                                            <p className="text-[11px] font-extrabold text-sky-900 truncate">
                                                {doc.serviceType}
                                            </p>
                                            <p className="text-xs text-gray-500 font-bold flex items-center space-x-1">
                                                <FiMapPin className="text-sky-700 w-3 h-3 flex-shrink-0" />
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
                                                <span className="px-2 py-1 rounded-xl bg-sky-50 text-sky-900 text-[10px] font-black">
                                                    +{doc.specialties.length - 3} আরও
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Wage / Rate */}
                                    <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs">
                                        <span className="text-gray-500 font-bold flex items-center space-x-1">
                                            <FiDollarSign className="text-sky-700 w-3.5 h-3.5" />
                                            <span>ভিজিটিং ফি:</span>
                                        </span>
                                        <span className="font-extrabold text-sky-950 bg-sky-50 px-2.5 py-1 rounded-xl">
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
                                        className="w-full py-2.5 px-3 rounded-xl bg-blue-950 hover:bg-slate-900 text-white text-xs font-extrabold flex items-center justify-center space-x-1.5 shadow-sm transition-colors"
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
            <OphthalmologyFormModal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleFormSubmit}
                isSubmitting={isSubmitting}
            />

            <OphthalmologyDetailModal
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
