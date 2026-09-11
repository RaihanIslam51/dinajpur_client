'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    FiSearch, FiMapPin, FiPhone, FiCheckCircle, 
    FiPlusCircle, FiArrowLeft, FiDollarSign, FiShield, FiClock, FiActivity
} from 'react-icons/fi';
import OrthopedicsFormModal from '../../../src/features/orthopedics/components/OrthopedicsFormModal';
import OrthopedicsDetailModal from '../../../src/features/orthopedics/components/OrthopedicsDetailModal';

const UPAZILAS = [
    'সকল উপজেলা', 'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const ORTHOPEDICS_CATEGORIES = [
    'সকল অর্থোপেডিক সেবা',
    'অর্থোপেডিক & ট্রমা সার্জন',
    'ট্রমা, হাড় ভাঙা & ইমার্জেন্সি কেয়ার',
    'জয়েন্ট রিপ্লেসমেন্ট & অর্থোপেডিক সার্জারি',
    'স্পাইন (Spine Surgery) & বাত-ব্যথা বিশেষজ্ঞ',
    'স্পোর্টস ইনজুরি & আর্থ্রোস্কোপিক সার্জারি',
    'বাত-ব্যথা & ফিজিওথেরাপি রিহ্যাব সেন্টার',
    'শিশু অর্থোপেডিক (Child Bone Specialist)'
];

const FALLBACK_ORTHOPEDICS_DATA = [
    {
        id: 'ortho_1001',
        name: 'ডাঃ প্রফেসর মোঃ শফিকুল ইসলাম (অর্থোপেডিক বিশেষজ্ঞ)',
        degrees: 'MBBS, MS (Orthopedics - BSMMU), D-Ortho, Fellow (Spine & Joint Replacement - India)',
        hospitalAffiliation: 'প্রফেসর & বিভাগীয় প্রধান (অর্থোপেডিক বিভাগ), দিনাজপুর এম আব্দুর রহিম মেডিকেল কলেজ',
        phone: '01715-998877',
        alternatePhone: '01818-445566',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'অর্থোপেডিক & ট্রমা সার্জন',
        experienceYears: 23,
        specialties: [
            'হাঁটু ও নিতম্ব (Knee & Hip Replacement) কৃত্রিম হাড় প্রতিস্থাপন সার্জারি',
            'ভাঙা হাড়ের জটিল প্লাস্টার, রড ও প্লেট ফিক্সেশন (Trauma Surgery)',
            'মেরুদণ্ডে ব্যথা, বাত-ব্যথা (Arthritis) ও ডিস্ক প্রোল্যাপ্স (PLID) চিকিৎসা'
        ],
        visitingFee: 900,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:৩০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'মেডিক্যাল মোড়, দিনাজপুর হাড়-জোড় & স্পাইন কেয়ার (৩য় তলা), দিনাজপুর সদর',
        isAvailable: true,
        description: '২৩ বছরের অভিজ্ঞ প্রখ্যাত অর্থোপেডিক ও ট্রমা সার্জন। হাড় ভাঙা, বাত-ব্যথা ও জয়েন্ট রিপ্লেসমেন্ট সার্জারিতে দিনাজপুরের শীর্ষ বিশেষজ্ঞ।',
        workSampleImages: [
            'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80'
        ],
        status: 'approved'
    },
    {
        id: 'ortho_1002',
        name: 'দিনাজপুর ট্রমা 24/7 & ডিজিটাল এক্স-রে হাড় সেন্টার',
        degrees: 'জরুরি হাড় ভাঙা ফিক্সেশন, ডিজিটাল এক্স-রে & প্লাস্টার কাস্ট ল্যাব',
        hospitalAffiliation: 'দিনাজপুর অর্থোপেডিক ইনস্টিটিউট & রিহ্যাব',
        phone: '01739-887766',
        alternatePhone: '01919-554433',
        photo: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ট্রমা, হাড় ভাঙা & ইমার্জেন্সি কেয়ার',
        experienceYears: 16,
        specialties: [
            '২৪ ঘণ্টা এক্সিডেন্ট বা আঘাতপ্রাপ্ত হাড়ের জরুরি প্লাস্টার ও ব্যান্ডেজ',
            'ডিজিটাল কম্পিউটারাইজড হাই-রেজুলেশন বোন এক্স-রে (High-Res X-Ray)',
            'প্লাস্টার কাটা ও ফিজিওথেরাপি গাইডেন্স'
        ],
        visitingFee: 700,
        chamberTime: '২৪ ঘণ্টা খোলা (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'জেল রোড, ট্রমা টাওয়ার, দিনাজপুর সদর',
        isAvailable: true,
        description: '২৪ ঘণ্টা যেকোনো হাড় ভাঙা ও দুর্ঘটনাজনিত আঘাতের তাত্ক্ষণিক এক্স-রে, প্লাস্টার ও সার্জারি সাপোর্ট সেন্টার।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'ortho_1003',
        name: 'ডাঃ মোসাম্মৎ শারমিন সুলতানা (স্পাইন & অর্থোপেডিক সার্জন)',
        degrees: 'MBBS, MS (Orthopedic Surgery), Fellowship in Pediatric Orthopedics',
        hospitalAffiliation: 'সহযোগী অধ্যাপক (অর্থোপেডিকস), এম আব্দুর রহিম মেডিকেল কলেজ',
        phone: '01831-998877',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1594824813571-24a69c100d37?auto=format&fit=crop&w=600&q=80',
        serviceType: 'স্পাইন (Spine Surgery) & বাত-ব্যথা বিশেষজ্ঞ',
        experienceYears: 15,
        specialties: [
            'কোমর ও ঘাড় ব্যথার মাইক্রো-স্পাইন সার্জারি ও ফিজিওথেরাপি',
            'শিশুদের জন্মগত হাড় বাঁকা (Clubfoot) ও হাড়ের ত্রুটি সংশোধন',
            'অস্টিওপোরোসিস (হাড় ক্ষয়) ও রিউমাটয়েড আথ্রাইটিস ব্যবস্থাপনা'
        ],
        visitingFee: 800,
        chamberTime: 'বিকাল ৪:৩০ - রাত ৮:০০ (বৃহস্পতিবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'পাহাড়পুর, স্পাইন & বোন কেয়ার চেম্বার, দিনাজপুর সদর',
        isAvailable: true,
        description: 'মেরুদণ্ডের ডিস্ক প্রোল্যাপ্স ও শিশুদের হাড়ের জটিল রোগের চিকিৎসায় অভিজ্ঞ নারী অর্থোপেডিক বিশেষজ্ঞ।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'ortho_1004',
        name: 'ডাঃ কামরুল হাসান (আর্থ্রোস্কোপি & স্পোর্টস ইনজুরি বিশেষজ্ঞ)',
        degrees: 'MBBS, D-Ortho (DU), Fellowship in Arthroscopy & Sports Medicine (Thailand)',
        hospitalAffiliation: 'কনসালটেন্ট (অর্থোপেডিকস), জেনারেল হাসপাতাল, দিনাজপুর',
        phone: '01712-443322',
        alternatePhone: '01912-778899',
        photo: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80',
        serviceType: 'স্পোর্টস ইনজুরি & আর্থ্রোস্কোপিক সার্জারি',
        experienceYears: 13,
        specialties: [
            'খেলোয়াড়দের হাঁটুর লিগামেন্ট ছেঁড়া (ACL / PCL Tear) কি-হোল সার্জারি',
            'কাঁধ সরে যাওয়া (Shoulder Dislocation) ও লিগামেন্ট পুনর্গঠন',
            'আর্থ্রোস্কোপিক উপায়ে জয়েন্ট ক্লিনিং'
        ],
        visitingFee: 800,
        chamberTime: 'বিকাল ৩:৩০ - সন্ধ্যা ৭:৩০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'বীরগঞ্জ',
        address: 'বীরগঞ্জ বাসস্ট্যান্ড, অর্থো কেয়ার পয়েন্ট, বীরগঞ্জ, দিনাজপুর',
        isAvailable: true,
        description: 'খেলাধুলা ও দুর্ঘটনায় লিগামেন্ট আঘাতপ্রাপ্তদের আধুনিক কি-হোল আর্থ্রোস্কোপিক সার্জারিতে দক্ষ বিশেষজ্ঞ।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'ortho_1005',
        name: 'দিনাজপুর বোন ডেনসিটোমেট্রি & বাত রোগ ক্লিনিক',
        degrees: 'DEXA বোন ডেনসিটি টেস্ট, রিউমাটোলজি & জয়েন্ট কেয়ার সেন্টার',
        hospitalAffiliation: 'দিনাজপুর অস্টিওপোরোসিস এন্ড বোন রিসার্চ ইন্সটিটিউট',
        phone: '01755-667788',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
        serviceType: 'বাত-ব্যথা & ফিজিওথেরাপি রিহ্যাব সেন্টার',
        experienceYears: 14,
        specialties: [
            'হাড়ের ঘনত্ব (DEXA Scan) মেপে অস্টিওপোরোসিস নির্ণয়',
            'গেঁটে বাত, ইউরিক এসিড বৃদ্ধি ও ক্রনিক হাড় ক্ষয় চিকিৎসা',
            'ইলেকট্রো-থেরাপি, লেজার থেরাপি & স্পাইনাল ড্র্যাকশন'
        ],
        visitingFee: 650,
        chamberTime: 'বিকাল ৫:০০ - রাত ৯:০০ (রবিবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'পার্বতীপুর',
        address: 'নতুন বাজার, বোন কেয়ার প্লাজা, পার্বতীপুর, দিনাজপুর',
        isAvailable: true,
        description: 'বয়স্কদের হাড় ক্ষয় প্রতিরোধ ও ক্রনিক বাত ব্যথার সর্বাধুনিক ফিজিওথেরাপি ও ডায়াগনস্টিক কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'ortho_1006',
        name: 'ডাঃ মোসাম্মৎ পারভীন আক্তার (পিডিয়াট্রিক অর্থোপেডিকস)',
        degrees: 'MBBS, MS (Orthopedics), Training in Child Bone Deformity Repair',
        hospitalAffiliation: 'সহযোগী অধ্যাপক (শিশু অর্থোপেডিক বিভাগ), এম আব্দুর রহিম মেডিকেল কলেজ',
        phone: '01822-445566',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80',
        serviceType: 'শিশু অর্থোপেডিক (Child Bone Specialist)',
        experienceYears: 12,
        specialties: [
            'শিশুদের বাঁকা পা (Knock Knees / Bow Legs) সোজা করার চিকিৎসা',
            'হাড়ের রিকেটস রোগ ও ভিটামিন-ডি এর ঘাটতিজনিত হাড়ের সমস্যা',
            'শিশুদের জন্মগত হাড় ভাঙা ও ডিসলোকেশন'
        ],
        visitingFee: 700,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:০০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'ফুলবাড়ী',
        address: 'ফুলবাড়ী নিমতলা মোড়, চাইল্ড বোন কেয়ার, ফুলবাড়ী, দিনাজপুর',
        isAvailable: true,
        description: 'নবজাতক ও শিশুদের হাড়ের জটিলতা, হাড়ের বৃদ্ধি সমস্যা ও বাঁকা পায়ের চিকিৎসায় প্রখ্যাত শিশু অর্থোপেডিক।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'ortho_1007',
        name: 'ডাঃ মোঃ আতিকুর রহমান (হাড়-জোড় ও ফ্র্যাকচার বিশেষজ্ঞ)',
        degrees: 'MBBS, D-Ortho (BSMMU), FCPS (Surgery)',
        hospitalAffiliation: 'সিনিয়র কনসালটেন্ট (অর্থোপেডিকস), দিনাজপুর এম আব্দুর রহিম মেডিকেল কলেজ',
        phone: '01744-112233',
        alternatePhone: '01944-778899',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'অর্থোপেডিক & ট্রমা সার্জন',
        experienceYears: 18,
        specialties: [
            'হাত, পা ও কাঁধের জটিল হাড় ভাঙা অপারেশন (ILIZAROV Technique)',
            'হাড় না জোড়া লাগা (Non-union Bone Fracture) সংশোধন',
            'টেন্ডন ও নার্ভ ইনজুরি মেলামোরাম'
        ],
        visitingFee: 800,
        chamberTime: 'বিকাল ৪:৩০ - রাত ৮:৩০ (বৃহস্পতিবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'হাসপাতাল রোড, অর্থো প্লাজা, দিনাজপুর সদর',
        isAvailable: true,
        description: 'জটিল হাড় ভাঙা ও এলিজারভ পদ্ধতিতে দীর্ঘমেয়াদী হাড় জোড়া লাগানোর অভিজ্ঞ ট্রমা বিশেষজ্ঞ।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'ortho_1008',
        name: 'নবাবগঞ্জ আর্থ্রাইটিস & স্পাইন কেয়ার সেন্টার',
        degrees: 'বাত-ব্যথা, প্যারালাইসিস ও হাড় ক্ষয় আধুনিক ফিজিওথেরাপি ল্যাব',
        hospitalAffiliation: 'নবাবগঞ্জ সেন্ট্রাল বোন কেয়ার',
        phone: '01788-223344',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
        serviceType: 'বাত-ব্যথা & ফিজিওথেরাপি রিহ্যাব সেন্টার',
        experienceYears: 9,
        specialties: [
            'ঘাড়, কোমর ও হাঁটুর ক্ষয়জনিত বাত ব্যথার বৈজ্ঞানিক ফিজিওথেরাপি',
            'স্ট্রোক পরবর্তী অবশ অঙ্গ-প্রত্যঙ্গের হাড় রিহ্যাবিলিটেশন',
            'মেডিকেল আকুপাংচার & আল্ট্রাসাউন্ড থেরাপি'
        ],
        visitingFee: 500,
        chamberTime: 'সকাল ৯:০০ - সন্ধ্যা ৬:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'নবাবগঞ্জ',
        address: 'নবাবগঞ্জ বাজার রোড, অর্থো পয়েন্ট, নবাবগঞ্জ, দিনাজপুর',
        isAvailable: true,
        description: 'নবাবগঞ্জ অঞ্চলের বাত-ব্যথায় কষ্ট পাওয়া রোগীদের জন্য আধুনিক ফিজিওথেরাপি ও হাড় কেয়ার চিকিৎসাকেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'ortho_1009',
        name: 'বোচাগঞ্জ ট্রমা & ডিজিটাল প্লাস্টার সেন্টার',
        degrees: 'হাড় ভাঙা শনাক্তকরণ, প্লাস্টার & ফিজিওথেরাপি চেম্বার',
        hospitalAffiliation: 'সেতাবগঞ্জ হেলথ কমপ্লেক্স রোড',
        phone: '01811-334455',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ট্রমা, হাড় ভাঙা & ইমার্জেন্সি কেয়ার',
        experienceYears: 11,
        specialties: [
            'হালকা ও ওয়াটারপ্রুফ ফাইবারগ্লাস প্লাস্টার (Fiberglass Cast)',
            'মচকানো (Sprain) ও পেশির টানে বিশেষ ব্যান্ডেজ গাইড',
            'হাড় ভাঙা পরবর্তী জয়েন্ট মুভমেন্ট ট্রেনিং'
        ],
        visitingFee: 500,
        chamberTime: 'বিকাল ৩:০০ - রাত ৭:৩০ (রবিবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'বোচাগঞ্জ',
        address: 'সেতাবগঞ্জ বড় মাঠ সংলগ্ন, বোন চেম্বার, বোচাগঞ্জ, দিনাজপুর',
        isAvailable: true,
        description: 'জরুরি আঘাত ও হাড় ভাঙায় ফাইবারগ্লাস প্লাস্টার এবং দ্রুত সুস্থতার নির্ভরযোগ্য কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'ortho_1010',
        name: 'বিরামপুর অর্থোপেডিক & জয়েন্ট রিপ্লেসমেন্ট কেয়ার',
        degrees: 'হাড়-জোড় রিপ্লেসমেন্ট, ট্রমা সার্জারি & ফিজিওথেরাপি সেন্টার',
        hospitalAffiliation: 'বিরামপুর মডেল অর্থোপেডিক ক্লিনিক',
        phone: '01719-334455',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1594824813571-24a69c100d37?auto=format&fit=crop&w=600&q=80',
        serviceType: 'জয়েন্ট রিপ্লেসমেন্ট & অর্থোপেডিক সার্জারি',
        experienceYears: 14,
        specialties: [
            'বয়স্ক রোগীদের নিতম্ব হাড় ভাঙার প্রস্থেটিক রিপ্লেসমেন্ট',
            'হাঁটুর হাড় ক্ষয়জনিত প্রচণ্ড ব্যথায় কাস্টমাইজড ইনজেকশন',
            'মেরুদণ্ডে ব্যথার ইনভেসিভ ব্লক ইনজেকশন'
        ],
        visitingFee: 650,
        chamberTime: 'সকাল ১০:০০ - বিকাল ৫:০০ (বৃহস্পতিবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'বিরামপুর',
        address: 'বিরামপুর বাসস্ট্যান্ড রোড, কেয়ার ভবন, বিরামপুর, দিনাজপুর',
        isAvailable: true,
        description: 'দক্ষিণাঞ্চলের বয়স্ক ও আঘাতপ্রাপ্ত রোগীদের হাড়-জোড় অস্ত্রোপচার ও চিকিৎসায় অভিজ্ঞ কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'ortho_1011',
        name: 'চিরিরবন্দর ট্রমা & ফিজিওথেরাপি প্লাজা',
        degrees: 'ইমার্জেন্সি হাড় ফিক্সেশন & স্পাইন রিহ্যাব ল্যাব',
        hospitalAffiliation: 'চিরিরবন্দর মডেল অর্থো কেয়ার',
        phone: '01855-778899',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80',
        serviceType: 'বাত-ব্যথা & ফিজিওথেরাপি রিহ্যাব সেন্টার',
        experienceYears: 8,
        specialties: [
            'পেশি ফাইবার ইনজুরি ও কাঁধ জমা (Frozen Shoulder) থেরাপি',
            'ডিস্ক প্রোল্যাপ্সের ট্রাকশন থেরাপি',
            'দুর্ঘটনার পর দ্রুত স্বাভাবিক হাঁটার ট্রেইনিং'
        ],
        visitingFee: 500,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:০০ (সোম ও শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'চিরিরবন্দর',
        address: 'চিরিরবন্দর রেলগেট মোড়, অর্থো প্লাজা, চিরিরবন্দর, দিনাজপুর',
        isAvailable: true,
        description: 'হাড় ভাঙা পরবর্তী জটিলতা ও বাত-ব্যথায় আধুনিক ফিজিওথেরাপি ও হাড় সেবা কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    }
];

export default function OrthopedicsPublicPage() {
    const [specialists, setSpecialists] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedUpazila, setSelectedUpazila] = useState('সকল উপজেলা');
    const [selectedCategory, setSelectedCategory] = useState('সকল অর্থোপেডিক সেবা');
    const [selectedSpecialist, setSelectedSpecialist] = useState(null);
    const [isFormOpen, setIsFormOpen] = useState(false);

    useEffect(() => {
        const fetchSpecialists = async () => {
            try {
                const res = await fetch('http://localhost:5000/api/orthopedics');
                const data = await res.json();
                if (data.success && data.data && data.data.length > 0) {
                    setSpecialists(data.data);
                } else {
                    setSpecialists(FALLBACK_ORTHOPEDICS_DATA);
                }
            } catch (err) {
                console.error('Error fetching orthopedics services:', err);
                setSpecialists(FALLBACK_ORTHOPEDICS_DATA);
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
        const matchesCategory = selectedCategory === 'সকল অর্থোপেডিক সেবা' || item.serviceType === selectedCategory;

        return matchesSearch && matchesUpazila && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
            {/* Header Banner */}
            <div className="relative bg-gradient-to-r from-amber-950 via-orange-950 to-slate-900 border-b border-amber-800/40 pt-10 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#d97706_1px,transparent_1px)] [background-size:16px_16px]"></div>
                
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                        <Link 
                            href="/" 
                            className="inline-flex items-center text-sm font-medium text-amber-400 hover:text-amber-300 transition-colors bg-amber-950/60 border border-amber-800/50 px-3 py-1.5 rounded-lg"
                        >
                            <FiArrowLeft className="mr-2" /> হোমপেজে ফিরুন
                        </Link>
                        
                        <button
                            onClick={() => setIsFormOpen(true)}
                            className="inline-flex items-center text-sm font-semibold bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white px-5 py-2.5 rounded-xl shadow-lg shadow-amber-950 transition-all duration-200 hover:scale-[1.02]"
                        >
                            <FiPlusCircle className="mr-2 text-lg" /> অর্থোপেডিক ডক্টর / ট্রমা সেন্টার যুক্ত করুন
                        </button>
                    </div>

                    <div className="text-center max-w-3xl mx-auto">
                        <div className="inline-flex items-center justify-center p-3 bg-amber-900/40 rounded-2xl border border-amber-700/40 text-amber-400 mb-4 shadow-inner">
                            <FiActivity className="text-3xl text-amber-400" />
                        </div>
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
                            দিনাজপুর <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-400 via-orange-300 to-amber-200">অর্থোপেডিক & হাড়-জোড় সেবা</span> ডিরেক্টরি
                        </h1>
                        <p className="text-slate-300 text-base sm:text-lg">
                            হাড় ভাঙা ট্রমা সার্জন, জয়েন্ট রিপ্লেসমেন্ট, স্পাইন ও মেরুদণ্ড বিশেষজ্ঞ, স্পোর্টস ইনজুরি এবং বাত-ব্যথা ফিজিওথেরাপি সেন্টারসমূহের তালিকা।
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
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 text-sm transition-all"
                            />
                        </div>

                        {/* Upazila Selector */}
                        <div className="relative">
                            <FiMapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-lg" />
                            <select
                                value={selectedUpazila}
                                onChange={(e) => setSelectedUpazila(e.target.value)}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-slate-200 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 text-sm transition-all appearance-none cursor-pointer"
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
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-slate-200 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 text-sm transition-all appearance-none cursor-pointer"
                            >
                                {ORTHOPEDICS_CATEGORIES.map((cat) => (
                                    <option key={cat} value={cat} className="bg-slate-900 text-slate-200">
                                        {cat}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Category Filter Pills */}
                    <div className="flex items-center gap-2 mt-4 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-slate-800">
                        {ORTHOPEDICS_CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                                    selectedCategory === cat
                                        ? 'bg-amber-600 text-white shadow-md shadow-amber-950'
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
                        মোট প্রদর্শিত অর্থোপেডিক সেবা: <span className="text-amber-400 font-bold">{filteredSpecialists.length}</span> টি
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
                        <h3 className="text-lg font-bold text-slate-300 mb-1">কোনো অর্থোপেডিক সেবা খুঁজে পাওয়া যায়নি</h3>
                        <p className="text-slate-500 text-sm mb-4">অনুগ্রহ করে আপনার অনুসন্ধানের ফিল্টার পরিবর্তন করে পুনরায় চেষ্টা করুন।</p>
                        <button
                            onClick={() => { setSearchTerm(''); setSelectedUpazila('সকল উপজেলা'); setSelectedCategory('সকল অর্থোপেডিক সেবা'); }}
                            className="text-xs bg-amber-950 text-amber-400 border border-amber-800 px-4 py-2 rounded-lg hover:bg-amber-900 transition-colors"
                        >
                            ফিল্টার রিসেট করুন
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredSpecialists.map((item) => (
                            <div
                                key={item._id || item.id}
                                className="bg-slate-900/90 border border-slate-800/80 hover:border-amber-500/50 rounded-2xl p-5 shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group"
                            >
                                <div>
                                    {/* Header & Avatar */}
                                    <div className="flex items-start gap-4 mb-4">
                                        <img
                                            src={item.photo || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80'}
                                            alt={item.name}
                                            className="w-16 h-16 rounded-xl object-cover border border-amber-700/50 bg-slate-950 flex-shrink-0"
                                        />
                                        <div className="overflow-hidden">
                                            <div className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-950 text-amber-300 border border-amber-800/60 mb-1">
                                                {item.serviceType}
                                            </div>
                                            <h3 className="text-base font-bold text-slate-100 group-hover:text-amber-400 transition-colors truncate">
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
                                                <FiMapPin className="mr-1 text-amber-400" /> {item.upazila}
                                            </span>
                                            {item.experienceYears && (
                                                <span className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded text-[11px]">
                                                    অভিজ্ঞতা: {item.experienceYears} বছর
                                                </span>
                                            )}
                                        </div>
                                        <div className="flex items-center justify-between pt-1 border-t border-slate-800/60">
                                            <span className="flex items-center text-slate-300 font-semibold">
                                                <FiDollarSign className="text-amber-400" /> ফি: ৳{item.visitingFee}
                                            </span>
                                            <span className="flex items-center text-slate-400 text-[11px]">
                                                <FiClock className="mr-1 text-amber-400" /> {item.chamberTime}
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
                                                        className="text-[11px] bg-slate-800/90 text-amber-300 px-2 py-0.5 rounded border border-slate-700/60 truncate max-w-full"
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
                                        className="flex-1 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white text-xs font-semibold py-2.5 px-3 rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-md shadow-amber-950"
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
                <OrthopedicsDetailModal
                    specialist={selectedSpecialist}
                    onClose={() => setSelectedSpecialist(null)}
                />
            )}

            {isFormOpen && (
                <OrthopedicsFormModal
                    isOpen={isFormOpen}
                    onClose={() => setIsFormOpen(false)}
                    onSuccess={() => {
                        setIsFormOpen(false);
                        // Refresh data after addition
                        fetch('http://localhost:5000/api/orthopedics')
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
