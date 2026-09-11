'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';

const FALLBACK_NEWS = [
    {
        id: 'news_1001',
        title: 'দিনাজপুরের সুস্বাদু কাটারীভোগ ধানের রেকর্ড বাম্পার ফলন: কৃষকদের মুখে হাসির ঝিলিক',
        excerpt: 'চলতি মৌসুমে দিনাজপুর জেলায় সুগন্ধি কাটারীভোগ ও জিরাকাঠি ধানের বাম্পার ফলন হয়েছে। অনুকূল আবহাওয়া ও আধুনিক কৃষি প্রযুক্তি ব্যবহারে এ বছর হেক্টর প্রতি রেকর্ড পরিমাণ ধান উৎপাদিত হয়েছে।',
        content: 'দিনাজপুর সদর, বিরল, ও চিরিরবন্দর উপজেলায় চলতি মৌসুমে ঐতিহ্যবাহী কাটারীভোগ ধানের অভাবনীয় বাম্পার ফলন হয়েছে। জেলা কৃষি সম্প্রসারণ অধিদপ্তরের তথ্য অনুযায়ী, এ বছর দিনাজপুরের বিভিন্ন উপজেলায় সুগন্ধি ধান চাষের লক্ষ্যমাত্রা ছাড়িয়ে গেছে।\n\nউপজেলা কৃষি কর্মকর্তা জানান, সময়মতো রাসায়নিক সার প্রদান, পর্যাপ্ত সেচ ও আধুনিক নিবিড় পরিচর্যার কারণে পোকামাকড়ের উপদ্রব অনেক কম ছিল। কৃষকরা জানান, বর্তমানে ধান মাড়াই ও শুকানোর কাজ পুরোদমে চলছে। বাজারে কাটারীভোগ ধানের ভালো দাম থাকায় স্থানীয় কৃষকরা অত্যন্ত আনন্দিত।',
        category: 'কৃষি ও শস্য',
        image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=80',
        reporter: 'নিজস্ব প্রতিবেদক, দিনাজপুর',
        isLead: true,
        isBreaking: true,
        views: 1420,
        createdAt: new Date(Date.now() - 10 * 3600000).toISOString()
    },
    {
        id: 'news_1002',
        title: 'ঐতিহাসিক রামসাগর জাতীয় উদ্যানে পর্যটকদের উপচে পড়া ভিড়',
        excerpt: 'ছুটির দিনে দিনাজপুরের ঐতিহাসিক মানবসৃষ্ট দিঘি রামসাগরে ভ্রমণপিপাসুদের ব্যাপক সমাগম ঘটেছে। রামসাগরের মনোরম প্রাকৃতিক পরিবেশ পর্যটকদের মুগ্ধ করছে।',
        content: 'দিনাজপুর সদর থেকে ৮ কিলোমিটার দক্ষিণে অবস্থিত ঐতিহাসিক রামসাগর দিঘিতে সাপ্তাহিক ছুটির দিনে দেশের বিভিন্ন জেলা থেকে হাজারো পর্যটকের আগমন ঘটেছে। রামসাগর জাতীয় উদ্যানের মনোরম প্রাকৃতিক পরিবেশ, বিশাল জলাশয় ও সুউচ্চ টিলা দর্শনার্থীদের আকর্ষণের কেন্দ্রবিন্দুতে পরিণত হয়েছে।\n\nপর্যটন পুলিশ জানায়, দর্শনার্থীদের নিরাপত্তা নিশ্চিত করতে বিশেষ টহল জোরদার করা হয়েছে। রামসাগর ইকো পার্কের সৌন্দর্য বর্ধনে জেলা প্রশাসন নতুন কিছু সংস্কার কাজ গ্রহণ করেছে।',
        category: 'উন্নয়ন ও পৌরসভা',
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
        reporter: 'স্টাফ রিপোর্টার',
        isLead: false,
        isBreaking: true,
        views: 890,
        createdAt: new Date(Date.now() - 1 * 86400000).toISOString()
    },
    {
        id: 'news_1003',
        title: 'হাজী মোহাম্মদ দানেশ বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়ে আন্তর্জাতিক গবেষণা সেমিনার',
        excerpt: 'হাবিপ্রবিতে স্মার্ট কৃষি প্রযুক্তির ব্যবহার ও টেকসই জলবায়ু সহনশীলতা বিষয়ক দিনব্যাপী আন্তর্জাতিক সেমিনার অনুষ্ঠিত হয়েছে।',
        content: 'দিনাজপুরের হাজী মোহাম্মদ দানেশ বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়ে (হাবিপ্রবি) "স্মার্ট এগ্রিকালচার ও জলবায়ু পরিবর্তন" শীর্ষক এক আন্তর্জাতিক সেমিনার অনুষ্ঠিত হয়েছে। অডিটোরিয়াম-১ এ আয়োজিত এই সেমিনারে দেশ-বিদেশের প্রখ্যাত কৃষি বিজ্ঞানী ও গবেষকরা অংশগ্রহণ করেন।\n\nবিশ্ববিদ্যালয়ের মান্যবর উপাচার্য প্রধান অতিথি হিসেবে উপস্থিত থেকে গবেষণালব্ধ নতুন প্রযুক্তির উদ্ভাবনের ওপর আলোকপাত করেন। সেমিনারে শিক্ষার্থীরা তাদের উদ্ভাবনী গবেষণা পোস্টার উপস্থাপন করেন।',
        category: 'শিক্ষা ও ক্যাম্পাস',
        image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
        reporter: 'হাবিপ্রবি প্রতিনিধি',
        isLead: false,
        isBreaking: false,
        views: 650,
        createdAt: new Date(Date.now() - 2 * 86400000).toISOString()
    },
    {
        id: 'news_1004',
        title: 'দিনাজপুর পৌরসভা কর্তৃক প্রধান সড়কসমূহে সোলার স্ট্রিট লাইট স্থাপন প্রকল্প শুরু',
        excerpt: 'শহরের আলোকায়ন ও নিরাপত্তা বাড়াতে দিনাজপুর পৌরসভার উদ্যোগে ১০০ কিলোমিটার জুড়ে আধুনিক সোলার স্ট্রিট লাইট বসানো হচ্ছে।',
        content: 'দিনাজপুর পৌর এলাকার প্রধান প্রধান সড়ক ও গুরুত্বপূর্ণ মোড়গুলোতে রাতে নিরাপদ যাতায়াত নিশ্চিত করতে স্মার্ট সোলার এলইডি স্ট্রিট লাইট স্থাপনের বড় প্রকল্প শুরু হয়েছে। কালীতলা, বাহাদুর বাজার ও মালদহপট্টি এলাকায় ইতিমধ্যেই লাইট বসানোর কাজ শেষ হয়েছে।\n\nপৌর মেয়র জানান, পরিবেশবান্ধব এই উদ্যোগের ফলে শহরের নাইট ভিউ চমৎকার হবে এবং রাতে পথচারীদের নিরাপত্তা বহুগুণ বৃদ্ধি পাবে।',
        category: 'উন্নয়ন ও পৌরসভা',
        image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=800&q=80',
        reporter: 'পৌর প্রতিনিধি',
        isLead: false,
        isBreaking: false,
        views: 1120,
        createdAt: new Date(Date.now() - 3 * 86400000).toISOString()
    },
    {
        id: 'news_1005',
        title: 'দিনাজপুর স্পোর্টস কমপ্লেক্সে জেলা প্রিমিয়ার ফুটবল লিগের ফাইনালে মুখোমুখি শতদল ক্লাব',
        excerpt: 'দিনাজপুর স্টেডিয়ামে জমজমাট জেলা ফুটবল লিগের ফাইনালে মুখোমুখি হতে যাচ্ছে তরুণ সংঘ ও শতদল ক্লাব।',
        content: 'দিনাজপুর জেলা ক্রীড়া সংস্থার আয়োজনে স্থানীয় স্পোর্টস কমপ্লেক্স মাঠে অনুষ্ঠিত হতে যাচ্ছে বহুল প্রতীক্ষিত জেলা প্রিমিয়ার ফুটবল লিগের চূড়ান্ত ম্যাচ। দর্শনার্থীদের বিপুল উন্মাদনা লক্ষ্য করা যাচ্ছে। চূড়ান্ত ম্যাচে বিজয়ী দলকে বিশেষ ট্রফি ও অর্থ পুরস্কার প্রদান করা হবে।',
        category: 'খেলাধুলা',
        image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80',
        reporter: 'ক্রীড়া প্রতিনিধি',
        isLead: false,
        isBreaking: false,
        views: 430,
        createdAt: new Date(Date.now() - 4 * 86400000).toISOString()
    }
];

const categories = [
    'সকল',
    'কৃষি ও শস্য',
    'শিক্ষা ও ক্যাম্পাস',
    'উন্নয়ন ও পৌরসভা',
    'আইন ও পরিবেশ',
    'খেলাধুলা'
];

export default function LocalNewsPage() {
    const [newsList, setNewsList] = useState([]);
    const [activeCategory, setActiveCategory] = useState('সকল');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedArticle, setSelectedArticle] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    const fetchNews = async () => {
        try {
            const res = await fetch(`${apiBaseUrl}/api/news`);
            if (res.ok) {
                const data = await res.json();
                if (data.success && Array.isArray(data.data) && data.data.length > 0) {
                    setNewsList(data.data);
                    setIsLoading(false);
                    return;
                }
            }
        } catch (e) {
            console.log('Falling back to built-in news sample');
        }
        setNewsList(FALLBACK_NEWS);
        setIsLoading(false);
    };

    useEffect(() => {
        fetchNews();
    }, []);

    // Filtered news list
    const filteredNews = newsList.filter(article => {
        const matchesCategory = activeCategory === 'সকল' || article.category === activeCategory;
        const matchesSearch = searchQuery === '' ||
            article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    // Identify Lead Story and Side Stories
    const leadStory = newsList.find(n => n.isLead) || newsList[0];
    const breakingNews = newsList.filter(n => n.isBreaking);
    const sideStories = newsList.filter(n => (n.id || n._id) !== (leadStory?.id || leadStory?._id)).slice(0, 3);

    const formatDate = (dateStr) => {
        if (!dateStr) return '';
        const d = new Date(dateStr);
        return d.toLocaleDateString('bn-BD', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    };

    return (
        <div className="min-h-screen bg-[#F8FAFC] text-[#111111] pt-24 pb-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-8 max-w-7xl">

                {/* Top News Header Bar inspired by reference design */}
                <div className="bg-white border border-gray-200 rounded-3xl p-5 sm:p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 rounded-2xl bg-[#0E7C7B] flex items-center justify-center text-white font-extrabold text-2xl shadow-md">
                            খ
                        </div>
                        <div>
                            <div className="flex items-center space-x-2 text-xs text-gray-500 font-bold mb-0.5">
                                <span className="text-[#0E7C7B]">দিনাজপুর বার্তা২৪</span>
                                <span>•</span>
                                <span>{formatDate(new Date())}</span>
                            </div>
                            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight">
                                দিনাজপুর স্থানীয় সংবাদ (Local News)
                            </h1>
                        </div>
                    </div>

                    {/* Search & Location Info */}
                    <div className="flex items-center space-x-3">
                        <div className="relative">
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="খবর খুঁজুন..."
                                className="pl-9 pr-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E7C7B] outline-none text-xs font-semibold bg-gray-50/50"
                            />
                            <svg className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                        <span className="hidden sm:inline-flex px-3 py-1.5 rounded-xl bg-teal-50 text-[#0E7C7B] text-xs font-extrabold border border-teal-200">
                            📍 দিনাজপুর সদর
                        </span>
                    </div>
                </div>

                {/* Breaking News Ticker */}
                {breakingNews.length > 0 && (
                    <div className="bg-red-600 text-white rounded-2xl p-2.5 shadow-md flex items-center overflow-hidden">
                        <div className="bg-red-800 text-white text-xs font-black px-3.5 py-1 rounded-xl flex items-center space-x-1.5 flex-shrink-0 mr-3 animate-pulse">
                            <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>
                            <span>জরুরি খবর</span>
                        </div>
                        <div className="overflow-hidden whitespace-nowrap text-xs sm:text-sm font-bold tracking-wide flex-1">
                            <div className="inline-block animate-marquee space-x-8">
                                {breakingNews.map((item, idx) => (
                                    <span key={idx} className="cursor-pointer hover:underline" onClick={() => setSelectedArticle(item)}>
                                        • {item.title}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* Featured Hero Layout (Inspired by reference screenshot) */}
                {leadStory && activeCategory === 'সকল' && !searchQuery && (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        {/* Lead Story (Left Column - 7 Cols) */}
                        <div className="lg:col-span-7 bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden group cursor-pointer hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                            onClick={() => setSelectedArticle(leadStory)}>
                            <div className="relative aspect-[16/9] w-full overflow-hidden bg-gray-100">
                                <img
                                    src={leadStory.image}
                                    alt={leadStory.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <span className="absolute top-4 left-4 bg-[#0E7C7B] text-white text-xs font-extrabold px-3 py-1 rounded-lg shadow-md">
                                    প্রধান সংবাদ
                                </span>
                            </div>

                            <div className="p-6 sm:p-8 space-y-4">
                                <div className="flex items-center space-x-3 text-xs text-gray-500 font-semibold">
                                    <span className="text-[#0E7C7B] font-extrabold">{leadStory.category}</span>
                                    <span>•</span>
                                    <span>{formatDate(leadStory.createdAt)}</span>
                                </div>

                                <h2 className="text-2xl sm:text-3xl font-black text-[#111111] group-hover:text-[#0E7C7B] transition-colors leading-tight">
                                    {leadStory.title}
                                </h2>

                                <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
                                    {leadStory.excerpt}
                                </p>

                                <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500 font-semibold">
                                    <span>প্রতিবেদক: {leadStory.reporter}</span>
                                    <span className="text-[#0E7C7B] font-bold group-hover:underline flex items-center space-x-1">
                                        <span>সম্পূর্ণ পড়ুন</span>
                                        <span>→</span>
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Top Stories Stack (Right Column - 5 Cols) */}
                        <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-sm flex flex-col justify-between space-y-6">
                            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                                <h3 className="text-lg font-extrabold text-[#111111] flex items-center space-x-2">
                                    <span className="w-2.5 h-2.5 rounded-full bg-[#0E7C7B]"></span>
                                    <span>বাছাই সংবাদ (Top Stories)</span>
                                </h3>
                                <span className="text-xs font-bold text-[#0E7C7B]">আপডেট</span>
                            </div>

                            <div className="divide-y divide-gray-100 space-y-4">
                                {sideStories.map((story) => (
                                    <div
                                        key={story.id || story._id}
                                        onClick={() => setSelectedArticle(story)}
                                        className="pt-4 first:pt-0 group cursor-pointer flex space-x-4 items-start"
                                    >
                                        <div className="w-24 h-20 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
                                            <img
                                                src={story.image}
                                                alt={story.title}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                                            />
                                        </div>

                                        <div className="flex-1 space-y-1">
                                            <span className="text-[10px] font-extrabold text-[#0E7C7B] uppercase tracking-wider block">
                                                {story.category}
                                            </span>
                                            <h4 className="text-xs sm:text-sm font-bold text-[#111111] group-hover:text-[#0E7C7B] transition-colors leading-snug line-clamp-2">
                                                {story.title}
                                            </h4>
                                            <p className="text-[11px] text-gray-400 font-medium">
                                                {formatDate(story.createdAt)}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="pt-3 border-t border-gray-100 text-center">
                                <span className="text-xs font-bold text-gray-500">দিনাজপুরের সর্বশেষ টাটকা আপডেট</span>
                            </div>
                        </div>
                    </div>
                )}

                {/* Category Navigation Tabs */}
                <div className="bg-white p-2 rounded-2xl border border-gray-200 shadow-xs flex items-center space-x-2 overflow-x-auto">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all whitespace-nowrap ${
                                activeCategory === cat
                                    ? 'bg-[#0E7C7B] text-white shadow-sm'
                                    : 'text-gray-600 hover:bg-gray-100 hover:text-[#0E7C7B]'
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* News Grid (সর্বশেষ সংবাদ) */}
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h3 className="text-xl font-black text-[#111111]">
                            {activeCategory === 'সকল' ? 'সর্বশেষ সকল সংবাদ' : `${activeCategory} সংবাদ`} ({filteredNews.length})
                        </h3>
                    </div>

                    {isLoading ? (
                        <div className="p-12 text-center text-gray-400">
                            <div className="w-8 h-8 border-3 border-[#0E7C7B] border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
                            <p className="text-sm font-semibold">সংবাদ লোড করা হচ্ছে...</p>
                        </div>
                    ) : filteredNews.length === 0 ? (
                        <div className="p-12 text-center bg-white rounded-3xl border border-gray-200 text-gray-500">
                            <p className="text-base font-bold text-gray-700">এই ক্যাটাগরিতে কোনো সংবাদ পাওয়া যায়নি</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredNews.map((article) => {
                                const id = article.id || article._id;
                                return (
                                    <div
                                        key={id}
                                        onClick={() => setSelectedArticle(article)}
                                        className="bg-white rounded-3xl border border-gray-200 shadow-xs hover:shadow-lg transition-all duration-300 overflow-hidden cursor-pointer group flex flex-col justify-between"
                                    >
                                        <div>
                                            <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-100">
                                                <img
                                                    src={article.image}
                                                    alt={article.title}
                                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                />
                                                <span className="absolute top-3 left-3 bg-[#0E7C7B] text-white text-[10px] font-extrabold px-2.5 py-1 rounded-md shadow-sm">
                                                    {article.category}
                                                </span>
                                            </div>

                                            <div className="p-5 space-y-2">
                                                <span className="text-[11px] font-medium text-gray-400 block">
                                                    {formatDate(article.createdAt)}
                                                </span>

                                                <h4 className="text-base font-bold text-[#111111] group-hover:text-[#0E7C7B] transition-colors leading-snug line-clamp-2">
                                                    {article.title}
                                                </h4>

                                                <p className="text-xs text-gray-600 line-clamp-3 leading-relaxed">
                                                    {article.excerpt}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="px-5 pb-5 pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400 font-medium">
                                            <span>{article.reporter}</span>
                                            <span className="text-[#0E7C7B] font-bold group-hover:underline">বিস্তারিত →</span>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* Article Full Reading Modal */}
                {selectedArticle && (
                    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
                        <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-2xl relative animate-fadeIn">
                            <button
                                onClick={() => setSelectedArticle(null)}
                                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-700 bg-gray-100 rounded-full transition-colors"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>

                            <div className="space-y-3">
                                <div className="flex items-center space-x-3 text-xs text-gray-500 font-semibold">
                                    <span className="px-2.5 py-1 rounded-md bg-teal-50 text-[#0E7C7B] font-extrabold border border-teal-200">
                                        {selectedArticle.category}
                                    </span>
                                    <span>•</span>
                                    <span>{formatDate(selectedArticle.createdAt)}</span>
                                </div>

                                <h2 className="text-2xl sm:text-3xl font-black text-[#111111] leading-tight">
                                    {selectedArticle.title}
                                </h2>

                                <div className="text-xs text-gray-500 font-medium pb-2 border-b border-gray-100 flex items-center justify-between">
                                    <span>প্রতিবেদক: {selectedArticle.reporter}</span>
                                    <span>দিনাজপুর জেলা পোর্টাল</span>
                                </div>
                            </div>

                            <div className="aspect-[16/9] w-full rounded-2xl overflow-hidden bg-gray-100">
                                <img
                                    src={selectedArticle.image}
                                    alt={selectedArticle.title}
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            <div className="prose max-w-none text-sm sm:text-base text-gray-700 leading-relaxed whitespace-pre-line space-y-4">
                                {selectedArticle.content || selectedArticle.excerpt}
                            </div>

                            <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
                                <span className="text-xs text-gray-400 font-bold">দিনাজপুর স্মার্ট সিটি নিউজরুম</span>
                                <button
                                    onClick={() => setSelectedArticle(null)}
                                    className="px-5 py-2.5 rounded-xl bg-[#0E7C7B] text-white font-bold text-xs hover:bg-[#0A5C5B] transition-colors"
                                >
                                    বন্ধ করুন
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
