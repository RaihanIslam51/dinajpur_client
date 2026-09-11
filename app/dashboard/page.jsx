'use client';
import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';

// Icon SVG helper components using clean inline vectors
const CategoryIcons = {
  Doctor: () => (
    <svg className="w-6 h-6 text-[#0E7C7B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  ),
  Hospital: () => (
    <svg className="w-6 h-6 text-[#0E7C7B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  ),
  Bus: () => (
    <svg className="w-6 h-6 text-[#0E7C7B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h8m-8 4h8m-6 4h4m-8 5a2 2 0 002-2V5a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2m12 0a2 2 0 002-2V5a2 2 0 00-2-2h-2a2 2 0 00-2 2v12a2 2 0 002 2" />
    </svg>
  ),
  Market: () => (
    <svg className="w-6 h-6 text-[#0E7C7B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
  ),
  Tourist: () => (
    <svg className="w-6 h-6 text-[#0E7C7B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 002 2h1.5a2.5 2.5 0 002.5-2.5V11a2 2 0 00-2-2h-1c-1.38 0-2.5-1.12-2.5-2.5V5.5A2.5 2.5 0 0012 3m0 0A9 9 0 103.055 11" />
    </svg>
  ),
  House: () => (
    <svg className="w-6 h-6 text-[#0E7C7B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
  ),
  Fire: () => (
    <svg className="w-6 h-6 text-[#0E7C7B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
    </svg>
  ),
  Job: () => (
    <svg className="w-6 h-6 text-[#0E7C7B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  Product: () => (
    <svg className="w-6 h-6 text-[#0E7C7B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
    </svg>
  ),
  Police: () => (
    <svg className="w-6 h-6 text-[#0E7C7B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
  Train: () => (
    <svg className="w-6 h-6 text-[#0E7C7B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  Users: () => (
    <svg className="w-6 h-6 text-[#0E7C7B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
    </svg>
  )
};

const Dashboard = () => {
  const [totalUsers, setTotalUsers] = useState(0);
  const [loading, setLoading] = useState(true);
  const [categoryCounts, setCategoryCounts] = useState({
    doctor: 0,
    hospital: 0,
    bus: 0,
    train: 0,
    market: 0,
    tourist: 0,
    house: 0,
    fire: 0,
    job: 0,
    product: 0,
    police: 0,
    courier: 0,
    electricity: 0,
    hotel: 0,
    restaurant: 0,
    blood: 0,
    teacher: 0,
    property: 0,
    entrepreneur: 0,
    municipal: 0
  });

  const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);
      try {
        // Fetch total users
        try {
          const res = await fetch(`${apiBaseUrl}/api/users/count`);
          const data = await res.json();
          if (data && data.success) {
            const countVal = typeof data.data === 'number' ? data.data : (typeof data.data === 'object' && data.data !== null ? (data.data.count || 0) : (parseInt(data.data, 10) || 0));
            setTotalUsers(countVal);
          }
        } catch (e) {
          console.warn('Users count fetch error:', e);
        }

        // List of endpoints to query in parallel
        const categoryEndpoints = [
          { key: 'doctor', url: '/api/doctors' },
          { key: 'hospital', url: '/api/hospitals' },
          { key: 'bus', url: '/api/bus-services' },
          { key: 'train', url: '/api/train-services' },
          { key: 'market', url: '/api/market-rates' },
          { key: 'tourist', url: '/api/tourist-places' },
          { key: 'house', url: '/api/house-rentals' },
          { key: 'fire', url: '/api/fire-services' },
          { key: 'job', url: '/api/jobs' },
          { key: 'product', url: '/api/products' },
          { key: 'police', url: '/api/police-stations' },
          { key: 'courier', url: '/api/courier-services' },
          { key: 'electricity', url: '/api/electricity-offices' },
          { key: 'hotel', url: '/api/hotels' },
          { key: 'restaurant', url: '/api/restaurants' },
          { key: 'blood', url: '/api/blood-services' },
          { key: 'teacher', url: '/api/teachers' },
          { key: 'property', url: '/api/properties' },
          { key: 'entrepreneur', url: '/api/entrepreneurs' },
          { key: 'municipal', url: '/api/municipal-services' }
        ];

        const results = await Promise.all(
          categoryEndpoints.map(async (item) => {
            try {
              const res = await fetch(`${apiBaseUrl}${item.url}`);
              const data = await res.json();
              const count = data && data.success && Array.isArray(data.data) ? data.data.length : 0;
              return { key: item.key, count };
            } catch (err) {
              return { key: item.key, count: 0 };
            }
          })
        );

        const countsObj = {};
        results.forEach((res) => {
          countsObj[res.key] = res.count;
        });

        setCategoryCounts(countsObj);
      } catch (error) {
        console.error('Error fetching dashboard metrics:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [apiBaseUrl]);

  // Compute total entries sum
  const totalEntriesCount = useMemo(() => {
    return Object.values(categoryCounts).reduce((a, b) => a + b, 0);
  }, [categoryCounts]);

  const categoryCards = [
    { name: 'ডাক্তার নির্দেশিকা', count: categoryCounts.doctor, icon: CategoryIcons.Doctor, typeName: 'ডাক্তার', href: '/dashboard/entries?dataType=ডাক্তার' },
    { name: 'হাসপাতাল তালিকা', count: categoryCounts.hospital, icon: CategoryIcons.Hospital, typeName: 'হাসপাতাল', href: '/dashboard/entries?dataType=হাসপাতাল' },
    { name: 'আজকের বাজার দর', count: categoryCounts.market, icon: CategoryIcons.Market, typeName: 'বাজার দর', href: '/dashboard/entries?dataType=বাজার দর' },
    { name: 'চাকরি তথ্য ও সার্কুলার', count: categoryCounts.job, icon: CategoryIcons.Job, typeName: 'চাকরি', href: '/dashboard/entries?dataType=চাকরি' },
    { name: 'কেনাকাটা ও পণ্য', count: categoryCounts.product, icon: CategoryIcons.Product, typeName: 'পণ্য', href: '/dashboard/entries?dataType=পণ্য' },
    { name: 'বাস সময়সূচী ও ভাড়া', count: categoryCounts.bus, icon: CategoryIcons.Bus, typeName: 'বাস সার্ভিস', href: '/dashboard/entries?dataType=বাস সার্ভিস' },
    { name: 'ট্রেন সেবা তথ্য', count: categoryCounts.train, icon: CategoryIcons.Train, typeName: 'ট্রেন সার্ভিস', href: '/dashboard/entries?dataType=ট্রেন সার্ভিস' },
    { name: 'দর্শনীয় স্থান', count: categoryCounts.tourist, icon: CategoryIcons.Tourist, typeName: 'পর্যটন স্থান', href: '/dashboard/entries?dataType=পর্যটন স্থান' },
    { name: 'বাসা ভাড়া বিবরণী', count: categoryCounts.house, icon: CategoryIcons.House, typeName: 'বাড়ি ভাড়া', href: '/dashboard/entries?dataType=বাড়ি ভাড়া' },
    { name: 'ফায়ার সার্ভিস স্টেশন', count: categoryCounts.fire, icon: CategoryIcons.Fire, typeName: 'ফায়ার সার্ভিস', href: '/dashboard/entries?dataType=ফায়ার সার্ভিস' },
    { name: 'থানা পুলিশ কেন্দ্র', count: categoryCounts.police, icon: CategoryIcons.Police, typeName: 'থানা', href: '/dashboard/entries?dataType=থানা' },
    { name: 'হোটেল ও রেস্টুরেন্ট', count: categoryCounts.hotel + categoryCounts.restaurant, icon: CategoryIcons.House, typeName: 'হোটেল', href: '/dashboard/entries?dataType=হোটেল' },
    { name: 'কুরিয়ার সেবা কেন্দ্র', count: categoryCounts.courier, icon: CategoryIcons.Bus, typeName: 'কুরিয়ার সার্ভিস', href: '/dashboard/entries?dataType=কুরিয়ার সার্ভিস' },
    { name: 'বিদ্যুৎ সেবা অফিস', count: categoryCounts.electricity, icon: CategoryIcons.Fire, typeName: 'বিদ্যুৎ অফিস', href: '/dashboard/entries?dataType=বিদ্যুৎ অফিস' },
    { name: 'রক্তদান ও সেবা', count: categoryCounts.blood, icon: CategoryIcons.Doctor, typeName: 'রক্তদান', href: '/dashboard/entries?dataType=রক্তদান' },
    { name: 'শিক্ষা প্রতিষ্ঠান ও শিক্ষক', count: categoryCounts.teacher, icon: CategoryIcons.Job, typeName: 'শিক্ষক', href: '/dashboard/entries?dataType=শিক্ষক' },
    { name: 'ফ্ল্যাট ও সম্পত্তি জমি', count: categoryCounts.property, icon: CategoryIcons.House, typeName: 'সম্পত্তি', href: '/dashboard/entries?dataType=সম্পত্তি' },
    { name: 'উদ্যোক্তা কর্নার', count: categoryCounts.entrepreneur, icon: CategoryIcons.Product, typeName: 'উদ্যোক্তা', href: '/dashboard/entries?dataType=উদ্যোক্তা' },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[70vh] bg-white">
        <div className="text-center space-y-3">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0E7C7B] mx-auto"></div>
          <p className="text-[#111111] font-semibold text-base">অ্যাডমিন ড্যাশবোর্ড লোড হচ্ছে...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 bg-white min-h-screen space-y-8">
      {/* Top Banner / Welcome Bar */}
      <div className="border border-[#E5E7EB] rounded-2xl p-6 sm:p-8 bg-white shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 mb-2">
            <span className="w-3 h-3 rounded-full bg-[#0E7C7B] animate-pulse"></span>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0E7C7B]">সিস্টেম প্যানেল অনলাইন</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#111111]">অ্যাডমিন ড্যাশবোর্ড ওভারভিউ</h1>
          <p className="text-sm text-gray-600 mt-1">
            দিনাজপুর সিটি ওয়েব পোর্টালে নিবন্ধিত ক্যাটাগরিভিত্তিক ডাটা এবং সার্বিক পরিসংখ্যান
          </p>
        </div>
      </div>

      {/* Top Stat Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="border border-[#E5E7EB] rounded-xl p-5 bg-white flex items-center space-x-4 shadow-xs">
          <div className="w-12 h-12 rounded-xl bg-gray-50 border border-[#E5E7EB] flex items-center justify-center shrink-0">
            <CategoryIcons.Users />
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500">মোট নিবন্ধিত ব্যবহারকারী</p>
            <p className="text-2xl font-bold text-[#111111] mt-0.5">{typeof totalUsers === 'object' ? 0 : totalUsers}</p>
          </div>
        </div>

        <div className="border border-[#E5E7EB] rounded-xl p-5 bg-white flex items-center space-x-4 shadow-xs">
          <div className="w-12 h-12 rounded-xl bg-gray-50 border border-[#E5E7EB] flex items-center justify-center shrink-0">
            <CategoryIcons.Product />
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500">মোট সেবা ও তথ্য এন্ট্রি</p>
            <p className="text-2xl font-bold text-[#0E7C7B] mt-0.5">{typeof totalEntriesCount === 'object' ? 0 : totalEntriesCount}</p>
          </div>
        </div>

        <div className="border border-[#E5E7EB] rounded-xl p-5 bg-white flex items-center space-x-4 shadow-xs">
          <div className="w-12 h-12 rounded-xl bg-gray-50 border border-[#E5E7EB] flex items-center justify-center shrink-0">
            <CategoryIcons.Hospital />
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500">সক্রিয় ক্যাটাগরি সমূহ</p>
            <p className="text-2xl font-bold text-[#111111] mt-0.5">১৮ টি</p>
          </div>
        </div>

        <div className="border border-[#E5E7EB] rounded-xl p-5 bg-white flex items-center space-x-4 shadow-xs">
          <div className="w-12 h-12 rounded-xl bg-gray-50 border border-[#E5E7EB] flex items-center justify-center shrink-0">
            <CategoryIcons.Police />
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500">সিস্টেম স্ট্যাটাস</p>
            <p className="text-base font-bold text-[#0E7C7B] mt-1 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#0E7C7B]"></span> ১০০% সচল
            </p>
          </div>
        </div>
      </div>

      {/* Category-Wise Professional Data Grid */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-[#E5E7EB] pb-4">
          <div>
            <h2 className="text-xl font-bold text-[#111111]">ক্যাটাগরি ভিত্তিক তথ্য পরিসংখ্যান</h2>
            <p className="text-xs text-gray-500 mt-0.5">প্রত্যেক ক্যাটাগরিতে নিবন্ধিত রিয়েল-টাইম লাইভ তথ্যের মোট সংখ্যা</p>
          </div>
          <span className="text-xs font-semibold text-[#0E7C7B] bg-teal-50 px-3 py-1.5 rounded-lg border border-[#0E7C7B]/20">
            মোট ১৮টি সক্রিয় ক্যাটাগরি
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4">
          {categoryCards.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="border border-[#E5E7EB] rounded-xl p-5 bg-white hover:border-[#0E7C7B] transition-all flex flex-col justify-between space-y-4 group"
              >
                <div className="flex items-start justify-between">
                  <div className="w-11 h-11 rounded-lg bg-teal-50 border border-[#0E7C7B]/20 flex items-center justify-center group-hover:bg-[#0E7C7B] transition-colors">
                    <div className="group-hover:text-white transition-colors">
                      <Icon />
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-gray-100 text-[#111111] group-hover:bg-[#0E7C7B] group-hover:text-white transition-colors">
                    {item.count} টি তথ্য
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-[#111111] group-hover:text-[#0E7C7B] transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    ক্যাটাগরি টাইপ: <span className="font-semibold text-gray-700">{item.typeName}</span>
                  </p>
                </div>

                <div className="pt-2 border-t border-[#E5E7EB] flex items-center justify-between">
                  <span className="text-xs text-gray-400 font-medium">লাইব আপডেট</span>
                  <Link
                    href={item.href}
                    className="text-xs font-bold text-[#0E7C7B] hover:underline flex items-center space-x-1"
                  >
                    <span>এন্ট্রি পরিচালনা</span>
                    <span>→</span>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Professional Category Summary Table */}
      <div className="border border-[#E5E7EB] rounded-2xl bg-white overflow-hidden shadow-xs">
        <div className="p-5 border-b border-[#E5E7EB] flex justify-between items-center bg-gray-50/50">
          <div>
            <h3 className="text-lg font-bold text-[#111111]">ক্যাটাগরি সামারি টেবিল</h3>
            <p className="text-xs text-gray-500 mt-0.5">সব ক্যাটাগরির বিস্তারিত ডাটা এবং সরাসরি ড্যাশবোর্ড ম্যানেজমেন্ট অ্যাকশন</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E5E7EB] bg-gray-50 text-xs font-bold text-[#111111] uppercase tracking-wider">
                <th className="py-3.5 px-5">ক্যাটাগরির নাম</th>
                <th className="py-3.5 px-5">টাইপ আইডি</th>
                <th className="py-3.5 px-5 text-center">নিবন্ধিত ডাটা সংখ্যা</th>
                <th className="py-3.5 px-5">অবস্থা</th>
                <th className="py-3.5 px-5 text-right">ম্যানেজমেন্ট</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB] text-sm text-[#111111]">
              {categoryCards.map((cat, index) => (
                <tr key={index} className="hover:bg-gray-50/60 transition-colors">
                  <td className="py-3.5 px-5 font-semibold text-[#111111]">
                    {cat.name}
                  </td>
                  <td className="py-3.5 px-5 text-xs text-gray-500 font-mono">
                    {cat.typeName}
                  </td>
                  <td className="py-3.5 px-5 text-center font-bold text-[#0E7C7B]">
                    {cat.count}
                  </td>
                  <td className="py-3.5 px-5">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-teal-50 text-[#0E7C7B] border border-[#0E7C7B]/20">
                      সক্রিয়
                    </span>
                  </td>
                  <td className="py-3.5 px-5 text-right">
                    <Link
                      href={cat.href}
                      className="inline-flex items-center px-3 py-1.5 rounded-lg border border-[#0E7C7B] text-[#0E7C7B] hover:bg-[#0E7C7B] hover:text-white transition-colors text-xs font-semibold"
                    >
                      ম্যানেজ করুন
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;