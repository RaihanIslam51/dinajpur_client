(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/Components/Home/HomeMain/Banner/Banner.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/cache.js [app-client] (ecmascript) <locals>");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
const Banner = ()=>{
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const [currentSlide, setCurrentSlide] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const searchRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    let rawApiUrl = ("TURBOPACK compile-time value", "http://localhost:5000") || 'http://localhost:5000/api';
    if (!rawApiUrl.endsWith('/api') && !rawApiUrl.includes('/api/')) {
        rawApiUrl = rawApiUrl.replace(/\/+$/, '') + '/api';
    }
    const apiBaseUrl = rawApiUrl.replace(/\/+$/, '');
    const bannerUrl = `${apiBaseUrl}/banners`;
    const [bannerData, setBannerData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [searchQuery, setSearchQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [searchResults, setSearchResults] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [allSearchableData, setAllSearchableData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [isSearching, setIsSearching] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showDropdown, setShowDropdown] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Hydrate from cache & fetch fresh banners
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Banner.useEffect": ()=>{
            // Immediate sync cache hydration on client mount
            try {
                const cached = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getCachedDataSync"])(bannerUrl);
                if (cached && cached.success && Array.isArray(cached.data)) {
                    const active = cached.data.filter({
                        "Banner.useEffect.active": (b)=>b.status === 'active'
                    }["Banner.useEffect.active"]);
                    if (active.length > 0) {
                        setBannerData(active);
                    }
                }
            } catch (e) {}
            const fetchBanners = {
                "Banner.useEffect.fetchBanners": async ()=>{
                    try {
                        const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["fetchWithCache"])(bannerUrl);
                        if (data && data.success && Array.isArray(data.data) && data.data.length > 0) {
                            const activeBanners = data.data.filter({
                                "Banner.useEffect.fetchBanners.activeBanners": (b)=>b.status === 'active'
                            }["Banner.useEffect.fetchBanners.activeBanners"]);
                            if (activeBanners.length > 0) {
                                setBannerData(activeBanners);
                            }
                        }
                    } catch (error) {
                        console.warn('Banner fetch notice:', error.message);
                    }
                }
            }["Banner.useEffect.fetchBanners"];
            fetchBanners();
        }
    }["Banner.useEffect"], [
        bannerUrl
    ]);
    // Pre-fetch searchable data across categories
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Banner.useEffect": ()=>{
            const loadSearchIndex = {
                "Banner.useEffect.loadSearchIndex": async ()=>{
                    try {
                        const endpoints = [
                            {
                                url: '/categories',
                                type: 'ক্যাটাগরি'
                            },
                            {
                                url: '/doctors',
                                type: 'ডাক্তার'
                            },
                            {
                                url: '/hospitals',
                                type: 'হাসপাতাল'
                            },
                            {
                                url: '/bus-services',
                                type: 'বাস সার্ভিস'
                            },
                            {
                                url: '/train-services',
                                type: 'ট্রেন সার্ভিস'
                            },
                            {
                                url: '/market-rates',
                                type: 'বাজার দর'
                            },
                            {
                                url: '/tourist-places',
                                type: 'পর্যটন স্থান'
                            },
                            {
                                url: '/house-rentals',
                                type: 'বাড়ি ভাড়া'
                            },
                            {
                                url: '/fire-services',
                                type: 'ফায়ার সার্ভিস'
                            },
                            {
                                url: '/jobs',
                                type: 'চাকরি'
                            },
                            {
                                url: '/products',
                                type: 'পণ্য'
                            },
                            {
                                url: '/police-stations',
                                type: 'থানা'
                            },
                            {
                                url: '/courier-services',
                                type: 'কুরিয়ার সার্ভিস'
                            },
                            {
                                url: '/electricity-offices',
                                type: 'বিদ্যুৎ অফিস'
                            },
                            {
                                url: '/teachers',
                                type: 'শিক্ষক'
                            },
                            {
                                url: '/properties',
                                type: 'সম্পত্তি'
                            }
                        ];
                        const results = await Promise.all(endpoints.map({
                            "Banner.useEffect.loadSearchIndex": async (ep)=>{
                                try {
                                    const fullUrl = `${apiBaseUrl}${ep.url.startsWith('/') ? ep.url : '/' + ep.url}`;
                                    const res = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["fetchWithCache"])(fullUrl);
                                    if (res && res.success && Array.isArray(res.data)) {
                                        return res.data.map({
                                            "Banner.useEffect.loadSearchIndex": (item)=>({
                                                    _id: item._id,
                                                    name: item.name || item.hospitalName || item.stationName || item.productName || item.jobTitle || item.busServiceName || item.trainName || item.title || item.officeName || item.companyName || item.entrepreneurName || '',
                                                    subText: item.specialization || item.hospitalType || item.designation || item.houseType || item.category || item.address || item.location || '',
                                                    type: ep.type,
                                                    raw: item
                                                })
                                        }["Banner.useEffect.loadSearchIndex"]);
                                    }
                                    return [];
                                } catch (e) {
                                    return [];
                                }
                            }
                        }["Banner.useEffect.loadSearchIndex"]));
                        setAllSearchableData(results.flat().filter({
                            "Banner.useEffect.loadSearchIndex": (item)=>item.name
                        }["Banner.useEffect.loadSearchIndex"]));
                    } catch (err) {
                        console.warn('Search index load error:', err);
                    }
                }
            }["Banner.useEffect.loadSearchIndex"];
            loadSearchIndex();
        }
    }["Banner.useEffect"], [
        apiBaseUrl
    ]);
    // Handle outside click to close dropdown
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Banner.useEffect": ()=>{
            const handleClickOutside = {
                "Banner.useEffect.handleClickOutside": (e)=>{
                    if (searchRef.current && !searchRef.current.contains(e.target)) {
                        setShowDropdown(false);
                    }
                }
            }["Banner.useEffect.handleClickOutside"];
            document.addEventListener('mousedown', handleClickOutside);
            return ({
                "Banner.useEffect": ()=>document.removeEventListener('mousedown', handleClickOutside)
            })["Banner.useEffect"];
        }
    }["Banner.useEffect"], []);
    // Automatic banner slide timer
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Banner.useEffect": ()=>{
            if (bannerData.length === 0) return;
            const timer = setInterval({
                "Banner.useEffect.timer": ()=>{
                    setCurrentSlide({
                        "Banner.useEffect.timer": (prev)=>(prev + 1) % bannerData.length
                    }["Banner.useEffect.timer"]);
                }
            }["Banner.useEffect.timer"], 5000);
            return ({
                "Banner.useEffect": ()=>clearInterval(timer)
            })["Banner.useEffect"];
        }
    }["Banner.useEffect"], [
        bannerData.length
    ]);
    // Instant live search handler
    const handleSearchInput = (e)=>{
        const query = e.target.value;
        setSearchQuery(query);
        if (!query.trim()) {
            setSearchResults([]);
            setShowDropdown(false);
            return;
        }
        setIsSearching(true);
        const q = query.toLowerCase().trim();
        const filtered = allSearchableData.filter((item)=>{
            return item.name.toLowerCase().includes(q) || item.subText.toLowerCase().includes(q) || item.type.toLowerCase().includes(q);
        }).slice(0, 8); // Limit to top 8 matching results
        setSearchResults(filtered);
        setShowDropdown(true);
        setIsSearching(false);
    };
    const handleSearchSubmit = (e)=>{
        e.preventDefault();
        setShowDropdown(false);
        if (searchQuery.trim()) {
            router.push(`/dashboard/entries?search=${encodeURIComponent(searchQuery.trim())}`);
        } else {
            router.push('/dashboard/entries');
        }
    };
    const handleResultClick = (item)=>{
        setShowDropdown(false);
        if (item.type === 'ক্যাটাগরি') {
            const slug = item.name.toLowerCase().trim().replace(/\s+/g, '-');
            router.push(`/category/${slug}`);
        } else {
            router.push(`/dashboard/entries?search=${encodeURIComponent(item.name)}`);
        }
    };
    const currentBanner = bannerData[currentSlide] || null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative w-full m-0 rounded-none md:rounded-3xl bg-[#111111] border-0 md:border border-[#E5E7EB] shadow-none md:shadow-lg overflow-hidden min-h-[260px] sm:min-h-[340px] md:min-h-[500px] flex flex-col justify-between px-3 py-5 sm:p-8 md:p-14 lg:p-16",
        children: [
            bannerData.length > 0 ? bannerData.map((banner, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: `absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'}`,
                    children: [
                        banner.imageUrl && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                            src: banner.imageUrl,
                            alt: banner.title || 'Banner Image',
                            className: "w-full h-full object-cover object-center",
                            onError: (e)=>{
                                e.target.style.opacity = '0';
                            }
                        }, void 0, false, {
                            fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                            lineNumber: 190,
                            columnNumber: 29
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/20"
                        }, void 0, false, {
                            fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                            lineNumber: 199,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, banner._id || index, true, {
                    fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                    lineNumber: 183,
                    columnNumber: 21
                }, ("TURBOPACK compile-time value", void 0))) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 bg-gradient-to-r from-gray-950 via-slate-900 to-black transition-opacity duration-1000 opacity-100",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/20"
                }, void 0, false, {
                    fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                    lineNumber: 204,
                    columnNumber: 21
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                lineNumber: 203,
                columnNumber: 17
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative z-10 max-w-3xl space-y-3 sm:space-y-4 md:space-y-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "inline-flex items-center space-x-2 bg-black/40 backdrop-blur-md border border-[#0E7C7B] text-white px-3 py-0.5 sm:px-4 sm:py-1.5 rounded-full text-xs sm:text-sm font-semibold shadow-xs",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#0E7C7B]"
                            }, void 0, false, {
                                fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                lineNumber: 212,
                                columnNumber: 21
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "দিনাজপুর স্মার্ট সিটি"
                            }, void 0, false, {
                                fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                lineNumber: 213,
                                columnNumber: 21
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                        lineNumber: 211,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "text-xl sm:text-3xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight drop-shadow-md",
                        children: currentBanner?.title || 'নতুনভাবে দেখুন প্রিয় দিনাজপুর'
                    }, void 0, false, {
                        fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                        lineNumber: 217,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs sm:text-sm md:text-lg text-gray-200 max-w-2xl leading-relaxed font-medium drop-shadow-xs",
                        children: currentBanner?.subtitle || 'প্রিয় শহরের প্রতিটি মুহূর্তকে আরও স্মার্টভাবে উপভোগ করার আধুনিক ডিজিটাল গেটওয়ে'
                    }, void 0, false, {
                        fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                        lineNumber: 222,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        ref: searchRef,
                        className: "relative max-w-xl",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                onSubmit: handleSearchSubmit,
                                className: "bg-white rounded-xl sm:rounded-2xl p-1 sm:p-2 flex items-center gap-1.5 sm:gap-2 border border-[#E5E7EB] shadow-xl mt-2 sm:mt-4 focus-within:border-[#0E7C7B] transition-colors",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "pl-2 sm:pl-3 text-[#0E7C7B]",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                            className: "w-4 h-4 sm:w-5 sm:h-5",
                                            fill: "none",
                                            stroke: "currentColor",
                                            viewBox: "0 0 24 24",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round",
                                                strokeWidth: "2",
                                                d: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                            }, void 0, false, {
                                                fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                                lineNumber: 231,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, void 0, false, {
                                            fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                            lineNumber: 230,
                                            columnNumber: 29
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, void 0, false, {
                                        fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                        lineNumber: 229,
                                        columnNumber: 25
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "text",
                                        value: searchQuery,
                                        onChange: handleSearchInput,
                                        onFocus: ()=>searchQuery.trim() && setShowDropdown(true),
                                        placeholder: "সেবা খুঁজুন — হাসপাতাল, বাস, বাজার দর...",
                                        className: "w-full text-[#111111] placeholder-[#6B7280] bg-transparent px-1 sm:px-2 py-1 sm:py-2 text-xs sm:text-base focus:outline-none font-medium"
                                    }, void 0, false, {
                                        fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                        lineNumber: 234,
                                        columnNumber: 25
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "submit",
                                        className: "px-3.5 py-1.5 sm:px-6 sm:py-2.5 rounded-lg sm:rounded-xl bg-[#0E7C7B] hover:opacity-90 text-white font-bold text-xs sm:text-sm shrink-0 transition-all shadow-xs",
                                        children: "খুঁজুন"
                                    }, void 0, false, {
                                        fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                        lineNumber: 242,
                                        columnNumber: 25
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                lineNumber: 228,
                                columnNumber: 21
                            }, ("TURBOPACK compile-time value", void 0)),
                            showDropdown && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl border border-[#E5E7EB] shadow-2xl overflow-hidden z-50 text-[#111111]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "p-3 bg-gray-50 border-b border-[#E5E7EB] flex items-center justify-between",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-xs font-bold text-[#111111]",
                                                children: [
                                                    'খোঁজা হচ্ছে: "',
                                                    searchQuery,
                                                    '"'
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                                lineNumber: 254,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-xs font-semibold text-[#0E7C7B]",
                                                children: [
                                                    searchResults.length,
                                                    " টি ফলাফল পাওয়া গেছে"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                                lineNumber: 257,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                        lineNumber: 253,
                                        columnNumber: 29
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    searchResults.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "max-h-80 overflow-y-auto divide-y divide-[#E5E7EB]",
                                        children: searchResults.map((item, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                onClick: ()=>handleResultClick(item),
                                                className: "p-3.5 hover:bg-teal-50/50 cursor-pointer flex items-center justify-between transition-colors group",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center space-x-3",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "w-8 h-8 rounded-lg bg-teal-50 border border-[#0E7C7B]/20 text-[#0E7C7B] flex items-center justify-center font-bold text-xs shrink-0 group-hover:bg-[#0E7C7B] group-hover:text-white transition-colors",
                                                                children: item.type.charAt(0)
                                                            }, void 0, false, {
                                                                fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                                                lineNumber: 271,
                                                                columnNumber: 49
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-sm font-bold text-[#111111] group-hover:text-[#0E7C7B] transition-colors",
                                                                        children: item.name
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                                                        lineNumber: 275,
                                                                        columnNumber: 53
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    item.subText && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-xs text-gray-500 truncate max-w-xs",
                                                                        children: item.subText
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                                                        lineNumber: 279,
                                                                        columnNumber: 57
                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                                                lineNumber: 274,
                                                                columnNumber: 49
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                                        lineNumber: 270,
                                                        columnNumber: 45
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-xs font-semibold px-2.5 py-1 rounded-full bg-gray-100 text-[#111111] group-hover:bg-[#0E7C7B] group-hover:text-white transition-colors shrink-0",
                                                        children: item.type
                                                    }, void 0, false, {
                                                        fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                                        lineNumber: 285,
                                                        columnNumber: 45
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, idx, true, {
                                                fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                                lineNumber: 265,
                                                columnNumber: 41
                                            }, ("TURBOPACK compile-time value", void 0)))
                                    }, void 0, false, {
                                        fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                        lineNumber: 263,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "p-6 text-center text-gray-500",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm font-medium",
                                                children: "কোন সরাসরি এন্ট্রি পাওয়া যায়নি"
                                            }, void 0, false, {
                                                fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                                lineNumber: 293,
                                                columnNumber: 37
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: handleSearchSubmit,
                                                className: "mt-2 text-xs font-bold text-[#0E7C7B] hover:underline",
                                                children: "সকল ডাটাতে বিস্তৃত সার্চ করুন →"
                                            }, void 0, false, {
                                                fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                                lineNumber: 294,
                                                columnNumber: 37
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                        lineNumber: 292,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                lineNumber: 252,
                                columnNumber: 25
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                        lineNumber: 227,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "pt-0.5 sm:pt-2",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/dashboard/entries",
                            className: "inline-flex items-center space-x-2 px-3.5 py-1.5 sm:px-5 sm:py-2.5 rounded-xl border border-white/40 hover:border-[#0E7C7B] bg-black/30 backdrop-blur-xs text-white hover:bg-[#0E7C7B] font-semibold text-xs sm:text-sm transition-all shadow-xs",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: "সেবাসমূহ দেখুন"
                                }, void 0, false, {
                                    fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                    lineNumber: 312,
                                    columnNumber: 25
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: "→"
                                }, void 0, false, {
                                    fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                    lineNumber: 313,
                                    columnNumber: 25
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                            lineNumber: 308,
                            columnNumber: 21
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                        lineNumber: 307,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                lineNumber: 209,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative z-10 flex items-center justify-center space-x-2 pt-4 sm:pt-6 md:pt-8",
                children: (bannerData.length > 0 ? bannerData : [
                    1,
                    2,
                    3
                ]).map((_, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>setCurrentSlide(idx),
                        className: `h-1.5 sm:h-2 rounded-full transition-all duration-300 ${idx === (bannerData.length > 0 ? currentSlide : 1) ? 'w-6 sm:w-8 bg-[#0E7C7B]' : 'w-2 sm:w-2.5 bg-white/40 hover:bg-white/80'}`,
                        "aria-label": `Slide ${idx + 1}`
                    }, idx, false, {
                        fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                        lineNumber: 321,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0)))
            }, void 0, false, {
                fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                lineNumber: 319,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
        lineNumber: 179,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
_s(Banner, "fFtGIm8+lbSuoge2YnAZ7ULe2aM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = Banner;
const __TURBOPACK__default__export__ = Banner;
var _c;
__turbopack_context__.k.register(_c, "Banner");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Components/Home/Topcategory/Topcategory.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/styled-jsx/style.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/cache.js [app-client] (ecmascript) <locals>");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
const Topcategory = ()=>{
    _s();
    let rawApiUrl = ("TURBOPACK compile-time value", "http://localhost:5000") || 'http://localhost:5000/api';
    if (!rawApiUrl.endsWith('/api') && !rawApiUrl.includes('/api/')) {
        rawApiUrl = rawApiUrl.replace(/\/+$/, '') + '/api';
    }
    const apiBaseUrl = rawApiUrl.replace(/\/+$/, '');
    const categoriesUrl = `${apiBaseUrl}/categories`;
    const [categories, setCategories] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    // Generate slug from category name (supports Bengali)
    const getCategorySlug = (name)=>{
        return name.toLowerCase().trim().replace(/\s+/g, '-').replace(/[^\w\u0980-\u09FF\-]+/g, '').replace(/\-\-+/g, '-');
    };
    // Get category icon from database
    const getCategoryIcon = (category)=>{
        return category.icon || null;
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Topcategory.useEffect": ()=>{
            // Immediate sync cache hydration on client mount
            try {
                const cached = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getCachedDataSync"])(categoriesUrl);
                if (cached && cached.success && Array.isArray(cached.data)) {
                    const topCategories = cached.data.filter({
                        "Topcategory.useEffect.topCategories": (cat)=>cat.status === 'active' && (cat.displayIn === 'topcategory' || cat.displayIn === 'both')
                    }["Topcategory.useEffect.topCategories"]).slice(0, 8);
                    if (topCategories.length > 0) {
                        setCategories(topCategories);
                        setLoading(false);
                    }
                }
            } catch (e) {}
            const fetchCategories = {
                "Topcategory.useEffect.fetchCategories": async ()=>{
                    try {
                        const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["fetchWithCache"])(categoriesUrl);
                        if (data && data.success && Array.isArray(data.data)) {
                            const topCategories = data.data.filter({
                                "Topcategory.useEffect.fetchCategories.topCategories": (cat)=>cat.status === 'active' && (cat.displayIn === 'topcategory' || cat.displayIn === 'both')
                            }["Topcategory.useEffect.fetchCategories.topCategories"]).slice(0, 8);
                            setCategories(topCategories);
                        }
                    } catch (error) {
                        console.error('Fetch error:', error.message);
                    } finally{
                        setLoading(false);
                    }
                }
            }["Topcategory.useEffect.fetchCategories"];
            fetchCategories();
        }
    }["Topcategory.useEffect"], [
        categoriesUrl
    ]);
    if (loading) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "py-4 sm:py-6 md:py-8",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mx-auto",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-4 lg:grid-cols-8",
                    children: [
                        ...Array(8)
                    ].map((_, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-col items-center justify-center animate-pulse",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mb-3 sm:mb-4 w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-md bg-gray-200"
                                }, void 0, false, {
                                    fileName: "[project]/Components/Home/Topcategory/Topcategory.jsx",
                                    lineNumber: 76,
                                    columnNumber: 33
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "h-4 w-16 bg-gray-200 rounded"
                                }, void 0, false, {
                                    fileName: "[project]/Components/Home/Topcategory/Topcategory.jsx",
                                    lineNumber: 77,
                                    columnNumber: 33
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, idx, true, {
                            fileName: "[project]/Components/Home/Topcategory/Topcategory.jsx",
                            lineNumber: 75,
                            columnNumber: 29
                        }, ("TURBOPACK compile-time value", void 0)))
                }, void 0, false, {
                    fileName: "[project]/Components/Home/Topcategory/Topcategory.jsx",
                    lineNumber: 73,
                    columnNumber: 21
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/Components/Home/Topcategory/Topcategory.jsx",
                lineNumber: 72,
                columnNumber: 17
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/Components/Home/Topcategory/Topcategory.jsx",
            lineNumber: 71,
            columnNumber: 13
        }, ("TURBOPACK compile-time value", void 0));
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "jsx-58038c0c3e9e9b96" + " " + "py-4 sm:py-6 md:py-8 ",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "jsx-58038c0c3e9e9b96" + " " + " mx-auto ",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "jsx-58038c0c3e9e9b96" + " " + "grid grid-cols-4 lg:grid-cols-8 ",
                    children: categories.map((category)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: `/category/${getCategorySlug(category.name)}`,
                            className: "group block",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "jsx-58038c0c3e9e9b96" + " " + "relative flex flex-col items-center justify-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-58038c0c3e9e9b96" + " " + "mb-3 sm:mb-4 w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-md flex items-center justify-center",
                                        children: getCategoryIcon(category) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            src: getCategoryIcon(category),
                                            alt: category.name,
                                            width: 80,
                                            height: 80,
                                            className: "w-full h-full object-contain",
                                            unoptimized: true
                                        }, void 0, false, {
                                            fileName: "[project]/Components/Home/Topcategory/Topcategory.jsx",
                                            lineNumber: 104,
                                            columnNumber: 41
                                        }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "jsx-58038c0c3e9e9b96" + " " + "w-full h-full flex items-center justify-center text-4xl",
                                            children: "📂"
                                        }, void 0, false, {
                                            fileName: "[project]/Components/Home/Topcategory/Topcategory.jsx",
                                            lineNumber: 113,
                                            columnNumber: 41
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, void 0, false, {
                                        fileName: "[project]/Components/Home/Topcategory/Topcategory.jsx",
                                        lineNumber: 102,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "jsx-58038c0c3e9e9b96" + " " + "text-sm sm:text-base md:text-lg font-extrabold text-[#111111] group-hover:text-[#0E7C7B] text-center transition-colors duration-300 leading-snug px-1",
                                        children: category.name
                                    }, void 0, false, {
                                        fileName: "[project]/Components/Home/Topcategory/Topcategory.jsx",
                                        lineNumber: 120,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Components/Home/Topcategory/Topcategory.jsx",
                                lineNumber: 100,
                                columnNumber: 29
                            }, ("TURBOPACK compile-time value", void 0))
                        }, category._id, false, {
                            fileName: "[project]/Components/Home/Topcategory/Topcategory.jsx",
                            lineNumber: 94,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0)))
                }, void 0, false, {
                    fileName: "[project]/Components/Home/Topcategory/Topcategory.jsx",
                    lineNumber: 92,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/Components/Home/Topcategory/Topcategory.jsx",
                lineNumber: 88,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                id: "58038c0c3e9e9b96",
                children: "@keyframes shimmer{0%{transform:translate(-100%)}to{transform:translate(100%)}}"
            }, void 0, false, void 0, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/Components/Home/Topcategory/Topcategory.jsx",
        lineNumber: 87,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
_s(Topcategory, "Ku/3fYTZ4p+HhLbl/Ex0fsiHh1U=");
_c = Topcategory;
const __TURBOPACK__default__export__ = Topcategory;
var _c;
__turbopack_context__.k.register(_c, "Topcategory");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Components/Home/Featured/Featured.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/cache.js [app-client] (ecmascript) <locals>");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
const Featured = ()=>{
    _s();
    let rawApiUrl = ("TURBOPACK compile-time value", "http://localhost:5000") || 'http://localhost:5000/api';
    if (!rawApiUrl.endsWith('/api') && !rawApiUrl.includes('/api/')) {
        rawApiUrl = rawApiUrl.replace(/\/+$/, '') + '/api';
    }
    const apiBaseUrl = rawApiUrl.replace(/\/+$/, '');
    const featuredUrl = `${apiBaseUrl}/featured`;
    const getInitialFeatured = ()=>{
        try {
            const cached = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getCachedDataSync"])(featuredUrl);
            if (cached?.success && Array.isArray(cached.data)) {
                return cached.data.filter((i)=>i.status === 'active').map((item)=>({
                        id: item._id,
                        image: item.imageUrl,
                        title: item.title,
                        subtitle: item.subtitle || '',
                        description: item.description || item.subtitle || item.title,
                        date: new Date(item.createdAt).toLocaleDateString('bn-BD', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                        }),
                        category: item.subtitle || 'ফিচার',
                        link: item.link || '#'
                    }));
            }
        } catch (e) {}
        return [];
    };
    const [selectedNews, setSelectedNews] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isModalOpen, setIsModalOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [featuredNews, setFeaturedNews] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    // Slider state
    const [currentIndex, setCurrentIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [isAnimating, setIsAnimating] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isPaused, setIsPaused] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const timerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    /* ── Hydrate & Fetch ── */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Featured.useEffect": ()=>{
            // Immediate sync cache hydration on client mount
            try {
                const cached = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getCachedDataSync"])(featuredUrl);
                if (cached?.success && Array.isArray(cached.data)) {
                    const items = cached.data.filter({
                        "Featured.useEffect.items": (i)=>i.status === 'active'
                    }["Featured.useEffect.items"]).map({
                        "Featured.useEffect.items": (item)=>({
                                id: item._id,
                                image: item.imageUrl,
                                title: item.title,
                                subtitle: item.subtitle || '',
                                description: item.description || item.subtitle || item.title,
                                date: new Date(item.createdAt).toLocaleDateString('bn-BD', {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                }),
                                category: item.subtitle || 'ফিচার',
                                link: item.link || '#'
                            })
                    }["Featured.useEffect.items"]);
                    if (items.length > 0) {
                        setFeaturedNews(items);
                        setLoading(false);
                    }
                }
            } catch (e) {}
            const fetchFeatured = {
                "Featured.useEffect.fetchFeatured": async ()=>{
                    try {
                        setError(null);
                        const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["fetchWithCache"])(featuredUrl);
                        if (data?.success && Array.isArray(data?.data)) {
                            const items = data.data.filter({
                                "Featured.useEffect.fetchFeatured.items": (i)=>i.status === 'active'
                            }["Featured.useEffect.fetchFeatured.items"]).map({
                                "Featured.useEffect.fetchFeatured.items": (item)=>({
                                        id: item._id,
                                        image: item.imageUrl,
                                        title: item.title,
                                        subtitle: item.subtitle || '',
                                        description: item.description || item.subtitle || item.title,
                                        date: new Date(item.createdAt).toLocaleDateString('bn-BD', {
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric'
                                        }),
                                        category: item.subtitle || 'ফিচার',
                                        link: item.link || '#'
                                    })
                            }["Featured.useEffect.fetchFeatured.items"]);
                            setFeaturedNews(items);
                        }
                    } catch (err) {
                        if (featuredNews.length === 0) {
                            setError(err.message);
                        }
                    } finally{
                        setLoading(false);
                    }
                }
            }["Featured.useEffect.fetchFeatured"];
            fetchFeatured();
        }
    }["Featured.useEffect"], [
        featuredUrl
    ]);
    /* ── Slide logic ── */ const slideTo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Featured.useCallback[slideTo]": (index)=>{
            if (isAnimating || featuredNews.length === 0) return;
            setIsAnimating(true);
            setCurrentIndex(index);
            setTimeout({
                "Featured.useCallback[slideTo]": ()=>setIsAnimating(false)
            }["Featured.useCallback[slideTo]"], 600);
        }
    }["Featured.useCallback[slideTo]"], [
        isAnimating,
        featuredNews.length
    ]);
    const slideNext = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Featured.useCallback[slideNext]": ()=>{
            slideTo((currentIndex + 1) % featuredNews.length);
        }
    }["Featured.useCallback[slideNext]"], [
        currentIndex,
        featuredNews.length,
        slideTo
    ]);
    const slidePrev = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Featured.useCallback[slidePrev]": ()=>{
            slideTo((currentIndex - 1 + featuredNews.length) % featuredNews.length);
        }
    }["Featured.useCallback[slidePrev]"], [
        currentIndex,
        featuredNews.length,
        slideTo
    ]);
    // Auto-play
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Featured.useEffect": ()=>{
            if (featuredNews.length <= 1 || isPaused || isModalOpen) return;
            timerRef.current = setInterval(slideNext, 3500);
            return ({
                "Featured.useEffect": ()=>clearInterval(timerRef.current)
            })["Featured.useEffect"];
        }
    }["Featured.useEffect"], [
        featuredNews.length,
        isPaused,
        isModalOpen,
        slideNext
    ]);
    /* ── Modal helpers ── */ const openModal = (news)=>{
        setSelectedNews(news);
        setIsModalOpen(true);
    };
    const closeModal = ()=>{
        setIsModalOpen(false);
        setSelectedNews(null);
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Featured.useEffect": ()=>{
            document.body.style.overflow = isModalOpen ? 'hidden' : 'unset';
            return ({
                "Featured.useEffect": ()=>{
                    document.body.style.overflow = 'unset';
                }
            })["Featured.useEffect"];
        }
    }["Featured.useEffect"], [
        isModalOpen
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Featured.useEffect": ()=>{
            const fn = {
                "Featured.useEffect.fn": (e)=>{
                    if (e.key === 'Escape') closeModal();
                }
            }["Featured.useEffect.fn"];
            if (isModalOpen) window.addEventListener('keydown', fn);
            return ({
                "Featured.useEffect": ()=>window.removeEventListener('keydown', fn)
            })["Featured.useEffect"];
        }
    }["Featured.useEffect"], [
        isModalOpen
    ]);
    /* ── Visible cards: show 4 at a time by duplicating ── */ // We show cards in a fixed 4-column window that slides
    const total = featuredNews.length;
    /* ── Loading skeleton ── */ if (loading) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "w-full bg-white",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex gap-0",
            children: [
                0,
                1,
                2,
                3
            ].map((i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex-1 h-52 bg-gray-100 animate-pulse",
                    style: {
                        animationDelay: `${i * 0.1}s`
                    }
                }, i, false, {
                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                    lineNumber: 156,
                    columnNumber: 21
                }, ("TURBOPACK compile-time value", void 0)))
        }, void 0, false, {
            fileName: "[project]/Components/Home/Featured/Featured.jsx",
            lineNumber: 154,
            columnNumber: 13
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/Components/Home/Featured/Featured.jsx",
        lineNumber: 153,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
    if (error) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col items-center justify-center py-14 text-center",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "font-semibold text-[#111111] mb-1",
                children: "তথ্য লোড করতে সমস্যা হয়েছে"
            }, void 0, false, {
                fileName: "[project]/Components/Home/Featured/Featured.jsx",
                lineNumber: 164,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-[#6B7280] text-sm",
                children: "দয়া করে পরে আবার চেষ্টা করুন"
            }, void 0, false, {
                fileName: "[project]/Components/Home/Featured/Featured.jsx",
                lineNumber: 165,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/Components/Home/Featured/Featured.jsx",
        lineNumber: 163,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
    if (featuredNews.length === 0) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col items-center justify-center py-14 text-center",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "font-semibold text-[#111111] mb-1",
                children: "কোন ফিচার পাওয়া যায়নি"
            }, void 0, false, {
                fileName: "[project]/Components/Home/Featured/Featured.jsx",
                lineNumber: 171,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-[#6B7280] text-sm",
                children: "শীঘ্রই নতুন ফিচার যুক্ত করা হবে"
            }, void 0, false, {
                fileName: "[project]/Components/Home/Featured/Featured.jsx",
                lineNumber: 172,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/Components/Home/Featured/Featured.jsx",
        lineNumber: 170,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
    // Build infinite-loop visible window: always show 4 cards (or fewer if total < 4)
    const visibleCount = Math.min(4, total);
    const getCard = (offset)=>featuredNews[(currentIndex + offset) % total];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "w-full bg-white overflow-hidden relative",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative w-full",
                onMouseEnter: ()=>setIsPaused(true),
                onMouseLeave: ()=>setIsPaused(false),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex w-full",
                        children: Array.from({
                            length: visibleCount
                        }).map((_, slot)=>{
                            const news = getCard(slot);
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "feat-card-slot",
                                style: {
                                    flex: `0 0 ${100 / visibleCount}%`,
                                    maxWidth: `${100 / visibleCount}%`,
                                    animation: 'featSlideIn 0.55s cubic-bezier(0.22,1,0.36,1) both',
                                    animationDelay: `${slot * 60}ms`
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>openModal(news),
                                    className: "feat-card group relative w-full h-52 md:h-60 lg:h-64 overflow-hidden border-none p-0 bg-transparent cursor-pointer text-left block",
                                    "aria-label": `বিস্তারিত দেখুন: ${news.title}`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                            src: news.image || '/logo1.png',
                                            alt: news.title,
                                            className: "absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110",
                                            loading: slot === 0 ? 'eager' : 'lazy',
                                            onError: (e)=>{
                                                e.target.src = '/logo1.png';
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                            lineNumber: 210,
                                            columnNumber: 37
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent transition-opacity duration-400 group-hover:opacity-95"
                                        }, void 0, false, {
                                            fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                            lineNumber: 219,
                                            columnNumber: 37
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "absolute top-0 left-0 h-[3px] bg-[#0E7C7B] w-0 group-hover:w-full transition-all duration-500 ease-out"
                                        }, void 0, false, {
                                            fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                            lineNumber: 222,
                                            columnNumber: 37
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "absolute top-[10%] right-0 w-px h-[80%] bg-white/15"
                                        }, void 0, false, {
                                            fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                            lineNumber: 225,
                                            columnNumber: 37
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "absolute inset-0 flex flex-col justify-end p-4 md:p-5",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "inline-flex self-start items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-[#0E7C7B] text-white mb-2.5",
                                                    children: news.category
                                                }, void 0, false, {
                                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                                    lineNumber: 230,
                                                    columnNumber: 41
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "text-white font-bold text-sm md:text-[15px] leading-snug line-clamp-2 mb-3 drop-shadow-sm",
                                                    children: news.title
                                                }, void 0, false, {
                                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                                    lineNumber: 235,
                                                    columnNumber: 41
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center justify-between gap-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-white/60 text-[11px] truncate",
                                                            children: news.date
                                                        }, void 0, false, {
                                                            fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                                            lineNumber: 241,
                                                            columnNumber: 45
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "feat-read-pill flex-shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[11px] font-semibold text-white bg-white/15 border border-white/25 backdrop-blur-sm transition-all duration-300 group-hover:bg-[#0E7C7B] group-hover:border-[#0E7C7B]",
                                                            children: [
                                                                "বিস্তারিত",
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                    className: "w-3 h-3 transition-transform duration-300 group-hover:translate-x-0.5",
                                                                    fill: "none",
                                                                    stroke: "currentColor",
                                                                    viewBox: "0 0 24 24",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                        strokeLinecap: "round",
                                                                        strokeLinejoin: "round",
                                                                        strokeWidth: "2.5",
                                                                        d: "M17 8l4 4m0 0l-4 4m4-4H3"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                                                        lineNumber: 245,
                                                                        columnNumber: 53
                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                }, void 0, false, {
                                                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                                                    lineNumber: 244,
                                                                    columnNumber: 49
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                                            lineNumber: 242,
                                                            columnNumber: 45
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                                    lineNumber: 240,
                                                    columnNumber: 41
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                            lineNumber: 228,
                                            columnNumber: 37
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                    lineNumber: 204,
                                    columnNumber: 33
                                }, ("TURBOPACK compile-time value", void 0))
                            }, `${currentIndex}-${slot}`, false, {
                                fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                lineNumber: 194,
                                columnNumber: 29
                            }, ("TURBOPACK compile-time value", void 0));
                        })
                    }, void 0, false, {
                        fileName: "[project]/Components/Home/Featured/Featured.jsx",
                        lineNumber: 190,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    total > visibleCount && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: slidePrev,
                                "aria-label": "আগের স্লাইড",
                                className: "feat-nav-btn absolute left-2 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white hover:bg-[#0E7C7B] hover:border-[#0E7C7B] transition-all duration-300 opacity-0 group-hover:opacity-100",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                    className: "w-4 h-4",
                                    fill: "none",
                                    stroke: "currentColor",
                                    viewBox: "0 0 24 24",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        strokeWidth: "2.5",
                                        d: "M15 19l-7-7 7-7"
                                    }, void 0, false, {
                                        fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                        lineNumber: 265,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                    lineNumber: 264,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                lineNumber: 259,
                                columnNumber: 25
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: slideNext,
                                "aria-label": "পরের স্লাইড",
                                className: "feat-nav-btn absolute right-2 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white hover:bg-[#0E7C7B] hover:border-[#0E7C7B] transition-all duration-300 opacity-0 group-hover:opacity-100",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                    className: "w-4 h-4",
                                    fill: "none",
                                    stroke: "currentColor",
                                    viewBox: "0 0 24 24",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        strokeWidth: "2.5",
                                        d: "M9 5l7 7-7 7"
                                    }, void 0, false, {
                                        fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                        lineNumber: 274,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                    lineNumber: 273,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                lineNumber: 268,
                                columnNumber: 25
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true)
                ]
            }, void 0, true, {
                fileName: "[project]/Components/Home/Featured/Featured.jsx",
                lineNumber: 184,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            total > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-center gap-1.5 py-2.5",
                children: featuredNews.map((_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>slideTo(i),
                        "aria-label": `স্লাইড ${i + 1}`,
                        className: `h-1.5 rounded-full transition-all duration-400 ${i === currentIndex ? 'w-6 bg-[#0E7C7B]' : 'w-1.5 bg-[#E5E7EB] hover:bg-[#6B7280]'}`
                    }, i, false, {
                        fileName: "[project]/Components/Home/Featured/Featured.jsx",
                        lineNumber: 285,
                        columnNumber: 25
                    }, ("TURBOPACK compile-time value", void 0)))
            }, void 0, false, {
                fileName: "[project]/Components/Home/Featured/Featured.jsx",
                lineNumber: 283,
                columnNumber: 17
            }, ("TURBOPACK compile-time value", void 0)),
            !isPaused && !isModalOpen && total > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "h-px w-full bg-[#E5E7EB] overflow-hidden",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "h-full bg-[#0E7C7B]",
                    style: {
                        animation: 'featProgress 3.5s linear forwards'
                    }
                }, currentIndex, false, {
                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                    lineNumber: 302,
                    columnNumber: 21
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/Components/Home/Featured/Featured.jsx",
                lineNumber: 301,
                columnNumber: 17
            }, ("TURBOPACK compile-time value", void 0)),
            isModalOpen && selectedNews && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                onClick: closeModal,
                className: "fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/75 backdrop-blur-[6px]",
                style: {
                    animation: 'featFadeIn 0.2s ease'
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    onClick: (e)=>e.stopPropagation(),
                    className: "relative bg-white rounded-2xl w-full max-w-[540px] max-h-[92vh] overflow-y-auto shadow-2xl",
                    style: {
                        animation: 'featModalUp 0.32s cubic-bezier(0.34,1.2,0.64,1)'
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "h-1 w-full bg-[#0E7C7B] rounded-t-2xl"
                        }, void 0, false, {
                            fileName: "[project]/Components/Home/Featured/Featured.jsx",
                            lineNumber: 323,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: closeModal,
                            "aria-label": "বন্ধ করুন",
                            className: "absolute top-3 right-3 z-10 flex items-center justify-center w-8 h-8 rounded-full border border-[#E5E7EB] bg-white text-[#111111] hover:bg-[#0E7C7B] hover:text-white hover:border-[#0E7C7B] transition-all duration-200 cursor-pointer",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                className: "w-4 h-4",
                                fill: "none",
                                stroke: "currentColor",
                                viewBox: "0 0 24 24",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    strokeWidth: "2.5",
                                    d: "M6 18L18 6M6 6l12 12"
                                }, void 0, false, {
                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                    lineNumber: 332,
                                    columnNumber: 33
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                lineNumber: 331,
                                columnNumber: 29
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/Components/Home/Featured/Featured.jsx",
                            lineNumber: 326,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "relative h-52 md:h-60 bg-gray-100 overflow-hidden",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    src: selectedNews.image || '/logo1.png',
                                    alt: selectedNews.title,
                                    fill: true,
                                    className: "object-cover",
                                    unoptimized: true,
                                    onError: (e)=>{
                                        e.target.src = '/logo1.png';
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                    lineNumber: 338,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "absolute inset-0 bg-gradient-to-t from-black/55 to-transparent"
                                }, void 0, false, {
                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                    lineNumber: 346,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "absolute bottom-3 left-4",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "inline-block px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-[#0E7C7B] text-white",
                                        children: selectedNews.category
                                    }, void 0, false, {
                                        fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                        lineNumber: 348,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                    lineNumber: 347,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Components/Home/Featured/Featured.jsx",
                            lineNumber: 337,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "p-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-1.5 mb-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                            className: "w-3.5 h-3.5 text-[#0E7C7B]",
                                            fill: "none",
                                            stroke: "currentColor",
                                            viewBox: "0 0 24 24",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round",
                                                strokeWidth: "2",
                                                d: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                            }, void 0, false, {
                                                fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                                lineNumber: 359,
                                                columnNumber: 37
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, void 0, false, {
                                            fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                            lineNumber: 358,
                                            columnNumber: 33
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-[#6B7280] text-[13px]",
                                            children: selectedNews.date
                                        }, void 0, false, {
                                            fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                            lineNumber: 361,
                                            columnNumber: 33
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                    lineNumber: 357,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "text-[#111111] font-bold text-lg md:text-xl leading-snug mb-4",
                                    children: selectedNews.title
                                }, void 0, false, {
                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                    lineNumber: 365,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "h-px bg-[#E5E7EB] mb-4"
                                }, void 0, false, {
                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                    lineNumber: 370,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-[#374151] text-[15px] leading-relaxed mb-7",
                                    children: selectedNews.description
                                }, void 0, false, {
                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                    lineNumber: 373,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center justify-end gap-2.5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: closeModal,
                                            className: "px-5 py-2.5 rounded-lg border border-[#E5E7EB] bg-white text-[#6B7280] text-sm font-medium hover:border-[#111111] hover:text-[#111111] transition-all duration-200 cursor-pointer",
                                            children: "বন্ধ করুন"
                                        }, void 0, false, {
                                            fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                            lineNumber: 379,
                                            columnNumber: 33
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: selectedNews.link,
                                            onClick: closeModal,
                                            className: "inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#0E7C7B] text-white text-sm font-semibold hover:bg-[#0a6665] transition-colors duration-200 no-underline",
                                            children: [
                                                "সম্পূর্ণ পড়ুন",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                    className: "w-3.5 h-3.5",
                                                    fill: "none",
                                                    stroke: "currentColor",
                                                    viewBox: "0 0 24 24",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                        strokeLinecap: "round",
                                                        strokeLinejoin: "round",
                                                        strokeWidth: "2.5",
                                                        d: "M17 8l4 4m0 0l-4 4m4-4H3"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                                        lineNumber: 392,
                                                        columnNumber: 41
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                }, void 0, false, {
                                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                                    lineNumber: 391,
                                                    columnNumber: 37
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                            lineNumber: 385,
                                            columnNumber: 33
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                    lineNumber: 378,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Components/Home/Featured/Featured.jsx",
                            lineNumber: 355,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                    lineNumber: 317,
                    columnNumber: 21
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/Components/Home/Featured/Featured.jsx",
                lineNumber: 312,
                columnNumber: 17
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
                children: `
                .feat-card-slot:hover .feat-nav-btn,
                .feat-card-slot:hover ~ .feat-nav-btn {
                    opacity: 1;
                }
                /* Nav arrows reveal on section hover */
                section:hover .feat-nav-btn {
                    opacity: 1 !important;
                }

                @keyframes featSlideIn {
                    from {
                        opacity: 0;
                        transform: translateX(32px);
                        filter: blur(2px);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0);
                        filter: blur(0px);
                    }
                }

                @keyframes featProgress {
                    from { width: 0%; }
                    to   { width: 100%; }
                }

                @keyframes featFadeIn {
                    from { opacity: 0; }
                    to   { opacity: 1; }
                }

                @keyframes featModalUp {
                    from { opacity: 0; transform: translateY(28px) scale(0.96); }
                    to   { opacity: 1; transform: translateY(0)     scale(1);   }
                }

                /* Responsive card height */
                @media (max-width: 640px) {
                    .feat-card-slot {
                        flex: 0 0 50% !important;
                        max-width: 50% !important;
                    }
                    .feat-card {
                        height: 11rem !important;
                    }
                }
            `
            }, void 0, false, {
                fileName: "[project]/Components/Home/Featured/Featured.jsx",
                lineNumber: 402,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/Components/Home/Featured/Featured.jsx",
        lineNumber: 181,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
_s(Featured, "ygeZO/gnaS8S0IoVVYL9hWVcJk0=");
_c = Featured;
const __TURBOPACK__default__export__ = Featured;
var _c;
__turbopack_context__.k.register(_c, "Featured");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Components/Home/Allcategory/Allcategory.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/styled-jsx/style.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/cache.js [app-client] (ecmascript) <locals>");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
const Allcategory = ()=>{
    _s();
    let rawApiUrl = ("TURBOPACK compile-time value", "http://localhost:5000") || 'http://localhost:5000/api';
    if (!rawApiUrl.endsWith('/api') && !rawApiUrl.includes('/api/')) {
        rawApiUrl = rawApiUrl.replace(/\/+$/, '') + '/api';
    }
    const apiBaseUrl = rawApiUrl.replace(/\/+$/, '');
    const categoriesUrl = `${apiBaseUrl}/categories`;
    const [categories, setCategories] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    // Generate slug from category name (supports Bengali)
    const getCategorySlug = (name)=>{
        return name.toLowerCase().trim().replace(/\s+/g, '-').replace(/[^\w\u0980-\u09FF\-]+/g, '').replace(/\-\-+/g, '-');
    };
    // Get category icon from database
    const getCategoryIcon = (category)=>{
        return category.icon || null;
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Allcategory.useEffect": ()=>{
            // Immediate sync cache hydration on client mount
            try {
                const cached = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getCachedDataSync"])(categoriesUrl);
                if (cached && cached.success && Array.isArray(cached.data)) {
                    const allCategories = cached.data.filter({
                        "Allcategory.useEffect.allCategories": (cat)=>cat.status === 'active' && (cat.displayIn === 'allcategory' || cat.displayIn === 'both')
                    }["Allcategory.useEffect.allCategories"]);
                    if (allCategories.length > 0) {
                        setCategories(allCategories);
                        setLoading(false);
                    }
                }
            } catch (e) {}
            const fetchCategories = {
                "Allcategory.useEffect.fetchCategories": async ()=>{
                    try {
                        const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["fetchWithCache"])(categoriesUrl);
                        if (data && data.success && Array.isArray(data.data)) {
                            const allCategories = data.data.filter({
                                "Allcategory.useEffect.fetchCategories.allCategories": (cat)=>cat.status === 'active' && (cat.displayIn === 'allcategory' || cat.displayIn === 'both')
                            }["Allcategory.useEffect.fetchCategories.allCategories"]);
                            setCategories(allCategories);
                        }
                    } catch (error) {
                        console.error('Fetch error:', error.message);
                    } finally{
                        setLoading(false);
                    }
                }
            }["Allcategory.useEffect.fetchCategories"];
            fetchCategories();
        }
    }["Allcategory.useEffect"], [
        categoriesUrl
    ]);
    if (loading) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "py-4 sm:py-6 md:py-8",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "container mx-auto ",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-4 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-3 sm:gap-4 md:gap-5",
                    children: [
                        ...Array(18)
                    ].map((_, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-col items-center justify-center animate-pulse",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mb-3 sm:mb-4 w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-md bg-gray-200"
                                }, void 0, false, {
                                    fileName: "[project]/Components/Home/Allcategory/Allcategory.jsx",
                                    lineNumber: 73,
                                    columnNumber: 33
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "h-4 w-16 bg-gray-200 rounded"
                                }, void 0, false, {
                                    fileName: "[project]/Components/Home/Allcategory/Allcategory.jsx",
                                    lineNumber: 74,
                                    columnNumber: 33
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, idx, true, {
                            fileName: "[project]/Components/Home/Allcategory/Allcategory.jsx",
                            lineNumber: 72,
                            columnNumber: 29
                        }, ("TURBOPACK compile-time value", void 0)))
                }, void 0, false, {
                    fileName: "[project]/Components/Home/Allcategory/Allcategory.jsx",
                    lineNumber: 70,
                    columnNumber: 21
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/Components/Home/Allcategory/Allcategory.jsx",
                lineNumber: 69,
                columnNumber: 17
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/Components/Home/Allcategory/Allcategory.jsx",
            lineNumber: 68,
            columnNumber: 13
        }, ("TURBOPACK compile-time value", void 0));
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "jsx-58038c0c3e9e9b96" + " " + "py-4 sm:py-6 md:py-8",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "jsx-58038c0c3e9e9b96" + " " + "container mx-auto ",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "jsx-58038c0c3e9e9b96" + " " + "grid grid-cols-4 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-3 sm:gap-4 md:gap-5",
                    children: categories.map((category)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: `/category/${getCategorySlug(category.name)}`,
                            className: "group block",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "jsx-58038c0c3e9e9b96" + " " + "relative flex flex-col items-center justify-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-58038c0c3e9e9b96" + " " + "mb-3 sm:mb-4 w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-md flex items-center justify-center",
                                        children: getCategoryIcon(category) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            src: getCategoryIcon(category),
                                            alt: category.name,
                                            width: 80,
                                            height: 80,
                                            className: "w-full h-full object-contain",
                                            unoptimized: true
                                        }, void 0, false, {
                                            fileName: "[project]/Components/Home/Allcategory/Allcategory.jsx",
                                            lineNumber: 99,
                                            columnNumber: 41
                                        }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "jsx-58038c0c3e9e9b96" + " " + "w-full h-full flex items-center justify-center text-4xl",
                                            children: "📂"
                                        }, void 0, false, {
                                            fileName: "[project]/Components/Home/Allcategory/Allcategory.jsx",
                                            lineNumber: 108,
                                            columnNumber: 41
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, void 0, false, {
                                        fileName: "[project]/Components/Home/Allcategory/Allcategory.jsx",
                                        lineNumber: 97,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "jsx-58038c0c3e9e9b96" + " " + "text-sm sm:text-base md:text-lg font-extrabold text-[#111111] group-hover:text-[#0E7C7B] text-center transition-colors duration-300 leading-snug px-1",
                                        children: category.name
                                    }, void 0, false, {
                                        fileName: "[project]/Components/Home/Allcategory/Allcategory.jsx",
                                        lineNumber: 115,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Components/Home/Allcategory/Allcategory.jsx",
                                lineNumber: 95,
                                columnNumber: 29
                            }, ("TURBOPACK compile-time value", void 0))
                        }, category._id, false, {
                            fileName: "[project]/Components/Home/Allcategory/Allcategory.jsx",
                            lineNumber: 89,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0)))
                }, void 0, false, {
                    fileName: "[project]/Components/Home/Allcategory/Allcategory.jsx",
                    lineNumber: 87,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/Components/Home/Allcategory/Allcategory.jsx",
                lineNumber: 85,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                id: "58038c0c3e9e9b96",
                children: "@keyframes shimmer{0%{transform:translate(-100%)}to{transform:translate(100%)}}"
            }, void 0, false, void 0, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/Components/Home/Allcategory/Allcategory.jsx",
        lineNumber: 84,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
_s(Allcategory, "Ku/3fYTZ4p+HhLbl/Ex0fsiHh1U=");
_c = Allcategory;
const __TURBOPACK__default__export__ = Allcategory;
var _c;
__turbopack_context__.k.register(_c, "Allcategory");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=Components_Home_a8411fe1._.js.map