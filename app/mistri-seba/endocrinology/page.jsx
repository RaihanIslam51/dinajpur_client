'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    FiSearch, FiMapPin, FiPhone, FiCheckCircle, 
    FiPlusCircle, FiArrowLeft, FiDollarSign, FiShield, FiClock, FiActivity
} from 'react-icons/fi';
import EndocrinologyFormModal from '../../../src/features/endocrinology/components/EndocrinologyFormModal';
import EndocrinologyDetailModal from '../../../src/features/endocrinology/components/EndocrinologyDetailModal';

const UPAZILAS = [
    'সকল উপজেলা', 'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const ENDOCRINOLOGY_CATEGORIES = [
    'সকল ডায়াবেটিস ও হরমোন সেবা',
    'ডায়াবেটিস, থাইরয়েড & হরমোন বিশেষজ্ঞ',
    'ডায়াবেটিস হাসপাতাল & ইনসুলিন ক্লিনিক',
    'থাইরয়েড, হরমোন & গ্রোথ ডিসঅর্ডার',
    'গর্ভকালীন ডায়াবেটিস (GDM) কেয়ার সেন্টার'
];

const FALLBACK_ENDOCRINOLOGY_DATA = [
    {
        id: 'end_1001',
        name: 'ডাঃ মোঃ মাহফুজুর রহমান (বারডেম ফেলো)',
        degrees: 'MBBS, DEM (BIRDEM Academy), MD (Endocrinology & Metabolism)',
        hospitalAffiliation: 'সহযোগী অধ্যাপক (এন্ডোক্রাইনোলজি), দিনাজপুর এম আব্দুর রহিম মেডিকেল কলেজ',
        phone: '01713-990011',
        alternatePhone: '01819-223344',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ডায়াবেটিস, থাইরয়েড & হরমোন বিশেষজ্ঞ',
        experienceYears: 16,
        specialties: [
            'টাইপ-১ ও টাইপ-২ ইনসুলিন নির্ভর ডায়াবেটিস ব্যবস্থাপনা',
            'থাইরয়েড গণ্ডগোল, গলার গ্ল্যান্ড ফোলা ও গলগণ্ড রোগ',
            'পিসিওএস (PCOS) ও মহিলাদের অতিরিক্ত ওজন/হরমোন ভারসাম্যহীনতা'
        ],
        visitingFee: 800,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:৩০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'মেডিক্যাল মোড়, ডায়াবেটিস & থাইরয়েড কেয়ার সেন্টার (২য় তলা), দিনাজপুর সদর',
        isAvailable: true,
        description: '১৬ বছরের অভিজ্ঞ ডায়াবেটিস, থাইরয়েড, মেটাবলিজম ও হরমোন রোগ বিশেষজ্ঞ চিকিৎসক।',
        workSampleImages: [
            'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80'
        ],
        status: 'approved'
    },
    {
        id: 'end_1002',
        name: 'দিনাজপুর ডায়াবেটিক সমিতি & হরমোন রিসার্চ সেন্টার',
        degrees: 'বিশেষায়িত ডায়াবেটিক হাসপাতাল ও মেটাবলিক ডায়াগনস্টিক',
        hospitalAffiliation: 'দিনাজপুর সেন্ট্রাল ডায়াবেটিক হসপিটাল',
        phone: '01734-556677',
        alternatePhone: '01913-889900',
        photo: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ডায়াবেটিস হাসপাতাল & ইনসুলিন ক্লিনিক',
        experienceYears: 20,
        specialties: [
            'ডিজিটাল ব্লাড গ্লুকোজ, এইচবিএ১সি (HbA1c) তাৎক্ষণিক টেস্ট',
            'ডায়াবেটিক ফুট (দাঁত ও পায়ের ক্ষত) বিশেষায়িত নার্সিং ড্রেসিং',
            'গর্ভবতী মায়েদের ডায়াবেটিস (GDM) ডায়েট ও ইনসুলিন চার্ট'
        ],
        visitingFee: 500,
        chamberTime: 'সকাল ৮:০০ - রাত ৮:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'স্টেশন রোড, ডায়াবেটিক সমিতি ভবন, দিনাজপুর সদর',
        isAvailable: true,
        description: 'কম খরচে ডায়াবেটিস পরীক্ষা, ইনসুলিন প্রদান ও বিনামূল্যে পুষ্টি কাউন্সেলিং সেন্টার।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'end_1003',
        name: 'ডাঃ সালমা খাতুন (থাইরয়েড & হরমোন কনসালটেন্ট)',
        degrees: 'MBBS, FCPS (Medicine), MPhil (Endocrinology)',
        hospitalAffiliation: 'কনসালটেন্ট (মেডিসিন ও ডায়াবেটিস), দিনাজপুর জেনারেল হাসপাতাল',
        phone: '01825-778899',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1594824813571-24a69c100d37?auto=format&fit=crop&w=600&q=80',
        serviceType: 'থাইরয়েড, হরমোন & গ্রোথ ডিসঅর্ডার',
        experienceYears: 12,
        specialties: [
            'হাইপোথাইরয়েডিজম (ওজন বৃদ্ধি ও ক্লান্তি) ও হাইপারথাইরয়েডিজম',
            'শিশুদের শারীরিক বৃদ্ধি কম হওয়া (Short Stature / Growth)',
            'অস্টিওপোরোসিস (হাড় ক্ষয়) ও ক্যালেসিয়াম হরমোন ব্যাধি'
        ],
        visitingFee: 700,
        chamberTime: 'বিকাল ৪:৩০ - রাত ৮:০০ (বৃহস্পতিবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'পাহাড়পুর, থাইরয়েড ডক্টরস কেয়ার (৩য় তলা), দিনাজপুর সদর',
        isAvailable: true,
        description: 'মহিলা ও শিশুদের থাইরয়েড ও হরমোনজনিত জটিলতার বিশেষায়িত চিকিৎসক।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'end_1004',
        name: 'বীরগঞ্জ ডায়াবেটিক কেয়ার & থাইরয়েড পয়েন্ট',
        degrees: 'ডায়াবেটিক বিশেষজ্ঞ ও মেটাবলিক চেম্বার',
        hospitalAffiliation: 'বীরগঞ্জ রয়্যাল ল্যাব ও ডায়াবেটিক জোন',
        phone: '01746-223344',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ডায়াবেটিস, থাইরয়েড & হরমোন বিশেষজ্ঞ',
        experienceYears: 10,
        specialties: [
            'নিয়মিত রক্তে শর্করা পরিমাপ ও ইনসুলিন সমন্বয়',
            'হাইপারটেনশন (উচ্চ রক্তচাপ) ও ডায়াবেটিস কম্বো কেয়ার',
            'ডায়াবেটিক নিউরোপ্যাথি (পায়ের জ্বালাপোড়া)'
        ],
        visitingFee: 500,
        chamberTime: 'বিকাল ৩:৩০ - রাত ৮:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'বীরগঞ্জ',
        address: 'বীরগঞ্জ জিরো পয়েন্ট, নতুন ডায়াবেটিক মার্কেট, দিনাজপুর',
        isAvailable: true,
        description: 'বীরগঞ্জে ডায়াবেটিস রোগীদের ইনসুলিন ট্রেনিং ও থাইরয়েড পরামর্শ কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'end_1005',
        name: 'পার্বতীপুর ইনসুলিন & ডায়াবেটিস সেন্টার',
        degrees: 'MBBS, CCD (BIRDEM), PGT (Endocrinology)',
        hospitalAffiliation: 'সিনিয়র মেডিকেল অফিসার, পার্বতীপুর ডায়াবেটিক সোসাইটি',
        phone: '01926-556677',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ডায়াবেটিস, থাইরয়েড & হরমোন বিশেষজ্ঞ',
        experienceYears: 13,
        specialties: [
            'প্লাজমা গ্লুকোজ ও ওজিটিটি (OGTT) ডায়াবেটিক টেস্ট',
            'ডায়াবেটিসের কারণে চোখের সমস্যা ও কিটোন বডি রোধ',
            'স্থূলতা ও ওজন নিয়ন্ত্রণের ডায়েট চার্ট'
        ],
        visitingFee: 500,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:৩০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'পার্বতীপুর',
        address: 'পার্বতীপুর বাসস্ট্যান্ড মোড়, সুগার কেয়ার পয়েন্ট, দিনাজপুর',
        isAvailable: true,
        description: 'পার্বতীপুরে অভিজ্ঞ বারডেম সনদপ্রাপ্ত ডায়াবেটিক বিশেষজ্ঞ চিকিৎসক।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'end_1006',
        name: 'ফুলবাড়ী সানরাইজ ডায়াবেটিক পয়েন্ট',
        degrees: 'MBBS, CCD (BIRDEM)',
        hospitalAffiliation: 'কনসালটেন্ট (ডায়াবেটিস), ফুলবাড়ী জেনারেল হসপিটাল',
        phone: '01757-667788',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ডায়াবেটিস, থাইরয়েড & হরমোন বিশেষজ্ঞ',
        experienceYears: 9,
        specialties: [
            'বারডেম নিয়মে রক্তে মিষ্টি পরীক্ষা',
            'কিডনি ও হূদরোগীদের ডায়াবেটিস ডোজ সমন্বয়',
            'থাইরয়েড হরমোন ইনব্যালেন্স ম্যানেজমেন্ট'
        ],
        visitingFee: 500,
        chamberTime: 'বিকাল ৩:৩০ - রাত ৮:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'ফুলবাড়ী',
        address: 'ফুলবাড়ী নিমতলা মোড়, ডায়াবেটিক কনসালটেশন সেন্টার, দিনাজপুর',
        isAvailable: true,
        description: 'ফুলবাড়ীতে সঠিক নিয়মে রক্তে শর্করা পরিমাপ ও ইনসুলিন গ্রহণের পরামর্শ কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'end_1007',
        name: 'নবাবগঞ্জ সুগার & মেটাবলিক চেম্বার',
        degrees: 'ডায়াবেটিক ও হরমোন পরামর্শ কেন্দ্র',
        hospitalAffiliation: 'নবাবগঞ্জ হেলথ সেন্টার',
        phone: '01838-778899',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ডায়াবেটিস, থাইরয়েড & হরমোন বিশেষজ্ঞ',
        experienceYears: 8,
        specialties: [
            'রক্তে হঠাৎ শর্করা কমে যাওয়া (Hypoglycemia) ফার্স্ট এইড',
            'থাইরয়েড মেডিসিন ডোজ মনিটরিং',
            'দৈনন্দিন ডায়েট ও হাঁটার রুটিন পরামর্শ'
        ],
        visitingFee: 400,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'নবাবগঞ্জ',
        address: 'নবাবগঞ্জ সদর বাজার, দিনাজপুর',
        isAvailable: true,
        description: 'নবাবগঞ্জে কম খরচে ডায়াবেটিস রোগীদের স্বাস্থ্য পরীক্ষা সেবা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'end_1008',
        name: 'বোচাগঞ্জ সেতাবগঞ্জ ডায়াবেটিক হেলথ',
        degrees: 'MBBS, CCD',
        hospitalAffiliation: 'সিনিয়র ডায়াবেটিক অফিসার, সেতাবগঞ্জ ডায়াবেটিক চেম্বার',
        phone: '01948-889900',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1594824813571-24a69c100d37?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ডায়াবেটিস, থাইরয়েড & হরমোন বিশেষজ্ঞ',
        experienceYears: 11,
        specialties: [
            'বয়স্ক রোগীদের জটিল ডায়াবেটিস সেবা',
            'ইনসুলিন কলম (Pen) ব্যবহার টিউটোরিয়াল',
            'থাইরয়েড রিপোর্ট পর্যালোচনা'
        ],
        visitingFee: 500,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:০০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'বোচাগঞ্জ',
        address: 'সেতাবগঞ্জ পৌর মার্কেট, বোচাগঞ্জ, দিনাজপুর',
        isAvailable: true,
        description: 'সেতাবগঞ্জে ডায়াবেটিস পরীক্ষা ও হরমোন রোগীদের নিয়মিত সেবা কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'end_1009',
        name: 'চিরিরবন্দর ডায়াবেটিক টেস্ট ফার্স্ট এইড',
        degrees: 'প্রাথমিক ডায়াবেটিক পরামর্শ কেন্দ্র',
        hospitalAffiliation: 'চিরিরবন্দর মেডিকেল কেয়ার',
        phone: '01768-990011',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ডায়াবেটিস, থাইরয়েড & হরমোন বিশেষজ্ঞ',
        experienceYears: 7,
        specialties: [
            'তাৎক্ষণিক রক্তে গ্লুকোজ চেক (RBS)',
            'ইনসুলিন সংরক্ষণ পদ্ধতি শিখানো',
            'ডায়াবেটিক ডায়েট প্রাথমিক পরামর্শ'
        ],
        visitingFee: 300,
        chamberTime: 'সকাল ৯:০০ - রাত ৯:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'চিরিরবন্দর',
        address: 'চিরিরবন্দর রাণীরবন্দর বাজার, দিনাজপুর',
        isAvailable: true,
        description: 'চিরিরবন্দরে কম খরচে তাৎক্ষণিক ডায়াবেটিস পরীক্ষা ও পরামর্শ কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'end_1010',
        name: 'ঘোড়াঘাট ডায়াবেটিস & হরমোন সেন্টার',
        degrees: 'MBBS, PGT (Medicine), CCD',
        hospitalAffiliation: 'ঘোড়াঘাট ডায়াগনস্টিক ও সুগার পয়েন্ট',
        phone: '01858-001122',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ডায়াবেটিস, থাইরয়েড & হরমোন বিশেষজ্ঞ',
        experienceYears: 9,
        specialties: [
            'দীর্ঘমেয়াদী ডায়াবেটিস ও রক্তচাপ মনিটরিং',
            'থাইরয়েড হরমোন অসামঞ্জস্য নিরাময়',
            'ইনসুলিন থেরাপি গাইড'
        ],
        visitingFee: 400,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:০০ (রবি ও বুধবার)',
        district: 'দিনাজপুর',
        upazila: 'ঘোড়াঘাট',
        address: 'ঘোড়াঘাট জিরো পয়েন্ট, দিনাজপুর',
        isAvailable: true,
        description: 'ঘোড়াঘাটে অভিজ্ঞ বারডেম প্রশিক্ষিত ডাক্তার দ্বারা ডায়াবেটিস ব্যবস্থাপনা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'end_1011',
        name: 'কাহারোল কান্তনগর ডায়াবেটিক সেবা',
        degrees: 'ডায়াবেটিক টেস্ট ও সেবা চেম্বার',
        hospitalAffiliation: 'কাহারোল সেবা ডিজিটাল ল্যাব',
        phone: '01959-112233',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ডায়াবেটিস, থাইরয়েড & হরমোন বিশেষজ্ঞ',
        experienceYears: 6,
        specialties: [
            'ডিজিটাল সুগার পরীক্ষা',
            'ইনসুলিন গ্রহণ শিখানো',
            'খাদ্যাভ্যাস সংশোধন টিপস'
        ],
        visitingFee: 300,
        chamberTime: 'সকাল ১০:০০ - রাত ৮:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'কাহারোল',
        address: 'কাহারোল বাজার রোড, দিনাজপুর',
        isAvailable: true,
        description: 'কাহারোলে বয়স্ক ডায়াবেটিস রোগীদের সাশ্রয়ী সেবা।',
        workSampleImages: [],
        status: 'approved'
    }
];

export default function EndocrinologyPublicPage() {
    const [doctorList, setDoctorList] = useState(FALLBACK_ENDOCRINOLOGY_DATA);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedUpazila, setSelectedUpazila] = useState('সকল উপজেলা');
    const [selectedCategory, setSelectedCategory] = useState('সকল ডায়াবেটিস ও হরমোন সেবা');
    
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    const fetchEndocrinologyServices = async () => {
        try {
            setLoading(true);
            const res = await fetch(`${apiBaseUrl}/api/endocrinology?status=approved`);
            if (res.ok) {
                const data = await res.json();
                if (data.success && Array.isArray(data.data) && data.data.length > 0) {
                    setDoctorList(data.data);
                    setLoading(false);
                    return;
                }
            }
            setDoctorList(FALLBACK_ENDOCRINOLOGY_DATA);
        } catch (err) {
            setDoctorList(FALLBACK_ENDOCRINOLOGY_DATA);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEndocrinologyServices();
    }, []);

    const handleFormSubmit = async (formData) => {
        try {
            setIsSubmitting(true);
            const res = await fetch(`${apiBaseUrl}/api/endocrinology`, {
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
        const matchesCategory = selectedCategory === 'সকল ডায়াবেটিস ও হরমোন সেবা' || doc.serviceType === selectedCategory;

        return matchesSearch && matchesUpazila && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-emerald-50/40 pb-16">
            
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
                        <span>ডায়াবেটিস ও হরমোন বিশেষজ্ঞ যুক্ত করুন</span>
                    </button>
                </div>
            </div>

            {/* Hero Header */}
            <div className="bg-gradient-to-r from-emerald-950 via-teal-950 to-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-500/20 via-transparent to-transparent pointer-events-none" />
                
                <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
                    <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-white/90 text-xs font-bold">
                        <FiActivity className="w-4 h-4 text-emerald-300" />
                        <span>দিনাজপুর জেলা প্রফেশনাল ডায়াবেটিস, থাইরয়েড & এন্ডোক্রাইনোলজি ডিরেক্টরি</span>
                    </div>

                    <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                        ডায়াবেটিস ও হরমোন রোগ বিশেষজ্ঞ (Endocrinologist) ডিরেক্টরি
                    </h1>
                    
                    <p className="text-xs sm:text-sm text-emerald-100/90 font-medium max-w-2xl mx-auto leading-relaxed">
                        টাইপ-১ ও টাইপ-২ ডায়াবেটিস, থাইরয়েড ডিসঅর্ডার, গর্ভকালীন ডায়াবেটিস (GDM), স্থূলতা ও হরমোন বিশেষজ্ঞদের চেম্বার সময়সূচী ও সিরিয়াল নম্বর।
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
                        {ENDOCRINOLOGY_CATEGORIES.map((cat) => (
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
                        <span>উপলব্ধ ডায়াবেটিস ও হরমোন বিশেষজ্ঞ</span>
                        <span className="bg-emerald-100 text-emerald-950 px-2.5 py-0.5 rounded-full text-xs font-black">
                            {filteredList.length} জন
                        </span>
                    </h2>
                </div>

                {/* Grid of Endocrinology Providers */}
                {loading ? (
                    <div className="text-center py-16">
                        <div className="animate-spin w-8 h-8 border-4 border-emerald-900 border-t-transparent rounded-full mx-auto mb-3" />
                        <p className="text-xs font-bold text-gray-500">চিকিৎসকদের তথ্য লোড হচ্ছে...</p>
                    </div>
                ) : filteredList.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center border border-gray-200/80 shadow-xs">
                        <FiActivity className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <h3 className="text-sm font-black text-gray-700 mb-1">কোনো ডায়াবেটিস ও হরমোন বিশেষজ্ঞ পাওয়া যায়নি</h3>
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
            <EndocrinologyFormModal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleFormSubmit}
                isSubmitting={isSubmitting}
            />

            <EndocrinologyDetailModal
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
