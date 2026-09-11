'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    FiSearch, FiMapPin, FiPhone, FiCheckCircle, 
    FiPlusCircle, FiArrowLeft, FiDollarSign, FiShield, FiClock, FiActivity
} from 'react-icons/fi';
import PainMedicineFormModal from '../../../src/features/painMedicine/components/PainMedicineFormModal';
import PainMedicineDetailModal from '../../../src/features/painMedicine/components/PainMedicineDetailModal';

const UPAZILAS = [
    'সকল উপজেলা', 'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const PAIN_CATEGORIES = [
    'সকল ব্যথা সেবা',
    'পেইন মেডিসিন & ইন্টারভেনশনাল ব্যথা বিশেষজ্ঞ',
    'কোমর, ঘাড় & হাঁটু ব্যথা ক্লিনিক',
    'মাইগ্রেন, ট্রাইজেমিনাল & স্নায়ু ব্যথা',
    'পিআরপি (PRP) & জয়েন্ট ইনজেকশন কেয়ার',
    'ক্যান্সার পেইন & প্যালিয়েটিভ কেয়ার',
    'পোস্ট-সার্জারি & দীর্ঘমেয়াদী ব্যথা'
];

const FALLBACK_PAIN_MEDICINE_DATA = [
    {
        id: 'pain_1001',
        name: 'ডাঃ প্রফেসর মোঃ মোখলেছুর রহমান (পেইন মেডিসিন বিশেষজ্ঞ)',
        degrees: 'MBBS, FCPS (Anesthesiology), MD (Pain Medicine - BSMMU), Fellow (Pain Management - India)',
        hospitalAffiliation: 'প্রফেসর & বিভাগীয় প্রধান (পেইন ক্লিনিক), দিনাজপুর এম আব্দুর রহিম মেডিকেল কলেজ',
        phone: '01711-332211',
        alternatePhone: '01819-887766',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'পেইন মেডিসিন & ইন্টারভেনশনাল ব্যথা বিশেষজ্ঞ',
        experienceYears: 22,
        specialties: [
            'ক্রনিক কোমর ও ঘাড় ব্যথার সি-আরম গাইডেড নার্ভ ব্লক ইনজেকশন (Facet Block)',
            'হাঁটুর হাড় ক্ষয়জনিত প্রচণ্ড ব্যথায় কাস্টমাইজড পিআরপি (PRP) থেরাপি',
            'ক্যান্সার জনিত অসহ্য ব্যথা নিয়ন্ত্রণ ও প্যালিয়েটিভ পেইন কেয়ার'
        ],
        visitingFee: 900,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:৩০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'মেডিক্যাল মোড়, দিনাজপুর পেইন কেয়ার & ইন্টারভেনশনাল সেন্টার (২য় তলা), দিনাজপুর সদর',
        isAvailable: true,
        description: '২২ বছরের অভিজ্ঞ সিনিয়র পেইন সার্জন। অপারেশন ছাড়াই আধুনিক নার্ভ ব্লক ও ইনজেকশন থেরাপির মাধ্যমে ক্রনিক ব্যথা নিরাময়ের প্রখ্যাত বিশেষজ্ঞ।',
        workSampleImages: [
            'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80'
        ],
        status: 'approved'
    },
    {
        id: 'pain_1002',
        name: 'দিনাজপুর আধুনিক ইন্টারভেনশনাল পেইন & রিহ্যাব ক্লিনিক',
        degrees: 'সি-আরম (C-Arm) গাইডেড পেইন ইনজেকশন & লেজার পেইন রিহ্যাব ল্যাব',
        hospitalAffiliation: 'দিনাজপুর পেইন কেয়ার এন্ড স্পাইন রিসার্চ ইন্সটিটিউট',
        phone: '01739-667788',
        alternatePhone: '01919-112233',
        photo: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
        serviceType: 'কোমর, ঘাড় & হাঁটু ব্যথা ক্লিনিক',
        experienceYears: 16,
        specialties: [
            'অপারেশন ছাড়া সি-আরম ইমেজ গাইডেড এপিডিউরাল স্টেরয়েড ইনজেকশন',
            'ডিস্ক প্রোল্যাপ্স (PLID) জনিত সাইয়াটিকা (Sciatica) ব্যথার দ্রুত সমাধান',
            'ফ্রোজেন শোল্ডার (Frozen Shoulder) ও শোল্ডার ইনজেকশন কেয়ার'
        ],
        visitingFee: 750,
        chamberTime: 'সকাল ৯:০০ - রাত ৯:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'জেল রোড, পেইন টাওয়ার, দিনাজপুর সদর',
        isAvailable: true,
        description: 'অপারেশন ছাড়াই দীর্ঘমেয়াদী কোমর, ঘাড় ও হাঁটুর ব্যথার আন্তর্জাতিক মানের ইনজেকশন ও ফিজিওথেরাপি কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'pain_1003',
        name: 'ডাঃ মোসাম্মৎ নাজিয়া সুলতানা (মাইগ্রেন ও নার্ভ পেইন বিশেষজ্ঞ)',
        degrees: 'MBBS, FCPS, Fellowship in Interventional Pain Management (AIPM)',
        hospitalAffiliation: 'সহযোগী অধ্যাপক (পেইন মেডিসিন), এম আব্দুর রহিম মেডিকেল কলেজ',
        phone: '01831-223344',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1594824813571-24a69c100d37?auto=format&fit=crop&w=600&q=80',
        serviceType: 'মাইগ্রেন, ট্রাইজেমিনাল & স্নায়ু ব্যথা',
        experienceYears: 14,
        specialties: [
            'ক্রনিক মাইগ্রেন ও মাথাব্যথার বিশেষ নার্ভ ব্লক ইনজেকশন',
            'মুখমন্ডলের স্নায়ুর তীব্র ব্যথা (Trigeminal Neuralgia) আধুনিক চিকিৎসা',
            'ডায়াবেটিক নিউরোপ্যাথি ও হাত-পা ঝিঁঝিঁ করার পেইন থেরাপি'
        ],
        visitingFee: 800,
        chamberTime: 'বিকাল ৪:৩০ - রাত ৮:০০ (বৃহস্পতিবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'পাহাড়পুর, নার্ভ & পেইন চেম্বার, দিনাজপুর সদর',
        isAvailable: true,
        description: 'মাইগ্রেন, ট্রাইজেমিনাল নিউরালজিয়া ও ডায়াবেটিক নার্ভ ব্যথার আধুনিক চিকিৎসায় অভিজ্ঞ পেইন বিশেষজ্ঞ।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'pain_1004',
        name: 'ডাঃ তারিকুল ইসলাম (পিআরপি & জয়েন্ট ইনজেকশন স্পেশালিস্ট)',
        degrees: 'MBBS (RU), D-Ortho, Certified Interventional Pain Physician (CIPP)',
        hospitalAffiliation: 'কনসালটেন্ট (পেইন ক্লিনিক), জেনারেল হাসপাতাল, দিনাজপুর',
        phone: '01712-556677',
        alternatePhone: '01912-889900',
        photo: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80',
        serviceType: 'পিআরপি (PRP) & জয়েন্ট ইনজেকশন কেয়ার',
        experienceYears: 12,
        specialties: [
            'প্লাটিলেট রিচ প্লাজমা (PRP) ইনজেকশনের মাধ্যমে হাঁটু হাড়ের ক্ষয় রোধ',
            'গোড়ালির ব্যথা (Plantar Fasciitis) ও কুনুইয়ের ব্যথার (Tennis Elbow) চিকিৎসা',
            'জয়েন্ট ফ্লুইড (Viscosupplementation) ইনজেকশন প্রদান'
        ],
        visitingFee: 750,
        chamberTime: 'বিকাল ৩:৩০ - সন্ধ্যা ৭:৩০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'বীরগঞ্জ',
        address: 'বীরগঞ্জ বাসস্ট্যান্ড, পেইন রিলিফ সেন্টার, বীরগঞ্জ, দিনাজপুর',
        isAvailable: true,
        description: 'হাঁটু ও গোড়ালির তীব্র ব্যথায় প্লাটিলেট রিচ প্লাজমা (PRP) ইনজেকশন চিকিৎসায় দিনাজপুরের স্বনামধন্য পেইন ফিজিশিয়ান।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'pain_1005',
        name: 'দিনাজপুর ক্যান্সার পেইন & প্যালিয়েটিভ স্পেশালিস্ট কেন্দ্র',
        degrees: 'অনকোলজি পেইন ম্যানেজমেন্ট, মরফিন ডোজ গাইডেন্স & হোম পেইন কেয়ার',
        hospitalAffiliation: 'দিনাজপুর ক্যান্সার পেইন সাপোর্ট ইউনিট',
        phone: '01755-112233',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ক্যান্সার পেইন & প্যালিয়েটিভ কেয়ার',
        experienceYears: 15,
        specialties: [
            'ক্যান্সারের তীব্র ব্যথা উপশমে নার্ভ প্ল্যাক্সাস ব্লক (Celiac Plexus Block)',
            'প্যালিয়েটিভ কেয়ার ও মরফিন টাইট্রেশন সাপোর্ট',
            'অধ্যবসায়ী ক্যান্সার রোগীদের হোম-বেসড পেইন থেরাপি'
        ],
        visitingFee: 700,
        chamberTime: 'বিকাল ৫:০০ - রাত ৯:০০ (রবিবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'পার্বতীপুর',
        address: 'নতুন বাজার, প্যালিয়েটিভ পেইন প্লাজা, পার্বতীপুর, দিনাজপুর',
        isAvailable: true,
        description: 'ক্যান্সার আক্রান্ত রোগীদের তীব্র যন্ত্রণা উপশমে বিশেষায়িত নার্ভ ব্লক ও প্যালিয়েটিভ পেইন কেয়ার ল্যাব।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'pain_1006',
        name: 'ডাঃ মোসাম্মৎ রোকেয়া বেগম (পোস্ট-সার্জারি পেইন ক্লিনিক)',
        degrees: 'MBBS, MD (Anesthesiology & Pain Medicine - BSMMU)',
        hospitalAffiliation: 'সহযোগী অধ্যাপক (পেইন ক্লিনিক), এম আব্দুর রহিম মেডিকেল কলেজ',
        phone: '01822-889900',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80',
        serviceType: 'পোস্ট-সার্জারি & দীর্ঘমেয়াদী ব্যথা',
        experienceYears: 13,
        specialties: [
            'অস্ত্রোপচার পরবর্তী দীর্ঘস্থায়ী কাইনটিক পেইন উপশম',
            'হার্পিস (Shingles / Post-herpetic Neuralgia) পরবর্তী চর্ম ও নার্ভ ব্যথা',
            'ফ্যাসেট জয়েন্ট (Facet Joint) আর্নিকুলার ইনজেকশন'
        ],
        visitingFee: 700,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:০০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'ফুলবাড়ী',
        address: 'ফুলবাড়ী নিমতলা মোড়, পেইন কেয়ার ভবন, ফুলবাড়ী, দিনাজপুর',
        isAvailable: true,
        description: 'সার্জারি পরবর্তী ও হার্পিস পরবর্তী তীব্র নার্ভ ব্যথার বৈজ্ঞানিক চিকিৎসায় অত্যন্ত অভিজ্ঞ নারী পেইন স্পেশালিস্ট।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'pain_1007',
        name: 'ডাঃ মোঃ মাহফুজুর রহমান (স্পাইনাল পেইন & ড্রাই নিডলিং)',
        degrees: 'MBBS, D-Ortho, Certified Dry Needling & Interventional Pain Specialist',
        hospitalAffiliation: 'সিনিয়র কনসালটেন্ট, দিনাজপুর এম আব্দুর রহিম মেডিকেল কলেজ',
        phone: '01744-445566',
        alternatePhone: '01944-889900',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'পেইন মেডিসিন & ইন্টারভেনশনাল ব্যথা বিশেষজ্ঞ',
        experienceYears: 17,
        specialties: [
            'পেশির দীর্ঘস্থায়ী স্প্যাজম ও ট্রিগার পয়েন্ট (Trigger Point) ড্রাই নিডলিং',
            'কোমর ও ঘাড় ব্যথার রেডিওফ্রিকোয়েন্সি অ্যাবলেশন (RFA)',
            'স্পাইনাল ক্যানাল স্টেনোসিস (Stenosis) ইনজেকশন থেরাপি'
        ],
        visitingFee: 800,
        chamberTime: 'বিকাল ৪:৩০ - রাত ৮:৩০ (বৃহস্পতিবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'হাসপাতাল রোড, স্পাইনাল পেইন সেন্টার, দিনাজপুর সদর',
        isAvailable: true,
        description: 'রেডিওফ্রিকোয়েন্সি অ্যাবলেশন ও ড্রাই নিডলিং প্রযুক্তির মাধ্যমে দীর্ঘমেয়াদী কোমর ব্যথা নিরাময়ে বিশেষজ্ঞ।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'pain_1008',
        name: 'নবাবগঞ্জ ব্যাক & নেক পেইন সোলিউশন',
        degrees: 'কোমর, ঘাড় ও সাইয়াটিকা ব্যথা উপশম কেন্দ্র',
        hospitalAffiliation: 'নবাবগঞ্জ সেন্ট্রাল পেইন সেন্টার',
        phone: '01788-667788',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
        serviceType: 'কোমর, ঘাড় & হাঁটু ব্যথা ক্লিনিক',
        experienceYears: 10,
        specialties: [
            'ভারী কাজ বা বসার কারণে সৃষ্ট কোমরের তীব্র টান ব্যথা উপশম',
            'কম্পিউটার বা মোবাইল ব্যবহারের ঘাড়ের স্পন্ডাইলোসিস (Spondylosis) চিকিৎসা',
            'মেডিকেল ট্রাকশন ও পেইন কারেক্টিভ এক্সারসাইজ'
        ],
        visitingFee: 500,
        chamberTime: 'সকাল ৯:০০ - সন্ধ্যা ৬:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'নবাবগঞ্জ',
        address: 'নবাবগঞ্জ বাজার রোড, পেইন ক্লিনিক, নবাবগঞ্জ, দিনাজপুর',
        isAvailable: true,
        description: 'কোমর ও ঘাড়ের পেশীর অনাকাঙ্ক্ষিত টান ও বাত ব্যথায় কষ্ট পাওয়া রোগীদের আধুনিক চিকিৎসা কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'pain_1009',
        name: 'বোচাগঞ্জ ইন্টারভেনশনাল পেইন & প্লাস্টার রিহ্যাব',
        degrees: 'আঘাতপ্রাপ্ত জয়েন্ট ব্যথা & প্লাস্টার পরবর্তীতে জয়েন্ট পেইন ল্যাব',
        hospitalAffiliation: 'সেতাবগঞ্জ কেয়ার হাসপাতাল রোড',
        phone: '01811-556677',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80',
        serviceType: 'পিআরপি (PRP) & জয়েন্ট ইনজেকশন কেয়ার',
        experienceYears: 11,
        specialties: [
            'হাড় ভাঙার প্লাস্টার খোলার পর জয়েন্ট শক্ত বা ব্যথা হওয়া উপশম',
            'হাঁটুর লিগামেন্ট ব্যথা ও কার্টিলেজ ক্ষয় ইনজেকশন',
            'আল্ট্রাসাউন্ড গাইডেড বুর্সা (Bursa) ইনজেকশন'
        ],
        visitingFee: 550,
        chamberTime: 'বিকাল ৩:০০ - রাত ৭:৩০ (রবিবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'বোচাগঞ্জ',
        address: 'সেতাবগঞ্জ বড় মাঠ সংলগ্ন, পেইন প্লাজা, বোচাগঞ্জ, দিনাজপুর',
        isAvailable: true,
        description: 'হাড় ভাঙা পরবর্তী বা দীর্ঘমেয়াদী আঘাতের ব্যথায় বিশেষায়িত আল্ট্রাসাউন্ড গাইডেড পেইন ইনজেকশন চেম্বার।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'pain_1010',
        name: 'বিরামপুর আথ্রাইটিস & রিউম্যাটয়েড পেইন পয়েন্ট',
        degrees: 'রিউমাটয়েড আথ্রাইটিস, গেঁটে বাত & গাউটি পেইন সেন্টারে',
        hospitalAffiliation: 'বিরামপুর মডেল পেইন সেন্টার',
        phone: '01719-556677',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1594824813571-24a69c100d37?auto=format&fit=crop&w=600&q=80',
        serviceType: 'পেইন মেডিসিন & ইন্টারভেনশনাল ব্যথা বিশেষজ্ঞ',
        experienceYears: 13,
        specialties: [
            'গেঁটে বাত ও ইউরিক এসিডজনিত আঙুলের তীব্র ব্যথার চিকিৎসা',
            'এনকাইলোজিং স্পন্ডাইলাইটিস (Ankylosing Spondylitis) পেইন কেয়ার',
            'জয়েন্ট স্টেরয়েড ও ইনট্রা-আর্টিকুলার ইনজেকশন'
        ],
        visitingFee: 650,
        chamberTime: 'সকাল ১০:০০ - বিকাল ৫:০০ (বৃহস্পতিবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'বিরামপুর',
        address: 'বিরামপুর বাসস্ট্যান্ড রোড, কেয়ার ভবন, বিরামপুর, দিনাজপুর',
        isAvailable: true,
        description: 'গেঁটে বাত ও জয়েন্ট ইনফ্লেমেশনের কারণে সৃষ্টি হওয়া তীব্র যন্ত্রণায় অভিজ্ঞ পেইন ক্লিনিক।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'pain_1011',
        name: 'চিরিরবন্দর নার্ভ পেইন & নিউরোপ্যাথি কেয়ার',
        degrees: 'ডায়াবেটিক পেইন, হাত-পা অসাড়তা & নার্ভ ব্লক সেন্টার',
        hospitalAffiliation: 'চিরিরবন্দর মডেল পেইন ক্লিনিক',
        phone: '01855-889900',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80',
        serviceType: 'মাইগ্রেন, ট্রাইজেমিনাল & স্নায়ু ব্যথা',
        experienceYears: 9,
        specialties: [
            'হাত-পা জ্বালা-পোড়া (Burning Feet Syndrome) ও অসাড়তা চিকিৎসা',
            'স্নায়ু চাপ (Nerve Compression / Carpal Tunnel) পেইন কেয়ার',
            'নার্ভ রিজেনারেশন মেডিসিন ও ইনজেকশন'
        ],
        visitingFee: 500,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:০০ (সোম ও শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'চিরিরবন্দর',
        address: 'চিরিরবন্দর রেলগেট মোড়, পেইন টাওয়ার, চিরিরবন্দর, দিনাজপুর',
        isAvailable: true,
        description: 'হাত-পা জ্বালা-পোড়া ও নার্ভের চাপের ব্যথায় বিশেষায়িত নিউরোপ্যাথি পেইন কেয়ার সেন্টার।',
        workSampleImages: [],
        status: 'approved'
    }
];

export default function PainMedicinePublicPage() {
    const [specialists, setSpecialists] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedUpazila, setSelectedUpazila] = useState('সকল উপজেলা');
    const [selectedCategory, setSelectedCategory] = useState('সকল ব্যথা সেবা');
    const [selectedSpecialist, setSelectedSpecialist] = useState(null);
    const [isFormOpen, setIsFormOpen] = useState(false);

    useEffect(() => {
        const fetchSpecialists = async () => {
            try {
                const res = await fetch('http://localhost:5000/api/pain-medicine');
                const data = await res.json();
                if (data.success && data.data && data.data.length > 0) {
                    setSpecialists(data.data);
                } else {
                    setSpecialists(FALLBACK_PAIN_MEDICINE_DATA);
                }
            } catch (err) {
                console.error('Error fetching pain medicine services:', err);
                setSpecialists(FALLBACK_PAIN_MEDICINE_DATA);
            } finally {
                setLoading(false);
            }
        };
        fetchSpecialists();
    }, []);

    const filteredSpecialists = specialists.filter(item => {
        const matchesSearch = (item.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            (item.degrees || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            (item.serviceType || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            (item.address || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            (item.specialties || []).some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));
            
        const matchesUpazila = selectedUpazila === 'সকল উপজেলা' || item.upazila === selectedUpazila;
        const matchesCategory = selectedCategory === 'সকল ব্যথা সেবা' || item.serviceType === selectedCategory;

        return matchesSearch && matchesUpazila && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
            {/* Header Banner */}
            <div className="relative bg-gradient-to-r from-red-950 via-rose-950 to-slate-900 border-b border-red-800/40 pt-10 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#dc2626_1px,transparent_1px)] [background-size:16px_16px]"></div>
                
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                        <Link 
                            href="/" 
                            className="inline-flex items-center text-sm font-medium text-red-400 hover:text-red-300 transition-colors bg-red-950/60 border border-red-800/50 px-3 py-1.5 rounded-lg"
                        >
                            <FiArrowLeft className="mr-2" /> হোমপেজে ফিরুন
                        </Link>
                        
                        <button
                            onClick={() => setIsFormOpen(true)}
                            className="inline-flex items-center text-sm font-semibold bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white px-5 py-2.5 rounded-xl shadow-lg shadow-red-950 transition-all duration-200 hover:scale-[1.02]"
                        >
                            <FiPlusCircle className="mr-2 text-lg" /> ব্যথা বিশেষজ্ঞ / পেইন ক্লিনিক যুক্ত করুন
                        </button>
                    </div>

                    <div className="text-center max-w-3xl mx-auto">
                        <div className="inline-flex items-center justify-center p-3 bg-red-900/40 rounded-2xl border border-red-700/40 text-red-400 mb-4 shadow-inner">
                            <FiActivity className="text-3xl text-red-400" />
                        </div>
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
                            দিনাজপুর <span className="bg-clip-text text-transparent bg-gradient-to-r from-red-400 via-rose-300 to-red-200">ব্যথা বিশেষজ্ঞ & পেইন কেয়ার</span> ডিরেক্টরি
                        </h1>
                        <p className="text-slate-300 text-base sm:text-lg">
                            অপারেশন ছাড়া সি-আরম ইন্টারভেনশনাল ব্যথা বিশেষজ্ঞ, কোমর ও ঘাড় ব্যথা, হাঁটু ব্যথার পিআরপি ইনজেকশন এবং ক্যানসার পেইন রিহ্যাব ক্লিনিকসমূহ।
                        </p>
                    </div>
                </div>
            </div>

            {/* Filter & Search Bar Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
                <div className="bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-2xl shadow-black/50">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {/* Search Input */}
                        <div className="relative">
                            <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-lg" />
                            <input
                                type="text"
                                placeholder="নাম, ডিগ্রি বা সেবা দিয়ে খুঁজুন..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 text-sm transition-all"
                            />
                        </div>

                        {/* Upazila Selector */}
                        <div className="relative">
                            <FiMapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-lg" />
                            <select
                                value={selectedUpazila}
                                onChange={(e) => setSelectedUpazila(e.target.value)}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-slate-200 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 text-sm transition-all appearance-none cursor-pointer"
                            >
                                {UPAZILAS.map((upz) => (
                                    <option key={upz} value={upz} className="bg-slate-900 text-slate-200">
                                        {upz}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Category Selector Dropdown */}
                        <div className="relative">
                            <FiShield className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-lg" />
                            <select
                                value={selectedCategory}
                                onChange={(e) => setSelectedCategory(e.target.value)}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-slate-200 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 text-sm transition-all appearance-none cursor-pointer"
                            >
                                {PAIN_CATEGORIES.map((cat) => (
                                    <option key={cat} value={cat} className="bg-slate-900 text-slate-200">
                                        {cat}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Category Filter Pills */}
                    <div className="flex items-center gap-2 mt-4 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-slate-800">
                        {PAIN_CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                                    selectedCategory === cat
                                        ? 'bg-red-600 text-white shadow-md shadow-red-950'
                                        : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white'
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Results Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
                <div className="flex items-center justify-between mb-6">
                    <p className="text-slate-400 text-sm">
                        মোট প্রদর্শিত ব্যথা সেবা: <span className="text-red-400 font-bold">{filteredSpecialists.length}</span> টি
                    </p>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                            <div key={i} className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 animate-pulse h-64">
                                <div className="flex items-center space-x-4">
                                    <div className="w-16 h-16 bg-slate-800 rounded-xl"></div>
                                    <div className="flex-1 space-y-2">
                                        <div className="h-4 bg-slate-800 rounded w-3/4"></div>
                                        <div className="h-3 bg-slate-800 rounded w-1/2"></div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : filteredSpecialists.length === 0 ? (
                    <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-12 text-center max-w-md mx-auto my-12">
                        <FiActivity className="text-4xl text-slate-600 mx-auto mb-3" />
                        <h3 className="text-lg font-bold text-slate-300 mb-1">কোনো ব্যথা সেবা খুঁজে পাওয়া যায়নি</h3>
                        <p className="text-slate-500 text-sm mb-4">অনুগ্রহ করে আপনার অনুসন্ধানের ফিল্টার পরিবর্তন করে পুনরায় চেষ্টা করুন।</p>
                        <button
                            onClick={() => { setSearchTerm(''); setSelectedUpazila('সকল উপজেলা'); setSelectedCategory('সকল ব্যথা সেবা'); }}
                            className="text-xs bg-red-950 text-red-400 border border-red-800 px-4 py-2 rounded-lg hover:bg-red-900 transition-colors"
                        >
                            ফিল্টার রিসেট করুন
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredSpecialists.map((item) => (
                            <div
                                key={item._id || item.id}
                                className="bg-slate-900/90 border border-slate-800/80 hover:border-red-500/50 rounded-2xl p-5 shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group"
                            >
                                <div>
                                    {/* Header & Avatar */}
                                    <div className="flex items-start gap-4 mb-4">
                                        <img
                                            src={item.photo || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80'}
                                            alt={item.name}
                                            className="w-16 h-16 rounded-xl object-cover border border-red-700/50 bg-slate-950 flex-shrink-0"
                                        />
                                        <div className="overflow-hidden">
                                            <div className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-red-950 text-red-300 border border-red-800/60 mb-1">
                                                {item.serviceType}
                                            </div>
                                            <h3 className="text-base font-bold text-slate-100 group-hover:text-red-400 transition-colors truncate">
                                                {item.name}
                                            </h3>
                                            <p className="text-xs text-slate-400 line-clamp-1">{item.degrees}</p>
                                        </div>
                                    </div>

                                    {/* Info Pills */}
                                    <div className="space-y-2 text-xs text-slate-300 mb-4 bg-slate-950/60 p-3 rounded-xl border border-slate-800/50">
                                        {item.hospitalAffiliation && (
                                            <p className="line-clamp-1">
                                                <span className="text-slate-400">কর্মস্থল:</span> {item.hospitalAffiliation}
                                            </p>
                                        )}
                                        <div className="flex items-center justify-between">
                                            <span className="flex items-center text-slate-400">
                                                <FiMapPin className="mr-1 text-red-400" /> {item.upazila}
                                            </span>
                                            {item.experienceYears && (
                                                <span className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded text-[11px]">
                                                    অভিজ্ঞতা: {item.experienceYears} বছর
                                                </span>
                                            )}
                                        </div>
                                        <div className="flex items-center justify-between pt-1 border-t border-slate-800/60">
                                            <span className="flex items-center text-slate-300 font-semibold">
                                                <FiDollarSign className="text-red-400" /> ফি: ৳{item.visitingFee}
                                            </span>
                                            <span className="flex items-center text-slate-400 text-[11px]">
                                                <FiClock className="mr-1 text-red-400" /> {item.chamberTime}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Specialties tags */}
                                    {item.specialties && item.specialties.length > 0 && (
                                        <div className="mb-4">
                                            <p className="text-[11px] font-semibold text-slate-400 mb-1.5">বিশেষায়িত সেবাসমূহ:</p>
                                            <div className="flex flex-wrap gap-1.5">
                                                {item.specialties.slice(0, 3).map((spec, idx) => (
                                                    <span
                                                        key={idx}
                                                        className="text-[11px] bg-slate-800/90 text-red-300 px-2 py-0.5 rounded border border-slate-700/60 truncate max-w-full"
                                                    >
                                                        ✓ {spec}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Action Buttons */}
                                <div className="pt-3 border-t border-slate-800 flex items-center gap-2">
                                    <button
                                        onClick={() => setSelectedSpecialist(item)}
                                        className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold py-2.5 px-3 rounded-xl transition-all text-center border border-slate-700/50"
                                    >
                                        বিস্তারিত দেখুন
                                    </button>
                                    <a
                                        href={`tel:${item.phone}`}
                                        className="flex-1 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white text-xs font-semibold py-2.5 px-3 rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-md shadow-red-950"
                                    >
                                        <FiPhone className="text-xs" /> কল করুন
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Modals */}
            {selectedSpecialist && (
                <PainMedicineDetailModal
                    specialist={selectedSpecialist}
                    onClose={() => setSelectedSpecialist(null)}
                />
            )}

            {isFormOpen && (
                <PainMedicineFormModal
                    isOpen={isFormOpen}
                    onClose={() => setIsFormOpen(false)}
                    onSuccess={() => {
                        setIsFormOpen(false);
                        // Refresh data after addition
                        fetch('http://localhost:5000/api/pain-medicine')
                            .then(res => res.json())
                            .then(data => {
                                if (data.success && data.data && data.data.length > 0) {
                                    setSpecialists(data.data);
                                }
                            })
                            .catch(err => console.error(err));
                    }}
                />
            )}
        </div>
    );
}
