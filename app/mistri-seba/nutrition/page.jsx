'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    FiSearch, FiMapPin, FiPhone, FiCheckCircle, 
    FiPlusCircle, FiArrowLeft, FiDollarSign, FiShield, FiClock, FiActivity
} from 'react-icons/fi';
import NutritionFormModal from '../../../src/features/nutrition/components/NutritionFormModal';
import NutritionDetailModal from '../../../src/features/nutrition/components/NutritionDetailModal';

const UPAZILAS = [
    'সকল উপজেলা', 'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const NUTRITION_CATEGORIES = [
    'সকল পুষ্টি & ডায়েট সেবা',
    'ক্লিনিক্যাল নিউট্রিশনিস্ট & ডায়েটিশিয়ান',
    'ওজন নিয়ন্ত্রণ (Weight Loss & Gain) বিশেষজ্ঞ',
    'ডায়াবেটিস & কিডনি রোগীদের নিউট্রিশন কেয়ার',
    'শিশু ও গর্ভবতী মায়েদের নিউট্রিশনাল কাউন্সিলিং',
    'মেটাবলিক ও ফ্যাটি লিভার ডায়েট ক্লিনিক'
];

const FALLBACK_NUTRITION_DATA = [
    {
        id: 'nut_1001',
        name: 'ডাঃ ফারহানা ইয়াসমিন (প্রধান পুষ্টিবিদ)',
        degrees: 'BSc & MSc in Food & Nutrition (DU), PGD (Clinical Nutrition - India), RD',
        hospitalAffiliation: 'সিনিয়র নিউট্রিশনিস্ট & ডায়েট কনসালটেন্ট, দিনাজপুর এম আব্দুর রহিম মেডিকেল কলেজ হাসপাতাল',
        phone: '01715-443322',
        alternatePhone: '01818-778899',
        photo: 'https://images.unsplash.com/photo-1594824813571-24a69c100d37?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ক্লিনিক্যাল নিউট্রিশনিস্ট & ডায়েটিশিয়ান',
        experienceYears: 14,
        specialties: [
            'ডায়াবেটিস ও থাইরয়েড রোগীদের বৈজ্ঞানিক ক্যালরি চার্ট নির্ধারণ',
            'ওজন নিয়ন্ত্রণ (Weight Loss & Weight Gain) কাস্টমাইজড প্ল্যান',
            'উচ্চ রক্তচাপ, কোলেস্টেরল ও হৃদরোগীদের স্পেশালাইজড ডায়েট'
        ],
        visitingFee: 700,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:০০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'মেডিক্যাল মোড়, দিনাজপুর ডায়েট & কেয়ার সেন্টার (২য় তলা), দিনাজপুর সদর',
        isAvailable: true,
        description: '১৪ বছরের অভিজ্ঞ সিনিয়র ক্লিনিক্যাল পুষ্টিবিদ। ডায়াবেটিস, স্থূলতা ও জটিল রোগীদের বিজ্ঞানসম্মত খাবার তালিকার বিশ্বস্ত ঠিকানা।',
        workSampleImages: [
            'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=600&q=80'
        ],
        status: 'approved'
    },
    {
        id: 'nut_1002',
        name: 'দিনাজপুর মেটাবলিক ডায়েট & ওয়েট লস ক্লিনিক',
        degrees: 'অ্যাডভান্সড কিটো, ইন্টারমিটেন্ট ফাস্টিং & মেটাবলিক ব্যালেন্স সেন্টার',
        hospitalAffiliation: 'দিনাজপুর ওয়েলনেস অ্যান্ড কেয়ার ইন্সটিটিউট',
        phone: '01739-112233',
        alternatePhone: '01919-887766',
        photo: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ওজন নিয়ন্ত্রণ (Weight Loss & Gain) বিশেষজ্ঞ',
        experienceYears: 11,
        specialties: [
            'দ্রুত ও সুস্থ উপায়ে পেটের চর্বি কমানোর স্পেশাল প্রোগ্রাম',
            'বডি মাস ইনডেক্স (BMI) & বডি ফ্যাট অ্যানালাইসিস',
            'কৃশ বা কম ওজনের ব্যক্তিদের মাংসপেশি বৃদ্ধির প্রোটিন চার্ট'
        ],
        visitingFee: 600,
        chamberTime: 'সকাল ৯:০০ - রাত ৮:৩০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'স্টেশন রোড, ওয়েলনেস টাওয়ার (৩য় তলা), দিনাজপুর সদর',
        isAvailable: true,
        description: 'আধুনিক বডি কম্পোজিশন অ্যানালাইজার যন্ত্র ও বৈজ্ঞানিক ডায়েট চার্টের মাধ্যমে স্থূলতা ও ওজন নিয়ন্ত্রণের পূর্ণাঙ্গ সেন্টার।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'nut_1003',
        name: 'নিউট্রিশনিস্ট রোকসানা হাবিব (রেনাল ও কিটো ডায়েট স্পেশালিস্ট)',
        degrees: 'BSc (Nutrition, BAU), MSc (Clinical Dietetics), Specialist in Renal & Diabetic Diet',
        hospitalAffiliation: 'কনসালটেন্ট পুষ্টিবিদ, দিনাজপুর ডায়াবেটিক অ্যান্ড রেনাল কেয়ার',
        phone: '01831-445566',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ডায়াবেটিস & কিডনি রোগীদের নিউট্রিশন কেয়ার',
        experienceYears: 12,
        specialties: [
            'ক্রনিক কিডনি ডিজিজ (CKD) রোগীদের সোডিয়াম-পটাশিয়াম নিয়ন্ত্রিত চার্ট',
            'ডায়ালিসিস গ্রহণকারী ও কিডনি প্রতিস্থাপন রোগীর নিউট্রিশন সাপোর্ট',
            'ইনসুলিন রেজিস্ট্যান্স ও গর্ভকালীন ডায়াবেটিস (GDM) ডায়েট'
        ],
        visitingFee: 800,
        chamberTime: 'বিকাল ৪:৩০ - রাত ৮:০০ (বৃহস্পতিবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'পাহাড়পুর, কিডনি & নিউট্রিশন পয়েন্ট, দিনাজপুর সদর',
        isAvailable: true,
        description: 'কিডনি রোগী ও অনিয়ন্ত্রিত ডায়াবেটিসের রোগীদের খাদ্য তালিকা প্রণয়নে দিনাজপুরের অত্যন্ত অভিজ্ঞ পুষ্টি বিশেষজ্ঞ।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'nut_1004',
        name: 'ডাঃ মোসাম্মৎ তাসনিম আক্তার (মা ও শিশু পুষ্টিবিদ)',
        degrees: 'MBBS (RU), MSc in Maternal & Child Nutrition, Fellow (Public Health Nutrition)',
        hospitalAffiliation: 'শিশু ও মাতৃত্বকালীন পুষ্টি কনসালটেন্ট, জেনারেল হাসপাতাল, দিনাজপুর',
        phone: '01712-889900',
        alternatePhone: '01912-334455',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'শিশু ও গর্ভবতী মায়েদের নিউট্রিশনাল কাউন্সিলিং',
        experienceYears: 10,
        specialties: [
            'গর্ভবতী ও স্তন্যদায়ী মায়েদের গর্ভকালীন আয়রন ও ফলিক এসিড সমৃদ্ধ চার্ট',
            'অপুষ্টিতে ভোগা ও খাবারে অরুচিযুক্ত শিশুদের সুষম বৃদ্ধি ডায়েট',
            'অটিস্টিক ও বিশেষ চাহিদাসম্পন্ন শিশুদের পরিপূরক খাদ্য পরিকল্পনা'
        ],
        visitingFee: 600,
        chamberTime: 'বিকাল ৩:৩০ - সন্ধ্যা ৭:৩০ (শুক্রবার খোলা)',
        district: 'দিনাজপুর',
        upazila: 'বীরগঞ্জ',
        address: 'বীরগঞ্জ বাসস্ট্যান্ড, মা ও শিশু ডায়েট চেম্বার, বীরগঞ্জ, দিনাজপুর',
        isAvailable: true,
        description: 'মা ও শিশুর গর্ভকালীন থেকে শৈশবকাল পর্যন্ত সঠিক পুষ্টি ও খাদ্যাভ্যাস তৈরিতে অভিজ্ঞ নিউট্রিশনাল কাউন্সিলর।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'nut_1005',
        name: 'দিনাজপুর ফ্যাটি লিভার & মেটাবলিক কেয়ার',
        degrees: 'ফ্যাটি লিভার (NASH/NAFLD) ও ফ্যাটি প্যানক্রিয়াস ডায়াগনস্টিক ডায়েট সেন্টার',
        hospitalAffiliation: 'মেটাবলিক নিউট্রিশন একাডেমি',
        phone: '01755-998877',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
        serviceType: 'মেটাবলিক ও ফ্যাটি লিভার ডায়েট ক্লিনিক',
        experienceYears: 13,
        specialties: [
            'গ্রেড-১ ও গ্রেড-২ ফ্যাটি লিভার রিভার্সাল ডায়েট চার্ট',
            'হাইপারইউরিসেমিয়া (ইউরিক এসিড বৃদ্ধি) ও গেঁটে বাত খাদ্যাভ্যাস',
            'পিসিওএস (PCOS/PCOD) আক্রান্ত নারীদের হরমোনাল ভারসাম্য ডায়েট'
        ],
        visitingFee: 650,
        chamberTime: 'বিকাল ৫:০০ - রাত ৯:০০ (রবিবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'পার্বতীপুর',
        address: 'নতুন বাজার, মেটাবলিক হেলথ প্লাজা, পার্বতীপুর, দিনাজপুর',
        isAvailable: true,
        description: 'ফ্যাটি লিভার কমানো ও মেটাবলিক হরমোন সুষম রাখার জন্য আধুনিক বৈজ্ঞানিক ডায়েটের দিনাজপুর আঞ্চলিক কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'nut_1006',
        name: 'পুষ্টিবিদ তানভীর আহমেদ (স্পোর্টস & ওয়েলনেস নিউট্রিশনিস্ট)',
        degrees: 'BSc (Nutrition & Food Engineering), Certified Sports Nutritionist (ISSN)',
        hospitalAffiliation: 'কনসালটেন্ট, দিনাজপুর ফিটনেস & স্পোর্টস একাডেমি',
        phone: '01822-114433',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ওজন নিয়ন্ত্রণ (Weight Loss & Gain) বিশেষজ্ঞ',
        experienceYears: 9,
        specialties: [
            'খেলোয়াড় ও বডি বিল্ডারদের ক্যালরি ও ম্যাক্রো-নিউট্রিয়েন্ট চার্ট',
            'ওয়ার্কআউট পূর্ব ও পরবর্তী সেরা নিউট্রিশনিক সাপোর্ট',
            'স্ট্যামিনা বৃদ্ধি ও মাসল বিল্ডিং সাপ্লিমেন্টেশাল গাইড'
        ],
        visitingFee: 500,
        chamberTime: 'সকাল ১০:০০ - দুপুর ১:০০, বিকাল ৫:০০ - রাত ৮:০০',
        district: 'দিনাজপুর',
        upazila: 'ফুলবাড়ী',
        address: 'ফুলবাড়ী নিমতলা মোড়, ফিটনেস নিউট্রিশন হাব, ফুলবাড়ী, দিনাজপুর',
        isAvailable: true,
        description: 'এথলেট, ফিটনেস সচেতন তরুণ-তরুণী ও বডি বিল্ডারদের আন্তর্জাতিক মানের নিউট্রিশন কনসালটেন্ট।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'nut_1007',
        name: 'ডাঃ আফরোজা বানু (গ্যাস্ট্রো-নিউট্রিশন বিশেষজ্ঞ)',
        degrees: 'MBBS, MPhil (Nutritional Biochemistry), PGD (Gastro-Dietetics)',
        hospitalAffiliation: 'প্রফেসর (বাইওকেমিস্ট্রি & পুষ্টি বিভাগ), দিনাজপুর এম আব্দুর রহিম মেডিকেল কলেজ',
        phone: '01744-556677',
        alternatePhone: '01944-112233',
        photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ক্লিনিক্যাল নিউট্রিশনিস্ট & ডায়েটিশিয়ান',
        experienceYears: 18,
        specialties: [
            'আইবিএস (IBS), বদহজম ও বুক জ্বালাপোড়ায় লো-ফোডম্যাপ (FODMAP) ডায়েট',
            'দীর্ঘমেয়াদী আলসার ও কোষ্ঠকাঠিন্য রোগীদের ফাইবার ডায়েট',
            'খাদ্যে এলার্জি ও ল্যাকটোজ ইনটলারেন্স (Lactose Intolerance) ব্যবস্থাপনা'
        ],
        visitingFee: 800,
        chamberTime: 'বিকাল ৪:৩০ - রাত ৮:৩০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'হাসপাতাল রোড, ডায়াগনস্টিক সেন্টার ৩য় তলা, দিনাজপুর সদর',
        isAvailable: true,
        description: 'হজমজনিত জটিলতা, গ্যাসট্রিক ও আলসার রোগীদের খাদ্য তালিকার বৈজ্ঞানিক চিকিৎসায় অগ্রগামী অভিজ্ঞ প্রফেসর।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'nut_1008',
        name: 'নবাবগঞ্জ নিউট্রিশন & লাইফস্টাইল কেয়ার',
        degrees: 'ক্লিনিক্যাল পুষ্টি, মেটাবলিক হেলথ & ওয়েট ম্যানেজমেন্ট ক্লিনিক',
        hospitalAffiliation: 'নবাবগঞ্জ সেন্ট্রাল ডায়াবেটিক অ্যান্ড কেয়ার',
        phone: '01788-332211',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ডায়াবেটিস & কিডনি রোগীদের নিউট্রিশন কেয়ার',
        experienceYears: 8,
        specialties: [
            'টাইপ-২ ডায়াবেটিস রিভার্সাল লাইফস্টাইল পরিবর্তন',
            'উচ্চ কোলেস্টেরল (Triglyceride / LDL) দ্রুত কমানোর খাদ্যচার্ট',
            'বয়স্ক রোগীদের হাড় ক্ষয় ও অস্টিওপোরোসিস ক্যালসিয়াম ডায়েট'
        ],
        visitingFee: 500,
        chamberTime: 'সকাল ৯:০০ - সন্ধ্যা ৬:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'নবাবগঞ্জ',
        address: 'নবাবগঞ্জ বাজার রোড, কেয়ার প্লাজা (২য় তলা), নবাবগঞ্জ, দিনাজপুর',
        isAvailable: true,
        description: 'নবাবগঞ্জ ও পার্শ্ববর্তী এলাকার ডায়াবেটিস ও রক্তচাপ রোগীদের জন্য নির্ভরযোগ্য পুষ্টি পরামর্শ কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'nut_1009',
        name: 'বোচাগঞ্জ জেরিয়াট্রিক & ক্লিনিক্যাল নিউট্রিশন',
        degrees: 'বয়স্ক রোগীদের পুষ্টি, স্ট্রোক পরবর্তী খাদ্যচার্ট & রেনাল কেয়ার',
        hospitalAffiliation: 'সেতাবগঞ্জ হেলথ কমপ্লেক্স রোড',
        phone: '01811-998877',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ক্লিনিক্যাল নিউট্রিশনিস্ট & ডায়েটিশিয়ান',
        experienceYears: 10,
        specialties: [
            'প্যারালাইসিস ও স্ট্রোক রোগীদের রাউন্ড-টিউব (NG Tube) লিকুইড ডায়েট',
            'ক্যান্সার রোগীদের কেমোথেরাপি পরবর্তী উচ্চ প্রোটিন খাদ্যতালিকা',
            'রক্তস্বল্পতা (Anemia) চিকিৎসায় হিমোগ্লোবিন বৃদ্ধিকারী পুষ্টি'
        ],
        visitingFee: 500,
        chamberTime: 'বিকাল ৩:০০ - রাত ৭:৩০ (রবিবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'বোচাগঞ্জ',
        address: 'সেতাবগঞ্জ বড় মাঠ সংলগ্ন, নিউট্রিশন প্লাজা, বোচাগঞ্জ, দিনাজপুর',
        isAvailable: true,
        description: 'জটিল ও শয্যাশায়ী রোগীদের বিশেষ নলযুক্ত খাদ্য ও পুষ্টি চিকিৎসায় অভিজ্ঞ নিউট্রিশন সেন্টার।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'nut_1010',
        name: 'বিরামপুর চাইল্ড & মেটারনিটি ডায়েট চেম্বার',
        degrees: 'শিশু খাদ্য অরুচি ও প্রেগন্যান্সি নিউট্রিশন কনসালটেশন ল্যাব',
        hospitalAffiliation: 'বিরামপুর মা-শিশু ডায়াবেটিক ডায়েট সেন্টার',
        phone: '01719-776655',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1594824813571-24a69c100d37?auto=format&fit=crop&w=600&q=80',
        serviceType: 'শিশু ও গর্ভবতী মায়েদের নিউট্রিশনাল কাউন্সিলিং',
        experienceYears: 11,
        specialties: [
            'গর্ভকালীন অতিরিক্ত ওজন বা কম ওজন নিয়ন্ত্রণ',
            'শিশুদের শারীরিক বৃদ্ধি ও বুদ্ধিমত্তা বৃদ্ধির পরিপূরক পুষ্টি',
            'স্কুলগামী শিশুদের পুষ্টিকর টিফিন ও স্বাস্থ্যকর খাদ্যাভ্যাস'
        ],
        visitingFee: 500,
        chamberTime: 'সকাল ১০:০০ - বিকাল ৫:০০ (বৃহস্পতিবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'বিরামপুর',
        address: 'বিরামপুর বাসস্ট্যান্ড রোড, কেয়ার বিল্ডিং, বিরামপুর, দিনাজপুর',
        isAvailable: true,
        description: 'দক্ষিণাঞ্চলের মা ও শিশুদের অপুষ্টি রোধ ও শারীরিক বিকাশে নিয়োজিত বিশেষায়িত নিউট্রিশন চেম্বার।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'nut_1011',
        name: 'চিরিরবন্দর মেটাবলিক & পিসিওএস (PCOS) ডায়েট ক্লিনিক',
        degrees: 'হরমোনাল ইমব্যালেন্স, পিসিওএস & মেটাবলিক নিউট্রিশন সেন্টার',
        hospitalAffiliation: 'চিরিরবন্দর মডেল ডায়াবেটিক & কেয়ার',
        phone: '01855-443322',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80',
        serviceType: 'মেটাবলিক ও ফ্যাটি লিভার ডায়েট ক্লিনিক',
        experienceYears: 7,
        specialties: [
            'পিসিওডি / পিসিওএস আক্রান্ত নারীদের ইনসুলিন সংবেদনশীল ডায়েট',
            'অনিয়মিত ঋতুস্রাব ও থাইরয়েডের হরমোন ভারসাম্য কার্ব-কন্ট্রোল চার্ট',
            'ত্বক ও চুলের উজ্জ্বলতা বৃদ্ধির অ্যান্টি-অক্সিডেন্ট সমৃদ্ধ খাদ্য'
        ],
        visitingFee: 500,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:০০ (সোম ও শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'চিরিরবন্দর',
        address: 'চিরিরবন্দর রেলগেট মোড়, মেটাবলিক হেলথ সেন্টার, চিরিরবন্দর, দিনাজপুর',
        isAvailable: true,
        description: 'নারীদের হরমোনাল সমস্যা ও মেটাবলিক ডিসঅর্ডার দূরীকরণে বিজ্ঞানসম্মত ডায়েট পরামর্শ কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    }
];

export default function NutritionPublicPage() {
    const [specialists, setSpecialists] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedUpazila, setSelectedUpazila] = useState('সকল উপজেলা');
    const [selectedCategory, setSelectedCategory] = useState('সকল পুষ্টি & ডায়েট সেবা');
    const [selectedSpecialist, setSelectedSpecialist] = useState(null);
    const [isFormOpen, setIsFormOpen] = useState(false);

    useEffect(() => {
        const fetchSpecialists = async () => {
            try {
                const res = await fetch('http://localhost:5000/api/nutrition');
                const data = await res.json();
                if (data.success && data.data && data.data.length > 0) {
                    setSpecialists(data.data);
                } else {
                    setSpecialists(FALLBACK_NUTRITION_DATA);
                }
            } catch (err) {
                console.error('Error fetching nutrition services:', err);
                setSpecialists(FALLBACK_NUTRITION_DATA);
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
        const matchesCategory = selectedCategory === 'সকল পুষ্টি & ডায়েট সেবা' || item.serviceType === selectedCategory;

        return matchesSearch && matchesUpazila && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
            {/* Header Banner */}
            <div className="relative bg-gradient-to-r from-emerald-950 via-teal-950 to-slate-900 border-b border-emerald-800/40 pt-10 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:16px_16px]"></div>
                
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                        <Link 
                            href="/" 
                            className="inline-flex items-center text-sm font-medium text-emerald-400 hover:text-emerald-300 transition-colors bg-emerald-950/60 border border-emerald-800/50 px-3 py-1.5 rounded-lg"
                        >
                            <FiArrowLeft className="mr-2" /> হোমপেজে ফিরুন
                        </Link>
                        
                        <button
                            onClick={() => setIsFormOpen(true)}
                            className="inline-flex items-center text-sm font-semibold bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white px-5 py-2.5 rounded-xl shadow-lg shadow-emerald-900/30 transition-all duration-200 hover:scale-[1.02]"
                        >
                            <FiPlusCircle className="mr-2 text-lg" /> পুষ্টিবিদ / ডায়েট ক্লিনিক যুক্ত করুন
                        </button>
                    </div>

                    <div className="text-center max-w-3xl mx-auto">
                        <div className="inline-flex items-center justify-center p-3 bg-emerald-900/40 rounded-2xl border border-emerald-700/40 text-emerald-400 mb-4 shadow-inner">
                            <FiActivity className="text-3xl text-emerald-400" />
                        </div>
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
                            দিনাজপুর <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-200">পুষ্টি & ডায়েট সেবা</span> ডিরেক্টরি
                        </h1>
                        <p className="text-slate-300 text-base sm:text-lg">
                            ক্লিনিক্যাল পুষ্টিবিদ, ওয়েট ম্যানেজমেন্ট, ডায়াবেটিস & কিডনি রোগীদের বিশেষায়িত খাদ্যতালিকা এবং শিশু-মাতৃত্বকালীন নিউট্রিশন কনসালটেন্টদের তালিকা।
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
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-sm transition-all"
                            />
                        </div>

                        {/* Upazila Selector */}
                        <div className="relative">
                            <FiMapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-lg" />
                            <select
                                value={selectedUpazila}
                                onChange={(e) => setSelectedUpazila(e.target.value)}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-slate-200 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-sm transition-all appearance-none cursor-pointer"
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
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-slate-200 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-sm transition-all appearance-none cursor-pointer"
                            >
                                {NUTRITION_CATEGORIES.map((cat) => (
                                    <option key={cat} value={cat} className="bg-slate-900 text-slate-200">
                                        {cat}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Category Filter Pills */}
                    <div className="flex items-center gap-2 mt-4 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-slate-800">
                        {NUTRITION_CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                                    selectedCategory === cat
                                        ? 'bg-emerald-600 text-white shadow-md shadow-emerald-900/40'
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
                        মোট প্রদর্শিত সেবা: <span className="text-emerald-400 font-bold">{filteredSpecialists.length}</span> টি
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
                        <h3 className="text-lg font-bold text-slate-300 mb-1">কোনো পুষ্টি সেবা খুঁজে পাওয়া যায়নি</h3>
                        <p className="text-slate-500 text-sm mb-4">অনুগ্রহ করে আপনার অনুসন্ধানের ফিল্টার পরিবর্তন করে পুনরায় চেষ্টা করুন।</p>
                        <button
                            onClick={() => { setSearchTerm(''); setSelectedUpazila('সকল উপজেলা'); setSelectedCategory('সকল পুষ্টি & ডায়েট সেবা'); }}
                            className="text-xs bg-emerald-950 text-emerald-400 border border-emerald-800 px-4 py-2 rounded-lg hover:bg-emerald-900 transition-colors"
                        >
                            ফিল্টার রিসেট করুন
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredSpecialists.map((item) => (
                            <div
                                key={item._id || item.id}
                                className="bg-slate-900/90 border border-slate-800/80 hover:border-emerald-500/50 rounded-2xl p-5 shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group"
                            >
                                <div>
                                    {/* Header & Avatar */}
                                    <div className="flex items-start gap-4 mb-4">
                                        <img
                                            src={item.photo || 'https://images.unsplash.com/photo-1594824813571-24a69c100d37?auto=format&fit=crop&w=600&q=80'}
                                            alt={item.name}
                                            className="w-16 h-16 rounded-xl object-cover border border-emerald-700/50 bg-slate-950 flex-shrink-0"
                                        />
                                        <div className="overflow-hidden">
                                            <div className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800/60 mb-1">
                                                {item.serviceType}
                                            </div>
                                            <h3 className="text-base font-bold text-slate-100 group-hover:text-emerald-400 transition-colors truncate">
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
                                                <FiMapPin className="mr-1 text-emerald-400" /> {item.upazila}
                                            </span>
                                            {item.experienceYears && (
                                                <span className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded text-[11px]">
                                                    অভিজ্ঞতা: {item.experienceYears} বছর
                                                </span>
                                            )}
                                        </div>
                                        <div className="flex items-center justify-between pt-1 border-t border-slate-800/60">
                                            <span className="flex items-center text-slate-300 font-semibold">
                                                <FiDollarSign className="text-emerald-400" /> ফি: ৳{item.visitingFee}
                                            </span>
                                            <span className="flex items-center text-slate-400 text-[11px]">
                                                <FiClock className="mr-1 text-emerald-400" /> {item.chamberTime}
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
                                                        className="text-[11px] bg-slate-800/90 text-emerald-300 px-2 py-0.5 rounded border border-slate-700/60 truncate max-w-full"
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
                                        className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-semibold py-2.5 px-3 rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-md shadow-emerald-950"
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
                <NutritionDetailModal
                    specialist={selectedSpecialist}
                    onClose={() => setSelectedSpecialist(null)}
                />
            )}

            {isFormOpen && (
                <NutritionFormModal
                    isOpen={isFormOpen}
                    onClose={() => setIsFormOpen(false)}
                    onSuccess={() => {
                        setIsFormOpen(false);
                        // Refresh data after addition
                        fetch('http://localhost:5000/api/nutrition')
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
