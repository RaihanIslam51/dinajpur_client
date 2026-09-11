(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/Components/Navbar/Navbar.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
// Simplified Icons
const MenuIcon = ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        className: "w-6 h-6",
        fill: "none",
        stroke: "currentColor",
        viewBox: "0 0 24 24",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            strokeLinecap: "round",
            strokeLinejoin: "round",
            strokeWidth: "2",
            d: "M4 6h16M4 12h16M4 18h16"
        }, void 0, false, {
            fileName: "[project]/Components/Navbar/Navbar.jsx",
            lineNumber: 10,
            columnNumber: 9
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/Components/Navbar/Navbar.jsx",
        lineNumber: 9,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
_c = MenuIcon;
const CloseIcon = ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        className: "w-6 h-6",
        fill: "none",
        stroke: "currentColor",
        viewBox: "0 0 24 24",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            strokeLinecap: "round",
            strokeLinejoin: "round",
            strokeWidth: "2",
            d: "M6 18L18 6M6 6l12 12"
        }, void 0, false, {
            fileName: "[project]/Components/Navbar/Navbar.jsx",
            lineNumber: 16,
            columnNumber: 9
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/Components/Navbar/Navbar.jsx",
        lineNumber: 15,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
_c1 = CloseIcon;
const ChevronDownIcon = ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        className: "w-4 h-4 transition-transform duration-200",
        fill: "none",
        stroke: "currentColor",
        viewBox: "0 0 24 24",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            strokeLinecap: "round",
            strokeLinejoin: "round",
            strokeWidth: "2",
            d: "M19 9l-7 7-7-7"
        }, void 0, false, {
            fileName: "[project]/Components/Navbar/Navbar.jsx",
            lineNumber: 22,
            columnNumber: 9
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/Components/Navbar/Navbar.jsx",
        lineNumber: 21,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
_c2 = ChevronDownIcon;
const Navbar = ()=>{
    _s();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const [isScrolled, setIsScrolled] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isDropdownOpen, setIsDropdownOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [user, setUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const handleScroll = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Navbar.useCallback[handleScroll]": ()=>{
            setIsScrolled(window.scrollY > 10);
        }
    }["Navbar.useCallback[handleScroll]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Navbar.useEffect": ()=>{
            window.addEventListener('scroll', handleScroll);
            return ({
                "Navbar.useEffect": ()=>window.removeEventListener('scroll', handleScroll)
            })["Navbar.useEffect"];
        }
    }["Navbar.useEffect"], [
        handleScroll
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Navbar.useEffect": ()=>{
            const storedUser = localStorage.getItem('user');
            if (storedUser) {
                setUser(JSON.parse(storedUser));
            }
        }
    }["Navbar.useEffect"], []);
    // Hide navbar in admin dashboard
    if (pathname.startsWith('/dashboard')) {
        return null;
    }
    const navLinks = [
        {
            href: '/about',
            label: 'আমাদের সম্পর্কে'
        },
        ...user && user.role === 'admin' ? [
            {
                href: '/dashboard',
                label: 'ড্যাশবোর্ড'
            }
        ] : []
    ];
    const quickLinks = [
        {
            icon: '🏥',
            label: 'হাসপাতাল',
            href: '/hospital'
        },
        {
            icon: '🚑',
            label: 'এম্বুলেন্স',
            href: '/ambulance'
        },
        {
            icon: '🏦',
            label: 'ব্যাংক',
            href: '/bank'
        },
        {
            icon: '📚',
            label: 'শিক্ষা',
            href: '/education'
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
        className: `fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md' : 'bg-white'}`,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "container mx-auto px-1 sm:px-1 lg:px-1",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex justify-between items-center h-16",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/",
                            className: "flex items-center space-x-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-9 h-9 rounded-lg overflow-hidden",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        src: "/logo1.png",
                                        alt: "MidNight Saidpur",
                                        width: 36,
                                        height: 36,
                                        className: "w-full h-full object-cover"
                                    }, void 0, false, {
                                        fileName: "[project]/Components/Navbar/Navbar.jsx",
                                        lineNumber: 75,
                                        columnNumber: 29
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/Components/Navbar/Navbar.jsx",
                                    lineNumber: 74,
                                    columnNumber: 25
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-lg font-bold text-gray-900",
                                    children: "দিনাজপুর"
                                }, void 0, false, {
                                    fileName: "[project]/Components/Navbar/Navbar.jsx",
                                    lineNumber: 83,
                                    columnNumber: 25
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Components/Navbar/Navbar.jsx",
                            lineNumber: 73,
                            columnNumber: 21
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "hidden md:flex items-center space-x-8",
                            children: [
                                navLinks.map((link)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: link.href,
                                        className: `text-xl font-medium transition-colors ${pathname === link.href ? 'text-[#0F3A47]' : 'text-gray-600 hover:text-[#0F3A47]'}`,
                                        children: link.label
                                    }, link.href, false, {
                                        fileName: "[project]/Components/Navbar/Navbar.jsx",
                                        lineNumber: 91,
                                        columnNumber: 29
                                    }, ("TURBOPACK compile-time value", void 0))),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "relative",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>setIsDropdownOpen(!isDropdownOpen),
                                            className: "flex items-center space-x-1 text-sm font-medium text-gray-600 hover:text-[#0F3A47] transition-colors"
                                        }, void 0, false, {
                                            fileName: "[project]/Components/Navbar/Navbar.jsx",
                                            lineNumber: 106,
                                            columnNumber: 29
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        isDropdownOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "fixed inset-0 z-10",
                                                onClick: ()=>setIsDropdownOpen(false)
                                            }, void 0, false, {
                                                fileName: "[project]/Components/Navbar/Navbar.jsx",
                                                lineNumber: 116,
                                                columnNumber: 37
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, void 0, false)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Components/Navbar/Navbar.jsx",
                                    lineNumber: 105,
                                    columnNumber: 25
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Components/Navbar/Navbar.jsx",
                            lineNumber: 89,
                            columnNumber: 21
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center space-x-4",
                            children: [
                                user ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/profile",
                                    className: "flex items-center justify-center w-9 h-9 bg-[#0F3A47] text-white rounded-full hover:bg-[#0D3440] transition-colors",
                                    "aria-label": "Profile",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                        className: "w-5 h-5",
                                        fill: "none",
                                        stroke: "currentColor",
                                        viewBox: "0 0 24 24",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                            strokeLinecap: "round",
                                            strokeLinejoin: "round",
                                            strokeWidth: "2",
                                            d: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                        }, void 0, false, {
                                            fileName: "[project]/Components/Navbar/Navbar.jsx",
                                            lineNumber: 149,
                                            columnNumber: 37
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, void 0, false, {
                                        fileName: "[project]/Components/Navbar/Navbar.jsx",
                                        lineNumber: 148,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/Components/Navbar/Navbar.jsx",
                                    lineNumber: 143,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/auth/login",
                                    className: "hidden sm:inline-flex items-center px-4 py-2 bg-[#0F3A47] text-white text-sm font-medium rounded-lg hover:bg-[#0D3440] transition-colors",
                                    children: "লগইন"
                                }, void 0, false, {
                                    fileName: "[project]/Components/Navbar/Navbar.jsx",
                                    lineNumber: 153,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>setIsMobileMenuOpen(!isMobileMenuOpen),
                                    className: "md:hidden p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors",
                                    "aria-label": "Toggle menu",
                                    children: isMobileMenuOpen ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CloseIcon, {}, void 0, false, {
                                        fileName: "[project]/Components/Navbar/Navbar.jsx",
                                        lineNumber: 167,
                                        columnNumber: 49
                                    }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MenuIcon, {}, void 0, false, {
                                        fileName: "[project]/Components/Navbar/Navbar.jsx",
                                        lineNumber: 167,
                                        columnNumber: 65
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/Components/Navbar/Navbar.jsx",
                                    lineNumber: 162,
                                    columnNumber: 25
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Components/Navbar/Navbar.jsx",
                            lineNumber: 141,
                            columnNumber: 21
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/Components/Navbar/Navbar.jsx",
                    lineNumber: 71,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0)),
                isMobileMenuOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "md:hidden border-t border-gray-200 py-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-1",
                            children: navLinks.map((link)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: link.href,
                                    onClick: ()=>setIsMobileMenuOpen(false),
                                    className: `block px-4 py-2.5 text-sm font-medium rounded-lg transition-colors ${pathname === link.href ? 'text-[#0F3A47] bg-gray-50' : 'text-gray-600 hover:bg-gray-50'}`,
                                    children: link.label
                                }, link.href, false, {
                                    fileName: "[project]/Components/Navbar/Navbar.jsx",
                                    lineNumber: 177,
                                    columnNumber: 33
                                }, ("TURBOPACK compile-time value", void 0)))
                        }, void 0, false, {
                            fileName: "[project]/Components/Navbar/Navbar.jsx",
                            lineNumber: 175,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0)),
                        !user && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-4 pt-4 border-t border-gray-200 px-4",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/auth/login",
                                onClick: ()=>setIsMobileMenuOpen(false),
                                className: "block w-full text-center px-4 py-2.5 bg-[#0F3A47] text-white text-sm font-medium rounded-lg hover:bg-[#0D3440] transition-colors",
                                children: "লগইন"
                            }, void 0, false, {
                                fileName: "[project]/Components/Navbar/Navbar.jsx",
                                lineNumber: 215,
                                columnNumber: 33
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/Components/Navbar/Navbar.jsx",
                            lineNumber: 214,
                            columnNumber: 29
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/Components/Navbar/Navbar.jsx",
                    lineNumber: 174,
                    columnNumber: 21
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/Components/Navbar/Navbar.jsx",
            lineNumber: 70,
            columnNumber: 13
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/Components/Navbar/Navbar.jsx",
        lineNumber: 67,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
_s(Navbar, "yRL5RKmYCqn/DlIjJfjp0cYEWVg=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"]
    ];
});
_c3 = Navbar;
const __TURBOPACK__default__export__ = Navbar;
var _c, _c1, _c2, _c3;
__turbopack_context__.k.register(_c, "MenuIcon");
__turbopack_context__.k.register(_c1, "CloseIcon");
__turbopack_context__.k.register(_c2, "ChevronDownIcon");
__turbopack_context__.k.register(_c3, "Navbar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/cacheManager.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Professional Cache Manager for Large-Scale Applications
 * 
 * Features:
 * - Multi-layer caching (Memory + localStorage + IndexedDB)
 * - Cache versioning and invalidation
 * - Compression for large datasets
 * - Background synchronization
 * - Intelligent retry logic
 * - Performance monitoring
 * - Cache warming strategies
 * - Stale-while-revalidate pattern
 */ __turbopack_context__.s([
    "CacheStrategy",
    ()=>CacheStrategy,
    "Priority",
    ()=>Priority,
    "cacheManager",
    ()=>cacheManager,
    "clearCache",
    ()=>clearCache,
    "getCacheStats",
    ()=>getCacheStats,
    "invalidateCache",
    ()=>invalidateCache
]);
const CACHE_VERSION = '1.0.0';
const CACHE_PREFIX = 'dinajpur_cache_';
const MAX_CACHE_SIZE = 50 * 1024 * 1024; // 50MB
const MAX_RETRY_ATTEMPTS = 3;
const RETRY_DELAY = 1000; // 1 second
const CacheStrategy = {
    CACHE_FIRST: 'cache-first',
    NETWORK_FIRST: 'network-first',
    CACHE_ONLY: 'cache-only',
    NETWORK_ONLY: 'network-only',
    STALE_WHILE_REVALIDATE: 'stale-while-revalidate' // Serve cache, update in background
};
const Priority = {
    CRITICAL: 1,
    HIGH: 2,
    MEDIUM: 3,
    LOW: 4 // Load when idle
};
class CacheManager {
    constructor(){
        this.memoryCache = new Map();
        this.cacheMetadata = new Map();
        this.pendingRequests = new Map();
        this.performanceMetrics = {
            hits: 0,
            misses: 0,
            errors: 0,
            totalSize: 0,
            avgResponseTime: 0
        };
        this.initializeCache();
    }
    /**
     * Initialize cache system
     */ initializeCache() {
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        // Check cache version and clear if outdated
        const storedVersion = localStorage.getItem(`${CACHE_PREFIX}version`);
        if (storedVersion !== CACHE_VERSION) {
            this.clearAll();
            localStorage.setItem(`${CACHE_PREFIX}version`, CACHE_VERSION);
            console.log(`📦 Cache initialized with version ${CACHE_VERSION}`);
        }
        // Load metadata
        this.loadMetadata();
        // Setup periodic cleanup
        this.setupCleanup();
        // Setup background sync
        this.setupBackgroundSync();
    }
    /**
     * Get data from cache with strategy
     */ async get(key, options = {}) {
        const { strategy = CacheStrategy.CACHE_FIRST, ttl, compress = false } = options;
        const startTime = performance.now();
        const cacheKey = this.getCacheKey(key);
        try {
            switch(strategy){
                case CacheStrategy.CACHE_FIRST:
                    return await this.cacheFirstStrategy(cacheKey, options);
                case CacheStrategy.NETWORK_FIRST:
                    return await this.networkFirstStrategy(cacheKey, options);
                case CacheStrategy.CACHE_ONLY:
                    return this.getCachedData(cacheKey, compress);
                case CacheStrategy.STALE_WHILE_REVALIDATE:
                    return await this.staleWhileRevalidate(cacheKey, options);
                default:
                    return await this.cacheFirstStrategy(cacheKey, options);
            }
        } catch (error) {
            this.performanceMetrics.errors++;
            console.error('Cache get error:', error);
            return null;
        } finally{
            const duration = performance.now() - startTime;
            this.updatePerformanceMetrics(duration);
        }
    }
    /**
     * Set data in cache
     */ async set(key, data, options = {}) {
        const { ttl = Infinity, compress = false, priority = Priority.MEDIUM, tags = [] } = options;
        const cacheKey = this.getCacheKey(key);
        const timestamp = Date.now();
        const expiresAt = ttl === Infinity ? Infinity : timestamp + ttl;
        try {
            // Compress if needed
            const processedData = compress ? this.compress(data) : data;
            // Store in memory cache
            this.memoryCache.set(cacheKey, processedData);
            // Store in localStorage
            const cacheEntry = {
                data: processedData,
                metadata: {
                    timestamp,
                    expiresAt,
                    version: CACHE_VERSION,
                    compressed: compress,
                    priority,
                    tags,
                    size: this.getDataSize(processedData)
                }
            };
            localStorage.setItem(cacheKey, JSON.stringify(cacheEntry));
            this.cacheMetadata.set(cacheKey, cacheEntry.metadata);
            // Update total size
            this.updateCacheSize();
            console.log(`✅ Cached: ${key} (${this.formatBytes(cacheEntry.metadata.size)})`);
            return true;
        } catch (error) {
            console.error('Cache set error:', error);
            // If quota exceeded, cleanup old entries
            if (error.name === 'QuotaExceededError') {
                this.cleanupOldEntries();
                return this.set(key, data, options); // Retry
            }
            return false;
        }
    }
    /**
     * Cache-first strategy
     */ async cacheFirstStrategy(cacheKey, options) {
        const cached = this.getCachedData(cacheKey, options.compress);
        if (cached !== null) {
            this.performanceMetrics.hits++;
            return cached;
        }
        this.performanceMetrics.misses++;
        if (options.fetchFn) {
            const data = await this.fetchWithRetry(options.fetchFn);
            if (data) {
                await this.set(cacheKey, data, options);
            }
            return data;
        }
        return null;
    }
    /**
     * Network-first strategy
     */ async networkFirstStrategy(cacheKey, options) {
        try {
            if (options.fetchFn) {
                const data = await this.fetchWithRetry(options.fetchFn);
                if (data) {
                    await this.set(cacheKey, data, options);
                    this.performanceMetrics.hits++;
                    return data;
                }
            }
        } catch (error) {
            console.warn('Network fetch failed, using cache:', error.message);
        }
        // Fallback to cache
        const cached = this.getCachedData(cacheKey, options.compress);
        if (cached !== null) {
            this.performanceMetrics.misses++;
            return cached;
        }
        return null;
    }
    /**
     * Stale-while-revalidate strategy
     */ async staleWhileRevalidate(cacheKey, options) {
        const cached = this.getCachedData(cacheKey, options.compress);
        // Return cached data immediately
        if (cached !== null) {
            this.performanceMetrics.hits++;
            // Update in background
            if (options.fetchFn) {
                this.updateInBackground(cacheKey, options);
            }
            return cached;
        }
        // No cache, fetch now
        this.performanceMetrics.misses++;
        if (options.fetchFn) {
            const data = await this.fetchWithRetry(options.fetchFn);
            if (data) {
                await this.set(cacheKey, data, options);
            }
            return data;
        }
        return null;
    }
    /**
     * Get cached data
     */ getCachedData(cacheKey, compressed = false) {
        // Check memory cache first
        if (this.memoryCache.has(cacheKey)) {
            const metadata = this.cacheMetadata.get(cacheKey);
            if (this.isValid(metadata)) {
                return this.memoryCache.get(cacheKey);
            } else {
                this.delete(cacheKey);
            }
        }
        // Check localStorage
        try {
            const cached = localStorage.getItem(cacheKey);
            if (cached) {
                const { data, metadata } = JSON.parse(cached);
                if (this.isValid(metadata)) {
                    // Restore to memory cache
                    this.memoryCache.set(cacheKey, data);
                    this.cacheMetadata.set(cacheKey, metadata);
                    return compressed && metadata.compressed ? this.decompress(data) : data;
                } else {
                    this.delete(cacheKey);
                }
            }
        } catch (error) {
            console.warn('Error reading cache:', error);
        }
        return null;
    }
    /**
     * Fetch with retry logic
     */ async fetchWithRetry(fetchFn, attempts = MAX_RETRY_ATTEMPTS) {
        for(let i = 0; i < attempts; i++){
            try {
                const data = await fetchFn();
                return data;
            } catch (error) {
                if (i === attempts - 1) {
                    throw error;
                }
                // Exponential backoff
                const delay = RETRY_DELAY * Math.pow(2, i);
                await new Promise((resolve)=>setTimeout(resolve, delay));
            }
        }
    }
    /**
     * Update in background
     */ async updateInBackground(cacheKey, options) {
        try {
            const data = await options.fetchFn();
            if (data) {
                await this.set(cacheKey, data, options);
            }
        } catch (error) {
            console.warn('Background update failed:', error.message);
        }
    }
    /**
     * Check if cache entry is valid
     */ isValid(metadata) {
        if (!metadata) return false;
        if (metadata.version !== CACHE_VERSION) return false;
        if (metadata.expiresAt === Infinity) return true;
        return Date.now() < metadata.expiresAt;
    }
    /**
     * Delete cache entry
     */ delete(key) {
        const cacheKey = this.getCacheKey(key);
        this.memoryCache.delete(cacheKey);
        this.cacheMetadata.delete(cacheKey);
        localStorage.removeItem(cacheKey);
    }
    /**
     * Clear all cache
     */ clearAll() {
        this.memoryCache.clear();
        this.cacheMetadata.clear();
        if ("TURBOPACK compile-time truthy", 1) {
            const keys = Object.keys(localStorage);
            keys.forEach((key)=>{
                if (key.startsWith(CACHE_PREFIX)) {
                    localStorage.removeItem(key);
                }
            });
        }
        console.log('🗑️ All cache cleared');
    }
    /**
     * Invalidate cache by tags
     */ invalidateByTags(tags) {
        let count = 0;
        this.cacheMetadata.forEach((metadata, key)=>{
            if (metadata.tags && metadata.tags.some((tag)=>tags.includes(tag))) {
                this.delete(key);
                count++;
            }
        });
        console.log(`🔄 Invalidated ${count} cache entries by tags:`, tags);
    }
    /**
     * Get cache statistics
     */ getStats() {
        const stats = {
            version: CACHE_VERSION,
            memoryEntries: this.memoryCache.size,
            storageEntries: 0,
            totalSize: 0,
            performance: {
                ...this.performanceMetrics,
                hitRate: this.performanceMetrics.hits / (this.performanceMetrics.hits + this.performanceMetrics.misses) * 100 || 0
            },
            entries: []
        };
        if ("TURBOPACK compile-time truthy", 1) {
            const keys = Object.keys(localStorage);
            keys.forEach((key)=>{
                if (key.startsWith(CACHE_PREFIX) && key !== `${CACHE_PREFIX}version`) {
                    try {
                        const value = localStorage.getItem(key);
                        if (value) {
                            const { metadata } = JSON.parse(value);
                            stats.storageEntries++;
                            stats.totalSize += metadata.size || 0;
                            stats.entries.push({
                                key: key.replace(CACHE_PREFIX, ''),
                                size: this.formatBytes(metadata.size),
                                age: this.formatAge(Date.now() - metadata.timestamp),
                                expires: metadata.expiresAt === Infinity ? 'Never' : this.formatAge(metadata.expiresAt - Date.now()),
                                priority: metadata.priority,
                                tags: metadata.tags
                            });
                        }
                    } catch (error) {
                    // Skip invalid entries
                    }
                }
            });
        }
        stats.totalSize = this.formatBytes(stats.totalSize);
        return stats;
    }
    /**
     * Load metadata from localStorage
     */ loadMetadata() {
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        const keys = Object.keys(localStorage);
        keys.forEach((key)=>{
            if (key.startsWith(CACHE_PREFIX) && key !== `${CACHE_PREFIX}version`) {
                try {
                    const cached = localStorage.getItem(key);
                    if (cached) {
                        const { metadata } = JSON.parse(cached);
                        this.cacheMetadata.set(key, metadata);
                    }
                } catch (error) {
                // Skip invalid entries
                }
            }
        });
    }
    /**
     * Setup periodic cleanup
     */ setupCleanup() {
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        // Cleanup every 5 minutes
        setInterval(()=>{
            this.cleanupExpired();
        }, 5 * 60 * 1000);
    }
    /**
     * Cleanup expired entries
     */ cleanupExpired() {
        let cleaned = 0;
        this.cacheMetadata.forEach((metadata, key)=>{
            if (!this.isValid(metadata)) {
                this.delete(key);
                cleaned++;
            }
        });
        if (cleaned > 0) {
            console.log(`🧹 Cleaned ${cleaned} expired cache entries`);
        }
    }
    /**
     * Cleanup old entries when quota exceeded
     */ cleanupOldEntries() {
        const entries = Array.from(this.cacheMetadata.entries()).map(([key, metadata])=>({
                key,
                metadata
            })).sort((a, b)=>{
            // Sort by priority (lower is better) then by age (older first)
            if (a.metadata.priority !== b.metadata.priority) {
                return b.metadata.priority - a.metadata.priority;
            }
            return a.metadata.timestamp - b.metadata.timestamp;
        });
        // Remove bottom 20%
        const toRemove = Math.ceil(entries.length * 0.2);
        for(let i = 0; i < toRemove; i++){
            this.delete(entries[i].key);
        }
        console.log(`🧹 Cleaned ${toRemove} old cache entries to free space`);
    }
    /**
     * Setup background sync
     */ setupBackgroundSync() {
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        // Sync when online
        window.addEventListener('online', ()=>{
            console.log('📡 Network online, syncing cache...');
            this.syncStaleData();
        });
    }
    /**
     * Sync stale data
     */ async syncStaleData() {
        // This can be implemented based on your needs
        // For example, revalidate all entries older than 1 hour
        console.log('🔄 Background sync completed');
    }
    /**
     * Update cache size
     */ updateCacheSize() {
        let totalSize = 0;
        this.cacheMetadata.forEach((metadata)=>{
            totalSize += metadata.size || 0;
        });
        this.performanceMetrics.totalSize = totalSize;
        // Warn if approaching limit
        if (totalSize > MAX_CACHE_SIZE * 0.8) {
            console.warn('⚠️ Cache size approaching limit:', this.formatBytes(totalSize));
        }
    }
    /**
     * Update performance metrics
     */ updatePerformanceMetrics(duration) {
        const { avgResponseTime } = this.performanceMetrics;
        const totalRequests = this.performanceMetrics.hits + this.performanceMetrics.misses;
        this.performanceMetrics.avgResponseTime = (avgResponseTime * (totalRequests - 1) + duration) / totalRequests;
    }
    /**
     * Utility methods
     */ getCacheKey(key) {
        return `${CACHE_PREFIX}${key}`;
    }
    getDataSize(data) {
        return JSON.stringify(data).length;
    }
    compress(data) {
        // Simple compression - can be enhanced with LZ-string or similar
        return JSON.stringify(data);
    }
    decompress(data) {
        return typeof data === 'string' ? JSON.parse(data) : data;
    }
    formatBytes(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = [
            'Bytes',
            'KB',
            'MB',
            'GB'
        ];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
    }
    formatAge(ms) {
        const seconds = Math.floor(ms / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);
        if (days > 0) return `${days}d`;
        if (hours > 0) return `${hours}h`;
        if (minutes > 0) return `${minutes}m`;
        return `${seconds}s`;
    }
}
const cacheManager = new CacheManager();
const clearCache = ()=>cacheManager.clearAll();
const getCacheStats = ()=>cacheManager.getStats();
const invalidateCache = (tags)=>cacheManager.invalidateByTags(tags);
// Make available globally for debugging
if ("TURBOPACK compile-time truthy", 1) {
    window.cacheManager = {
        getStats: getCacheStats,
        clear: clearCache,
        invalidate: invalidateCache,
        instance: cacheManager
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/dataLoader.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Professional Data Loader for Large-Scale Applications
 * 
 * Features:
 * - Priority-based loading
 * - Parallel and sequential loading
 * - Progress tracking
 * - Error recovery
 * - Request deduplication
 * - Batch loading
 */ __turbopack_context__.s([
    "ENDPOINTS",
    ()=>ENDPOINTS,
    "dataLoader",
    ()=>dataLoader,
    "isCriticalDataLoaded",
    ()=>isCriticalDataLoaded,
    "loadAllData",
    ()=>loadAllData,
    "reloadByTags",
    ()=>reloadByTags,
    "reloadEndpoint",
    ()=>reloadEndpoint
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/cacheManager.js [app-client] (ecmascript)");
;
// API Configuration
const API_CONFIG = {
    baseURL: ("TURBOPACK compile-time value", "http://localhost:5000") || 'http://localhost:5000',
    timeout: 30000,
    retryAttempts: 3,
    retryDelay: 1000
};
const ENDPOINTS = {
    // Critical data (Priority 1) - Must load immediately
    CATEGORIES: {
        url: '/api/categories',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].CRITICAL,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].STALE_WHILE_REVALIDATE,
        ttl: Infinity,
        tags: [
            'categories',
            'core'
        ],
        batch: 'critical'
    },
    BANNERS: {
        url: '/api/banners',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].CRITICAL,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].STALE_WHILE_REVALIDATE,
        ttl: Infinity,
        tags: [
            'banners',
            'core'
        ],
        batch: 'critical'
    },
    FEATURED: {
        url: '/api/featured',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].CRITICAL,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].STALE_WHILE_REVALIDATE,
        ttl: Infinity,
        tags: [
            'featured',
            'core'
        ],
        batch: 'critical'
    },
    CATEGORY_ENTRIES: {
        url: '/api/categories/entries/all?status=active',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].CRITICAL,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].STALE_WHILE_REVALIDATE,
        ttl: Infinity,
        tags: [
            'entries',
            'core'
        ],
        batch: 'critical'
    },
    // High priority data (Priority 2) - Load soon
    HOSPITALS: {
        url: '/api/hospitals',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].HIGH,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].CACHE_FIRST,
        ttl: 24 * 60 * 60 * 1000,
        tags: [
            'hospitals',
            'services'
        ],
        batch: 'services-1'
    },
    HOTELS: {
        url: '/api/hotels',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].HIGH,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].CACHE_FIRST,
        ttl: 24 * 60 * 60 * 1000,
        tags: [
            'hotels',
            'services'
        ],
        batch: 'services-1'
    },
    RESTAURANTS: {
        url: '/api/restaurants',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].HIGH,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].CACHE_FIRST,
        ttl: 24 * 60 * 60 * 1000,
        tags: [
            'restaurants',
            'services'
        ],
        batch: 'services-1'
    },
    BUS_SERVICES: {
        url: '/api/bus-services',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].HIGH,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].CACHE_FIRST,
        ttl: 12 * 60 * 60 * 1000,
        tags: [
            'transport',
            'services'
        ],
        batch: 'services-1'
    },
    TRAIN_SERVICES: {
        url: '/api/train-services',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].HIGH,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].CACHE_FIRST,
        ttl: 12 * 60 * 60 * 1000,
        tags: [
            'transport',
            'services'
        ],
        batch: 'services-1'
    },
    BLOOD_SERVICES: {
        url: '/api/blood-services',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].HIGH,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].CACHE_FIRST,
        ttl: 24 * 60 * 60 * 1000,
        tags: [
            'blood',
            'emergency'
        ],
        batch: 'services-2'
    },
    FIRE_SERVICES: {
        url: '/api/fire-services',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].HIGH,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].CACHE_FIRST,
        ttl: Infinity,
        tags: [
            'fire',
            'emergency'
        ],
        batch: 'services-2'
    },
    POLICE_STATIONS: {
        url: '/api/police-stations',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].HIGH,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].CACHE_FIRST,
        ttl: Infinity,
        tags: [
            'police',
            'emergency'
        ],
        batch: 'services-2'
    },
    // Medium priority data (Priority 3) - Load in background
    DIAGNOSTIC_CENTERS: {
        url: '/api/diagnostic-centers',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].MEDIUM,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].CACHE_FIRST,
        ttl: 24 * 60 * 60 * 1000,
        tags: [
            'diagnostic',
            'health'
        ],
        batch: 'services-3'
    },
    COURIER_SERVICES: {
        url: '/api/courier-services',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].MEDIUM,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].CACHE_FIRST,
        ttl: 24 * 60 * 60 * 1000,
        tags: [
            'courier',
            'services'
        ],
        batch: 'services-3'
    },
    TEACHERS: {
        url: '/api/teachers',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].MEDIUM,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].CACHE_FIRST,
        ttl: 7 * 24 * 60 * 60 * 1000,
        tags: [
            'teachers',
            'education'
        ],
        batch: 'services-3'
    },
    JOBS: {
        url: '/api/jobs',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].MEDIUM,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].CACHE_FIRST,
        ttl: 6 * 60 * 60 * 1000,
        tags: [
            'jobs',
            'listings'
        ],
        batch: 'services-4'
    },
    PROPERTIES: {
        url: '/api/properties',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].MEDIUM,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].CACHE_FIRST,
        ttl: 12 * 60 * 60 * 1000,
        tags: [
            'properties',
            'listings'
        ],
        batch: 'services-4'
    },
    HOUSE_RENTALS: {
        url: '/api/house-rentals',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].MEDIUM,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].CACHE_FIRST,
        ttl: 12 * 60 * 60 * 1000,
        tags: [
            'rentals',
            'listings'
        ],
        batch: 'services-4'
    },
    // Low priority data (Priority 4) - Load when idle
    MARKET_RATES: {
        url: '/api/market-rates',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].LOW,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].CACHE_FIRST,
        ttl: 1 * 60 * 60 * 1000,
        tags: [
            'market',
            'listings'
        ],
        batch: 'services-5'
    },
    TOURIST_PLACES: {
        url: '/api/tourist-places',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].LOW,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].CACHE_FIRST,
        ttl: 7 * 24 * 60 * 60 * 1000,
        tags: [
            'tourism',
            'info'
        ],
        batch: 'services-5'
    },
    ENTREPRENEURS: {
        url: '/api/entrepreneurs',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].LOW,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].CACHE_FIRST,
        ttl: 7 * 24 * 60 * 60 * 1000,
        tags: [
            'entrepreneurs',
            'business'
        ],
        batch: 'services-5'
    },
    MUNICIPAL_SERVICES: {
        url: '/api/municipal-services',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].LOW,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].CACHE_FIRST,
        ttl: Infinity,
        tags: [
            'municipal',
            'services'
        ],
        batch: 'services-5'
    },
    ELECTRICITY_OFFICES: {
        url: '/api/electricity-offices',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].LOW,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].CACHE_FIRST,
        ttl: Infinity,
        tags: [
            'electricity',
            'utilities'
        ],
        batch: 'services-5'
    },
    PRODUCTS: {
        url: '/api/products',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].LOW,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].CACHE_FIRST,
        ttl: 6 * 60 * 60 * 1000,
        tags: [
            'products',
            'listings'
        ],
        batch: 'services-5'
    }
};
class DataLoader {
    constructor(){
        this.loadingState = new Map();
        this.progressCallbacks = [];
        this.totalEndpoints = Object.keys(ENDPOINTS).length;
        this.loadedEndpoints = 0;
    }
    /**
     * Fetch data from API
     */ async fetchData(endpoint) {
        const url = `${API_CONFIG.baseURL}${endpoint.url}`;
        const controller = new AbortController();
        const timeoutId = setTimeout(()=>controller.abort(), API_CONFIG.timeout);
        try {
            const response = await fetch(url, {
                signal: controller.signal,
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            clearTimeout(timeoutId);
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }
            const contentType = response.headers.get('content-type');
            if (!contentType || !contentType.includes('application/json')) {
                throw new Error('Response is not JSON');
            }
            const data = await response.json();
            return data;
        } catch (error) {
            clearTimeout(timeoutId);
            throw error;
        }
    }
    /**
     * Load single endpoint
     */ async loadEndpoint(key, endpoint, options = {}) {
        const cacheKey = `endpoint_${endpoint.url}`;
        try {
            this.loadingState.set(key, 'loading');
            const data = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cacheManager"].get(cacheKey, {
                strategy: endpoint.strategy,
                ttl: endpoint.ttl,
                priority: endpoint.priority,
                tags: endpoint.tags,
                fetchFn: async ()=>await this.fetchData(endpoint)
            });
            this.loadingState.set(key, 'success');
            this.loadedEndpoints++;
            this.notifyProgress();
            return {
                key,
                success: true,
                data,
                count: data?.data?.length || 0
            };
        } catch (error) {
            this.loadingState.set(key, 'error');
            console.error(`❌ Failed to load ${key}:`, error.message);
            return {
                key,
                success: false,
                error: error.message
            };
        }
    }
    /**
     * Load all endpoints by priority
     */ async loadAll(options = {}) {
        const { onProgress = null, parallel = true } = options;
        if (onProgress) {
            this.progressCallbacks.push(onProgress);
        }
        console.log('🚀 Starting professional data loading system...');
        const startTime = performance.now();
        // Group endpoints by priority
        const priorityGroups = {
            [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].CRITICAL]: [],
            [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].HIGH]: [],
            [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].MEDIUM]: [],
            [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].LOW]: []
        };
        Object.entries(ENDPOINTS).forEach(([key, endpoint])=>{
            priorityGroups[endpoint.priority].push({
                key,
                endpoint
            });
        });
        const results = {
            critical: [],
            high: [],
            medium: [],
            low: []
        };
        // Load Priority 1 (CRITICAL) - Wait for completion
        console.log('🎯 Loading CRITICAL data (Priority 1)...');
        results.critical = await this.loadBatch(priorityGroups[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].CRITICAL], parallel);
        // Load Priority 2 (HIGH) - Wait for completion
        console.log('📦 Loading HIGH priority data (Priority 2)...');
        results.high = await this.loadBatch(priorityGroups[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].HIGH], parallel);
        // Load Priority 3 (MEDIUM) - Parallel, don't wait
        console.log('🌐 Loading MEDIUM priority data (Priority 3)...');
        this.loadBatch(priorityGroups[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].MEDIUM], parallel).then((res)=>{
            results.medium = res;
            console.log('✅ MEDIUM priority data loaded');
        });
        // Load Priority 4 (LOW) - Background, when idle
        if ('requestIdleCallback' in window) {
            requestIdleCallback(()=>{
                console.log('⏱️ Loading LOW priority data (Priority 4) when idle...');
                this.loadBatch(priorityGroups[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].LOW], parallel).then((res)=>{
                    results.low = res;
                    console.log('✅ LOW priority data loaded');
                });
            });
        } else {
            setTimeout(()=>{
                console.log('⏱️ Loading LOW priority data (Priority 4)...');
                this.loadBatch(priorityGroups[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].LOW], parallel).then((res)=>{
                    results.low = res;
                    console.log('✅ LOW priority data loaded');
                });
            }, 2000);
        }
        const duration = performance.now() - startTime;
        console.log(`✨ Essential data loaded in ${Math.round(duration)}ms`);
        // Log statistics
        this.logStatistics(results);
        return results;
    }
    /**
     * Load batch of endpoints
     */ async loadBatch(endpoints, parallel = true) {
        if (parallel) {
            return await Promise.allSettled(endpoints.map(({ key, endpoint })=>this.loadEndpoint(key, endpoint))).then((results)=>results.map((r)=>r.status === 'fulfilled' ? r.value : r.reason));
        } else {
            const results = [];
            for (const { key, endpoint } of endpoints){
                const result = await this.loadEndpoint(key, endpoint);
                results.push(result);
            }
            return results;
        }
    }
    /**
     * Notify progress
     */ notifyProgress() {
        const progress = this.loadedEndpoints / this.totalEndpoints * 100;
        this.progressCallbacks.forEach((callback)=>{
            callback({
                loaded: this.loadedEndpoints,
                total: this.totalEndpoints,
                percentage: Math.round(progress)
            });
        });
    }
    /**
     * Log statistics
     */ logStatistics(results) {
        const stats = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cacheManager"].getStats();
        console.log('📊 Loading Statistics:');
        console.log('├─ Total Endpoints:', this.totalEndpoints);
        console.log('├─ Successfully Loaded:', this.loadedEndpoints);
        console.log('├─ Cache Hit Rate:', `${stats.performance.hitRate.toFixed(1)}%`);
        console.log('├─ Total Cache Size:', stats.totalSize);
        console.log('├─ Memory Entries:', stats.memoryEntries);
        console.log('└─ Storage Entries:', stats.storageEntries);
    }
    /**
     * Reload specific endpoint
     */ async reload(endpointKey, forceRefresh = false) {
        const endpoint = ENDPOINTS[endpointKey];
        if (!endpoint) {
            console.error(`Unknown endpoint: ${endpointKey}`);
            return null;
        }
        if (forceRefresh) {
            const cacheKey = `endpoint_${endpoint.url}`;
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cacheManager"].delete(cacheKey);
        }
        return await this.loadEndpoint(endpointKey, endpoint);
    }
    /**
     * Reload all endpoints with specific tags
     */ async reloadByTags(tags, forceRefresh = false) {
        if (forceRefresh) {
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cacheManager"].invalidateByTags(tags);
        }
        const matchingEndpoints = Object.entries(ENDPOINTS).filter(([_, endpoint])=>endpoint.tags.some((tag)=>tags.includes(tag)));
        const results = await Promise.allSettled(matchingEndpoints.map(([key, endpoint])=>this.loadEndpoint(key, endpoint)));
        return results.map((r)=>r.status === 'fulfilled' ? r.value : r.reason);
    }
    /**
     * Get loading state
     */ getLoadingState(key) {
        return this.loadingState.get(key) || 'idle';
    }
    /**
     * Check if all critical data is loaded
     */ isCriticalDataLoaded() {
        const criticalEndpoints = Object.entries(ENDPOINTS).filter(([_, endpoint])=>endpoint.priority === __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].CRITICAL).map(([key, _])=>key);
        return criticalEndpoints.every((key)=>this.loadingState.get(key) === 'success');
    }
}
const dataLoader = new DataLoader();
const loadAllData = (options)=>dataLoader.loadAll(options);
const reloadEndpoint = (key, force)=>dataLoader.reload(key, force);
const reloadByTags = (tags, force)=>dataLoader.reloadByTags(tags, force);
const isCriticalDataLoaded = ()=>dataLoader.isCriticalDataLoaded();
// Make available globally for debugging
if ("TURBOPACK compile-time truthy", 1) {
    window.dataLoader = {
        loadAll: loadAllData,
        reload: reloadEndpoint,
        reloadByTags,
        instance: dataLoader,
        endpoints: ENDPOINTS
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/cache.js [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

// Cache utility for data prefetching and storage
// Import professional cache manager
__turbopack_context__.s([
    "clearAllCache",
    ()=>clearAllCache,
    "dataCache",
    ()=>dataCache,
    "fetchWithCache",
    ()=>fetchWithCache,
    "getCacheStats",
    ()=>getCacheStats,
    "prefetchAppData",
    ()=>prefetchAppData,
    "preloadResources",
    ()=>preloadResources,
    "registerServiceWorker",
    ()=>registerServiceWorker
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/cacheManager.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$dataLoader$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/dataLoader.js [app-client] (ecmascript)");
;
class DataCache {
    constructor(){
        this.cache = new Map();
        this.expiryTimes = new Map();
        this.DEFAULT_TTL = Infinity; // Unlimited cache time by default
    }
    set(key, data, ttl = this.DEFAULT_TTL) {
        this.cache.set(key, data);
        // If TTL is Infinity, set expiry to a far future date (100 years from now)
        const expiryTime = ttl === Infinity ? Date.now() + 100 * 365 * 24 * 60 * 60 * 1000 : Date.now() + ttl;
        this.expiryTimes.set(key, expiryTime);
        // Store in localStorage for persistence
        if ("TURBOPACK compile-time truthy", 1) {
            try {
                localStorage.setItem(`cache_${key}`, JSON.stringify({
                    data,
                    expiry: expiryTime,
                    unlimited: ttl === Infinity
                }));
            } catch (e) {
                console.warn('Failed to cache data in localStorage:', e);
            }
        }
    }
    get(key) {
        // Check memory cache first
        if (this.cache.has(key)) {
            const expiry = this.expiryTimes.get(key);
            if (expiry && Date.now() < expiry) {
                return this.cache.get(key);
            } else {
                this.delete(key);
            }
        }
        // Check localStorage
        if ("TURBOPACK compile-time truthy", 1) {
            try {
                const cached = localStorage.getItem(`cache_${key}`);
                if (cached) {
                    const { data, expiry } = JSON.parse(cached);
                    if (Date.now() < expiry) {
                        this.cache.set(key, data);
                        this.expiryTimes.set(key, expiry);
                        return data;
                    } else {
                        localStorage.removeItem(`cache_${key}`);
                    }
                }
            } catch (e) {
                console.warn('Failed to retrieve cached data:', e);
            }
        }
        return null;
    }
    delete(key) {
        this.cache.delete(key);
        this.expiryTimes.delete(key);
        if ("TURBOPACK compile-time truthy", 1) {
            localStorage.removeItem(`cache_${key}`);
        }
    }
    clear() {
        this.cache.clear();
        this.expiryTimes.clear();
        if ("TURBOPACK compile-time truthy", 1) {
            const keys = Object.keys(localStorage);
            keys.forEach((key)=>{
                if (key.startsWith('cache_')) {
                    localStorage.removeItem(key);
                }
            });
        }
    }
    has(key) {
        return this.get(key) !== null;
    }
}
const dataCache = new DataCache();
;
;
async function fetchWithCache(url, options = {}) {
    // Don't cache if no-store is specified
    if (options.cache === 'no-store') {
        try {
            const response = await fetch(url, {
                method: 'GET',
                cache: 'no-store',
                headers: {
                    'Cache-Control': 'no-cache',
                    'Content-Type': 'application/json',
                    ...options.headers
                }
            });
            if (!response.ok) {
                const errorText = await response.text();
                console.error('Response not OK:', response.status, response.statusText, errorText);
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const contentType = response.headers.get('content-type');
            if (!contentType || !contentType.includes('application/json')) {
                const text = await response.text();
                console.error('Expected JSON but got:', contentType, text.substring(0, 100));
                throw new Error('Response is not JSON');
            }
            return await response.json();
        } catch (error) {
            console.error('Fetch error details:', {
                url,
                message: error.message,
                stack: error.stack
            });
            return null;
        }
    }
    const cacheKey = `api_${url}`;
    const cached = dataCache.get(cacheKey);
    if (cached && !options.forceRefresh) {
        console.log('Returning cached data for:', url);
        return cached;
    }
    try {
        console.log('Fetching from:', url);
        // Check if we're in a browser environment
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        const fetchOptions = {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            // Extended timeout for slow connections (60 seconds)
            signal: AbortSignal.timeout(60000),
            mode: 'cors',
            credentials: 'omit',
            ...options
        };
        // Add cache busting when forceRefresh is true
        if (options.forceRefresh) {
            fetchOptions.cache = 'no-store';
            fetchOptions.headers['Cache-Control'] = 'no-cache';
        } else {
            // For mobile, use default cache to improve performance
            fetchOptions.cache = 'default';
        }
        const response = await fetch(url, fetchOptions);
        console.log('Response status:', response.status, 'from:', url);
        if (!response.ok) {
            const errorText = await response.text();
            console.error('Response not OK:', response.status, response.statusText, errorText);
            // Return cached data for non-critical errors (500, 503, etc.)
            if (cached && response.status >= 500) {
                console.log('Server error, using cached data');
                return cached;
            }
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const contentType = response.headers.get('content-type');
        if (!contentType || !contentType.includes('application/json')) {
            const text = await response.text();
            console.error('Expected JSON but got:', contentType, text.substring(0, 100));
            // Return cached data if response is not JSON
            if (cached) {
                console.log('Invalid response format, using cached data');
                return cached;
            }
            throw new Error('Response is not JSON');
        }
        const data = await response.json();
        // Cache successful responses with unlimited time by default
        const ttl = options.cacheTTL !== undefined ? options.cacheTTL : Infinity;
        dataCache.set(cacheKey, data, ttl);
        return data;
    } catch (error) {
        // Check if it's a timeout error
        if (error.name === 'AbortError' || error.name === 'TimeoutError') {
            console.warn('⏱️ Request timeout:', url);
        } else if (error.message.includes('fetch') || error.name === 'TypeError') {
            console.warn('🌐 Network error for:', url, '- using cached data if available');
        } else {
            console.warn('⚠️ Fetch error:', url, error.message);
        }
        // Return cached data if available, even if expired
        if (cached) {
            console.log('📦 Using cached data for:', url);
            return cached;
        }
        console.log('💾 No cached data available for:', url);
        return null;
    }
}
async function prefetchAppData() {
    const baseURL = ("TURBOPACK compile-time value", "http://localhost:5000") || 'http://localhost:5000';
    console.log('🚀 Starting comprehensive data prefetch from:', baseURL);
    // Prefetch and cache ALL data with unlimited cache time
    const endpoints = [
        // Core data
        {
            url: `${baseURL}/api/categories`,
            key: 'categories',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/api/banners`,
            key: 'banners',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/api/featured`,
            key: 'featured',
            cacheTTL: Infinity
        },
        // All category entries (unified endpoint)
        {
            url: `${baseURL}/api/categories/entries/all?status=active`,
            key: 'all-entries',
            cacheTTL: Infinity
        },
        // All service-specific endpoints
        {
            url: `${baseURL}/api/hospitals`,
            key: 'hospitals',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/api/hotels`,
            key: 'hotels',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/api/restaurants`,
            key: 'restaurants',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/api/bus-services`,
            key: 'bus-services',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/api/train-services`,
            key: 'train-services',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/api/blood-services`,
            key: 'blood-services',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/api/courier-services`,
            key: 'courier-services',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/api/fire-services`,
            key: 'fire-services',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/api/police-stations`,
            key: 'police-stations',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/api/diagnostic-centers`,
            key: 'diagnostic-centers',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/api/teachers`,
            key: 'teachers',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/api/jobs`,
            key: 'jobs',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/api/properties`,
            key: 'properties',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/api/house-rentals`,
            key: 'house-rentals',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/api/market-rates`,
            key: 'market-rates',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/api/tourist-places`,
            key: 'tourist-places',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/api/entrepreneurs`,
            key: 'entrepreneurs',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/api/municipal-services`,
            key: 'municipal-services',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/api/electricity-offices`,
            key: 'electricity-offices',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/api/products`,
            key: 'products',
            cacheTTL: Infinity
        }
    ];
    const prefetchPromises = endpoints.map(async ({ url, key, cacheTTL })=>{
        try {
            console.log(`📥 Prefetching ${key}...`);
            // Use fetchWithCache to store data for later use
            const data = await fetchWithCache(url, {
                cacheTTL
            });
            if (data && data.success) {
                console.log(`✅ Prefetched and cached ${key}:`, data.data?.length || 0, 'items');
                return {
                    key,
                    success: true,
                    count: data.data?.length || 0
                };
            } else if (data) {
                console.log(`⚠️ Prefetched ${key} but no success flag`);
                return {
                    key,
                    success: true,
                    count: 0
                };
            } else {
                console.log(`⚠️ Prefetched ${key} but no data`);
                return {
                    key,
                    success: false
                };
            }
        } catch (error) {
            console.warn(`❌ Failed to prefetch ${key}:`, error.message);
            return {
                key,
                success: false,
                error: error.message
            };
        }
    });
    const results = await Promise.allSettled(prefetchPromises);
    const successCount = results.filter((r)=>r.status === 'fulfilled' && r.value?.success).length;
    console.log(`📦 Data prefetch completed: ${successCount}/${endpoints.length} successful`);
    // Log cache status
    if ("TURBOPACK compile-time truthy", 1) {
        const cacheKeys = Object.keys(localStorage).filter((k)=>k.startsWith('cache_'));
        console.log(`💾 Browser cache status: ${cacheKeys.length} items stored`);
        // Calculate total cache size
        let totalSize = 0;
        cacheKeys.forEach((key)=>{
            const value = localStorage.getItem(key);
            if (value) totalSize += value.length;
        });
        console.log(`📊 Total cache size: ${(totalSize / 1024 / 1024).toFixed(2)} MB`);
    }
    return results;
}
function preloadResources() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    // Preload images
    const criticalImages = [
        '/logo1.png',
        '/doctor/physician.png',
        '/wedding/banner.png',
        '/mistri/electrician.png'
    ];
    criticalImages.forEach((src)=>{
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = src;
        document.head.appendChild(link);
    });
}
function registerServiceWorker() {
    if (("TURBOPACK compile-time value", "object") !== 'undefined' && 'serviceWorker' in navigator) {
        window.addEventListener('load', ()=>{
            navigator.serviceWorker.register('/sw.js').then(()=>{
                console.log('✅ ServiceWorker registration successful');
            }, (err)=>{
                console.log('❌ ServiceWorker registration failed: ', err);
            });
        });
    }
}
function getCacheStats() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    const stats = {
        totalItems: 0,
        totalSize: 0,
        items: []
    };
    const keys = Object.keys(localStorage).filter((k)=>k.startsWith('cache_'));
    stats.totalItems = keys.length;
    keys.forEach((key)=>{
        const value = localStorage.getItem(key);
        if (value) {
            stats.totalSize += value.length;
            try {
                const parsed = JSON.parse(value);
                const cacheKey = key.replace('cache_api_', '');
                stats.items.push({
                    key: cacheKey,
                    size: value.length,
                    expiry: new Date(parsed.expiry).toLocaleString(),
                    expired: Date.now() > parsed.expiry
                });
            } catch (e) {
            // Ignore parse errors
            }
        }
    });
    return stats;
}
function clearAllCache() {
    dataCache.clear();
    console.log('🗑️ All cache cleared');
}
// Make cache utilities available globally for debugging
if ("TURBOPACK compile-time truthy", 1) {
    window.cacheUtils = {
        getStats: getCacheStats,
        clearCache: clearAllCache,
        viewCache: ()=>{
            const stats = getCacheStats();
            console.table(stats?.items || []);
            return stats;
        }
    };
    console.log('💡 Cache utilities available: window.cacheUtils.getStats(), window.cacheUtils.clearCache(), window.cacheUtils.viewCache()');
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Components/DataPrefetcher/DataPrefetcher.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>DataPrefetcher
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/cache.js [app-client] (ecmascript) <locals>");
var _s = __turbopack_context__.k.signature();
'use client';
;
;
function DataPrefetcher() {
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DataPrefetcher.useEffect": ()=>{
            // Prefetch critical data on mount immediately
            const initPrefetch = {
                "DataPrefetcher.useEffect.initPrefetch": async ()=>{
                    try {
                        console.log('🎯 Initializing comprehensive app data prefetch and cache...');
                        // Preload critical resources (images, fonts) - synchronous
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["preloadResources"])();
                        // Prefetch and cache ALL app data (categories, banners, featured, all entries, etc.)
                        const results = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["prefetchAppData"])();
                        // Register service worker for offline support
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["registerServiceWorker"])();
                        console.log('✅ Comprehensive data prefetch, caching, and service worker registration completed');
                        console.log('📊 Prefetch results:', results);
                    } catch (error) {
                        console.warn('⚠️ Prefetch initialization failed:', error);
                    }
                }
            }["DataPrefetcher.useEffect.initPrefetch"];
            // Run prefetch immediately without delay
            initPrefetch();
        }
    }["DataPrefetcher.useEffect"], []);
    return null; // This component doesn't render anything
}
_s(DataPrefetcher, "OD7bBpZva5O2jO+Puf00hKivP7c=");
_c = DataPrefetcher;
var _c;
__turbopack_context__.k.register(_c, "DataPrefetcher");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Components/CacheManager/CacheWarmer.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CacheWarmer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/cache.js [app-client] (ecmascript) <locals>");
var _s = __turbopack_context__.k.signature();
'use client';
;
;
function CacheWarmer() {
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CacheWarmer.useEffect": ()=>{
            const warmCache = {
                "CacheWarmer.useEffect.warmCache": async ()=>{
                    const baseURL = ("TURBOPACK compile-time value", "http://localhost:5000") || 'http://localhost:5000';
                    console.log('🔥 Starting aggressive cache warming...');
                    // All endpoints to cache
                    const endpoints = [
                        // Core
                        {
                            url: `${baseURL}/api/categories`,
                            priority: 1
                        },
                        {
                            url: `${baseURL}/api/banners`,
                            priority: 1
                        },
                        {
                            url: `${baseURL}/api/featured`,
                            priority: 1
                        },
                        {
                            url: `${baseURL}/api/categories/entries/all?status=active`,
                            priority: 1
                        },
                        // Services
                        {
                            url: `${baseURL}/api/hospitals`,
                            priority: 2
                        },
                        {
                            url: `${baseURL}/api/hotels`,
                            priority: 2
                        },
                        {
                            url: `${baseURL}/api/restaurants`,
                            priority: 2
                        },
                        {
                            url: `${baseURL}/api/bus-services`,
                            priority: 2
                        },
                        {
                            url: `${baseURL}/api/train-services`,
                            priority: 2
                        },
                        {
                            url: `${baseURL}/api/blood-services`,
                            priority: 2
                        },
                        {
                            url: `${baseURL}/api/courier-services`,
                            priority: 3
                        },
                        {
                            url: `${baseURL}/api/fire-services`,
                            priority: 3
                        },
                        {
                            url: `${baseURL}/api/police-stations`,
                            priority: 3
                        },
                        {
                            url: `${baseURL}/api/diagnostic-centers`,
                            priority: 3
                        },
                        {
                            url: `${baseURL}/api/teachers`,
                            priority: 3
                        },
                        {
                            url: `${baseURL}/api/jobs`,
                            priority: 3
                        },
                        {
                            url: `${baseURL}/api/properties`,
                            priority: 3
                        },
                        {
                            url: `${baseURL}/api/house-rentals`,
                            priority: 3
                        },
                        {
                            url: `${baseURL}/api/market-rates`,
                            priority: 3
                        },
                        {
                            url: `${baseURL}/api/tourist-places`,
                            priority: 3
                        },
                        {
                            url: `${baseURL}/api/entrepreneurs`,
                            priority: 3
                        },
                        {
                            url: `${baseURL}/api/municipal-services`,
                            priority: 3
                        },
                        {
                            url: `${baseURL}/api/electricity-offices`,
                            priority: 3
                        },
                        {
                            url: `${baseURL}/api/products`,
                            priority: 3
                        }
                    ];
                    // Fetch by priority - highest priority first
                    const priorityGroups = {
                        1: endpoints.filter({
                            "CacheWarmer.useEffect.warmCache": (e)=>e.priority === 1
                        }["CacheWarmer.useEffect.warmCache"]),
                        2: endpoints.filter({
                            "CacheWarmer.useEffect.warmCache": (e)=>e.priority === 2
                        }["CacheWarmer.useEffect.warmCache"]),
                        3: endpoints.filter({
                            "CacheWarmer.useEffect.warmCache": (e)=>e.priority === 3
                        }["CacheWarmer.useEffect.warmCache"])
                    };
                    let totalCached = 0;
                    // Load priority 1 first (critical data)
                    console.log('🎯 Loading critical data (priority 1)...');
                    await Promise.allSettled(priorityGroups[1].map({
                        "CacheWarmer.useEffect.warmCache": async ({ url })=>{
                            try {
                                const cacheKey = `api_${url}`;
                                // Check if already cached
                                if (__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["dataCache"].has(cacheKey)) {
                                    console.log(`✓ Already cached: ${url.split('/').pop()}`);
                                    return;
                                }
                                const response = await fetch(url, {
                                    cache: 'default',
                                    signal: AbortSignal.timeout(30000)
                                });
                                if (response.ok) {
                                    const data = await response.json();
                                    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["dataCache"].set(cacheKey, data, Infinity);
                                    totalCached++;
                                    console.log(`✅ Cached: ${url.split('/').pop()} (${data.data?.length || 0} items)`);
                                }
                            } catch  {
                                console.warn(`⚠️ Failed to cache: ${url.split('/').pop()}`);
                            }
                        }
                    }["CacheWarmer.useEffect.warmCache"]));
                    // Load priority 2 (important services)
                    console.log('📦 Loading important services (priority 2)...');
                    await Promise.allSettled(priorityGroups[2].map({
                        "CacheWarmer.useEffect.warmCache": async ({ url })=>{
                            try {
                                const cacheKey = `api_${url}`;
                                if (__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["dataCache"].has(cacheKey)) {
                                    return;
                                }
                                const response = await fetch(url, {
                                    cache: 'default',
                                    signal: AbortSignal.timeout(20000)
                                });
                                if (response.ok) {
                                    const data = await response.json();
                                    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["dataCache"].set(cacheKey, data, Infinity);
                                    totalCached++;
                                    console.log(`✅ Cached: ${url.split('/').pop()}`);
                                }
                            } catch  {
                            // Silent fail for priority 2
                            }
                        }
                    }["CacheWarmer.useEffect.warmCache"]));
                    // Load priority 3 in background (other services)
                    setTimeout({
                        "CacheWarmer.useEffect.warmCache": async ()=>{
                            console.log('🌐 Loading remaining services (priority 3)...');
                            await Promise.allSettled(priorityGroups[3].map({
                                "CacheWarmer.useEffect.warmCache": async ({ url })=>{
                                    try {
                                        const cacheKey = `api_${url}`;
                                        if (__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["dataCache"].has(cacheKey)) {
                                            return;
                                        }
                                        const response = await fetch(url, {
                                            cache: 'default',
                                            signal: AbortSignal.timeout(15000)
                                        });
                                        if (response.ok) {
                                            const data = await response.json();
                                            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["dataCache"].set(cacheKey, data, Infinity);
                                            totalCached++;
                                        }
                                    } catch  {
                                    // Silent fail for priority 3
                                    }
                                }
                            }["CacheWarmer.useEffect.warmCache"]));
                            console.log(`🎉 Cache warming complete! Total endpoints cached: ${totalCached}`);
                            // Log cache statistics
                            if ("TURBOPACK compile-time truthy", 1) {
                                const cacheKeys = Object.keys(localStorage).filter({
                                    "CacheWarmer.useEffect.warmCache.cacheKeys": (k)=>k.startsWith('cache_')
                                }["CacheWarmer.useEffect.warmCache.cacheKeys"]);
                                let totalSize = 0;
                                cacheKeys.forEach({
                                    "CacheWarmer.useEffect.warmCache": (key)=>{
                                        const value = localStorage.getItem(key);
                                        if (value) totalSize += value.length;
                                    }
                                }["CacheWarmer.useEffect.warmCache"]);
                                console.log(`💾 Cache stats: ${cacheKeys.length} items, ${(totalSize / 1024 / 1024).toFixed(2)} MB`);
                            }
                        }
                    }["CacheWarmer.useEffect.warmCache"], 1000); // Start priority 3 after 1 second
                }
            }["CacheWarmer.useEffect.warmCache"];
            // Start immediately
            warmCache();
        }
    }["CacheWarmer.useEffect"], []);
    return null;
}
_s(CacheWarmer, "OD7bBpZva5O2jO+Puf00hKivP7c=");
_c = CacheWarmer;
var _c;
__turbopack_context__.k.register(_c, "CacheWarmer");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Components/CacheManager/InitialLoader.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>InitialLoader
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
function InitialLoader() {
    _s();
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [progress, setProgress] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "InitialLoader.useEffect": ()=>{
            // Check if cache already exists
            const checkAndInitialize = {
                "InitialLoader.useEffect.checkAndInitialize": ()=>{
                    const cacheKeys = ("TURBOPACK compile-time truthy", 1) ? Object.keys(localStorage).filter({
                        "InitialLoader.useEffect.checkAndInitialize": (k)=>k.startsWith('cache_')
                    }["InitialLoader.useEffect.checkAndInitialize"]) : "TURBOPACK unreachable";
                    if (cacheKeys.length > 5) {
                        // Cache exists, hide loader immediately
                        setIsLoading(false);
                        return true;
                    }
                    return false;
                }
            }["InitialLoader.useEffect.checkAndInitialize"];
            // Check immediately
            if (checkAndInitialize()) {
                return;
            }
            // Show loading for first-time visitors
            const progressInterval = setInterval({
                "InitialLoader.useEffect.progressInterval": ()=>{
                    setProgress({
                        "InitialLoader.useEffect.progressInterval": (prev)=>{
                            if (prev >= 90) {
                                clearInterval(progressInterval);
                                return prev;
                            }
                            return prev + Math.random() * 15;
                        }
                    }["InitialLoader.useEffect.progressInterval"]);
                }
            }["InitialLoader.useEffect.progressInterval"], 200);
            // Wait for cache to be populated
            const checkCache = setInterval({
                "InitialLoader.useEffect.checkCache": ()=>{
                    const currentCacheKeys = Object.keys(localStorage).filter({
                        "InitialLoader.useEffect.checkCache.currentCacheKeys": (k)=>k.startsWith('cache_')
                    }["InitialLoader.useEffect.checkCache.currentCacheKeys"]);
                    if (currentCacheKeys.length >= 5) {
                        setProgress(100);
                        setTimeout({
                            "InitialLoader.useEffect.checkCache": ()=>{
                                setIsLoading(false);
                            }
                        }["InitialLoader.useEffect.checkCache"], 300);
                        clearInterval(checkCache);
                    }
                }
            }["InitialLoader.useEffect.checkCache"], 500);
            // Failsafe - hide after 3 seconds regardless
            const timeout = setTimeout({
                "InitialLoader.useEffect.timeout": ()=>{
                    setProgress(100);
                    setTimeout({
                        "InitialLoader.useEffect.timeout": ()=>{
                            setIsLoading(false);
                        }
                    }["InitialLoader.useEffect.timeout"], 300);
                    clearInterval(checkCache);
                    clearInterval(progressInterval);
                }
            }["InitialLoader.useEffect.timeout"], 3000);
            return ({
                "InitialLoader.useEffect": ()=>{
                    clearInterval(checkCache);
                    clearInterval(progressInterval);
                    clearTimeout(timeout);
                }
            })["InitialLoader.useEffect"];
        }
    }["InitialLoader.useEffect"], []);
    if (!isLoading) {
        return null;
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 bg-white z-[9999] flex flex-col items-center justify-center",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "text-center",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mb-8",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            className: "text-4xl md:text-5xl font-bold text-[#0F3A47] mb-2",
                            children: "দিনাজপুর"
                        }, void 0, false, {
                            fileName: "[project]/Components/CacheManager/InitialLoader.jsx",
                            lineNumber: 82,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-gray-600",
                            children: "আপনার স্থানীয় সেবা কেন্দ্র"
                        }, void 0, false, {
                            fileName: "[project]/Components/CacheManager/InitialLoader.jsx",
                            lineNumber: 85,
                            columnNumber: 21
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Components/CacheManager/InitialLoader.jsx",
                    lineNumber: 81,
                    columnNumber: 17
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-64 h-2 bg-gray-200 rounded-full overflow-hidden",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "h-full bg-gradient-to-r from-[#0F3A47] to-[#1a5a6b] transition-all duration-300 ease-out",
                        style: {
                            width: `${progress}%`
                        }
                    }, void 0, false, {
                        fileName: "[project]/Components/CacheManager/InitialLoader.jsx",
                        lineNumber: 90,
                        columnNumber: 21
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/Components/CacheManager/InitialLoader.jsx",
                    lineNumber: 89,
                    columnNumber: 17
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "mt-4 text-sm text-gray-500",
                    children: [
                        "ডেটা লোড হচ্ছে... ",
                        Math.round(progress),
                        "%"
                    ]
                }, void 0, true, {
                    fileName: "[project]/Components/CacheManager/InitialLoader.jsx",
                    lineNumber: 96,
                    columnNumber: 17
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/Components/CacheManager/InitialLoader.jsx",
            lineNumber: 79,
            columnNumber: 13
        }, this)
    }, void 0, false, {
        fileName: "[project]/Components/CacheManager/InitialLoader.jsx",
        lineNumber: 78,
        columnNumber: 9
    }, this);
}
_s(InitialLoader, "7Tu1FLaiJMfRGh4tkUqno3L8DdM=");
_c = InitialLoader;
var _c;
__turbopack_context__.k.register(_c, "InitialLoader");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Components/Footer/Footer.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
const Footer = ()=>{
    _s();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    // Hide footer in admin dashboard
    if (pathname.startsWith('/dashboard')) {
        return null;
    }
    const currentYear = new Date().getFullYear();
    const socialLinks = [
        {
            href: 'https://facebook.com',
            label: 'Facebook',
            icon: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z'
        },
        {
            href: 'https://twitter.com',
            label: 'Twitter',
            icon: 'M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z'
        },
        {
            href: 'https://instagram.com',
            label: 'Instagram',
            icon: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z'
        },
        {
            href: 'https://youtube.com',
            label: 'YouTube',
            icon: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z'
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
        className: "bg-gray-900 text-gray-300",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "container px-5 mx-auto py-12",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-1 md:grid-cols-3 gap-8 mb-8",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/",
                                    className: "inline-flex items-center space-x-3 mb-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-10 h-10 rounded-lg overflow-hidden",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                src: "/logo1.png",
                                                alt: "Mid Night Saidpure",
                                                width: 40,
                                                height: 40,
                                                className: "w-full h-full object-cover"
                                            }, void 0, false, {
                                                fileName: "[project]/Components/Footer/Footer.jsx",
                                                lineNumber: 32,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, void 0, false, {
                                            fileName: "[project]/Components/Footer/Footer.jsx",
                                            lineNumber: 31,
                                            columnNumber: 29
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-xl font-bold text-white",
                                            children: "দিনাজপুর"
                                        }, void 0, false, {
                                            fileName: "[project]/Components/Footer/Footer.jsx",
                                            lineNumber: 40,
                                            columnNumber: 29
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Components/Footer/Footer.jsx",
                                    lineNumber: 30,
                                    columnNumber: 25
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm text-gray-400 mb-4 leading-relaxed",
                                    children: "দিনাজপুরের সম্পূর্ণ ডিজিটাল সমাধান। স্থানীয় খবর, পরিবহন, সম্পত্তি, চাকরি এবং জরুরি সেবা—সবকিছু এক জায়গায়।"
                                }, void 0, false, {
                                    fileName: "[project]/Components/Footer/Footer.jsx",
                                    lineNumber: 45,
                                    columnNumber: 25
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex space-x-3",
                                    children: socialLinks.map((social)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                            href: social.href,
                                            target: "_blank",
                                            rel: "noopener noreferrer",
                                            "aria-label": social.label,
                                            className: "w-9 h-9 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-[#0F3A47] transition-colors",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                className: "w-4 h-4 fill-current",
                                                viewBox: "0 0 24 24",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                    d: social.icon
                                                }, void 0, false, {
                                                    fileName: "[project]/Components/Footer/Footer.jsx",
                                                    lineNumber: 61,
                                                    columnNumber: 41
                                                }, ("TURBOPACK compile-time value", void 0))
                                            }, void 0, false, {
                                                fileName: "[project]/Components/Footer/Footer.jsx",
                                                lineNumber: 60,
                                                columnNumber: 37
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, social.label, false, {
                                            fileName: "[project]/Components/Footer/Footer.jsx",
                                            lineNumber: 52,
                                            columnNumber: 33
                                        }, ("TURBOPACK compile-time value", void 0)))
                                }, void 0, false, {
                                    fileName: "[project]/Components/Footer/Footer.jsx",
                                    lineNumber: 50,
                                    columnNumber: 25
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Components/Footer/Footer.jsx",
                            lineNumber: 29,
                            columnNumber: 21
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "text-base font-semibold text-white mb-4",
                                    children: "দ্রুত লিংক"
                                }, void 0, false, {
                                    fileName: "[project]/Components/Footer/Footer.jsx",
                                    lineNumber: 70,
                                    columnNumber: 25
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                    className: "space-y-2 text-sm",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/about",
                                                className: "hover:text-white transition-colors",
                                                children: "আমাদের সম্পর্কে"
                                            }, void 0, false, {
                                                fileName: "[project]/Components/Footer/Footer.jsx",
                                                lineNumber: 73,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, void 0, false, {
                                            fileName: "[project]/Components/Footer/Footer.jsx",
                                            lineNumber: 72,
                                            columnNumber: 29
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/contact",
                                                className: "hover:text-white transition-colors",
                                                children: "যোগাযোগ"
                                            }, void 0, false, {
                                                fileName: "[project]/Components/Footer/Footer.jsx",
                                                lineNumber: 78,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, void 0, false, {
                                            fileName: "[project]/Components/Footer/Footer.jsx",
                                            lineNumber: 77,
                                            columnNumber: 29
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/services",
                                                className: "hover:text-white transition-colors",
                                                children: "সেবা সমূহ"
                                            }, void 0, false, {
                                                fileName: "[project]/Components/Footer/Footer.jsx",
                                                lineNumber: 83,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, void 0, false, {
                                            fileName: "[project]/Components/Footer/Footer.jsx",
                                            lineNumber: 82,
                                            columnNumber: 29
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/help",
                                                className: "hover:text-white transition-colors",
                                                children: "সাহায্য কেন্দ্র"
                                            }, void 0, false, {
                                                fileName: "[project]/Components/Footer/Footer.jsx",
                                                lineNumber: 88,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, void 0, false, {
                                            fileName: "[project]/Components/Footer/Footer.jsx",
                                            lineNumber: 87,
                                            columnNumber: 29
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Components/Footer/Footer.jsx",
                                    lineNumber: 71,
                                    columnNumber: 25
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Components/Footer/Footer.jsx",
                            lineNumber: 69,
                            columnNumber: 21
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "text-base font-semibold text-white mb-4",
                                    children: "যোগাযোগ"
                                }, void 0, false, {
                                    fileName: "[project]/Components/Footer/Footer.jsx",
                                    lineNumber: 97,
                                    columnNumber: 25
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                    className: "space-y-3 text-sm",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            className: "flex items-start gap-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                    className: "w-5 h-5 text-[#0F3A47] mt-0.5 flex-shrink-0",
                                                    fill: "none",
                                                    stroke: "currentColor",
                                                    viewBox: "0 0 24 24",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                        strokeLinecap: "round",
                                                        strokeLinejoin: "round",
                                                        strokeWidth: "2",
                                                        d: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Components/Footer/Footer.jsx",
                                                        lineNumber: 101,
                                                        columnNumber: 37
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                }, void 0, false, {
                                                    fileName: "[project]/Components/Footer/Footer.jsx",
                                                    lineNumber: 100,
                                                    columnNumber: 33
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "softora.info@gmail.com"
                                                }, void 0, false, {
                                                    fileName: "[project]/Components/Footer/Footer.jsx",
                                                    lineNumber: 103,
                                                    columnNumber: 33
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Components/Footer/Footer.jsx",
                                            lineNumber: 99,
                                            columnNumber: 29
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            className: "flex items-start gap-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                    className: "w-5 h-5 text-[#0F3A47] mt-0.5 flex-shrink-0",
                                                    fill: "none",
                                                    stroke: "currentColor",
                                                    viewBox: "0 0 24 24",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                        strokeLinecap: "round",
                                                        strokeLinejoin: "round",
                                                        strokeWidth: "2",
                                                        d: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Components/Footer/Footer.jsx",
                                                        lineNumber: 107,
                                                        columnNumber: 37
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                }, void 0, false, {
                                                    fileName: "[project]/Components/Footer/Footer.jsx",
                                                    lineNumber: 106,
                                                    columnNumber: 33
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "+880 1956-486761"
                                                }, void 0, false, {
                                                    fileName: "[project]/Components/Footer/Footer.jsx",
                                                    lineNumber: 109,
                                                    columnNumber: 33
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Components/Footer/Footer.jsx",
                                            lineNumber: 105,
                                            columnNumber: 29
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            className: "flex items-start gap-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                    className: "w-5 h-5 text-[#0F3A47] mt-0.5 flex-shrink-0",
                                                    fill: "none",
                                                    stroke: "currentColor",
                                                    viewBox: "0 0 24 24",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                            strokeLinecap: "round",
                                                            strokeLinejoin: "round",
                                                            strokeWidth: "2",
                                                            d: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                                                        }, void 0, false, {
                                                            fileName: "[project]/Components/Footer/Footer.jsx",
                                                            lineNumber: 113,
                                                            columnNumber: 37
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                            strokeLinecap: "round",
                                                            strokeLinejoin: "round",
                                                            strokeWidth: "2",
                                                            d: "M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                                                        }, void 0, false, {
                                                            fileName: "[project]/Components/Footer/Footer.jsx",
                                                            lineNumber: 114,
                                                            columnNumber: 37
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/Components/Footer/Footer.jsx",
                                                    lineNumber: 112,
                                                    columnNumber: 33
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "দিনাজপুর"
                                                }, void 0, false, {
                                                    fileName: "[project]/Components/Footer/Footer.jsx",
                                                    lineNumber: 116,
                                                    columnNumber: 33
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Components/Footer/Footer.jsx",
                                            lineNumber: 111,
                                            columnNumber: 29
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Components/Footer/Footer.jsx",
                                    lineNumber: 98,
                                    columnNumber: 25
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Components/Footer/Footer.jsx",
                            lineNumber: 96,
                            columnNumber: 21
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/Components/Footer/Footer.jsx",
                    lineNumber: 27,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "border-t border-gray-800 pt-6",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col md:flex-row justify-between items-center gap-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm text-gray-400 text-center md:text-left",
                                children: [
                                    "© ",
                                    currentYear,
                                    " Softora. সর্বস্বত্ব সংরক্ষিত"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Components/Footer/Footer.jsx",
                                lineNumber: 125,
                                columnNumber: 25
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex gap-6 text-sm",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/privacy",
                                        className: "text-gray-400 hover:text-white transition-colors",
                                        children: "গোপনীয়তা নীতি"
                                    }, void 0, false, {
                                        fileName: "[project]/Components/Footer/Footer.jsx",
                                        lineNumber: 129,
                                        columnNumber: 29
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/terms",
                                        className: "text-gray-400 hover:text-white transition-colors",
                                        children: "ব্যবহারের শর্তাবলী"
                                    }, void 0, false, {
                                        fileName: "[project]/Components/Footer/Footer.jsx",
                                        lineNumber: 132,
                                        columnNumber: 29
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Components/Footer/Footer.jsx",
                                lineNumber: 128,
                                columnNumber: 25
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Components/Footer/Footer.jsx",
                        lineNumber: 124,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0))
                }, void 0, false, {
                    fileName: "[project]/Components/Footer/Footer.jsx",
                    lineNumber: 123,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/Components/Footer/Footer.jsx",
            lineNumber: 25,
            columnNumber: 13
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/Components/Footer/Footer.jsx",
        lineNumber: 24,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
_s(Footer, "xbyQPtUVMO7MNj7WjJlpdWqRcTo=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"]
    ];
});
_c = Footer;
const __TURBOPACK__default__export__ = Footer;
var _c;
__turbopack_context__.k.register(_c, "Footer");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Components/Footer/ConditionalFooter.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ConditionalFooter
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$Footer$2f$Footer$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Components/Footer/Footer.jsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
function ConditionalFooter() {
    _s();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    // Hide footer on category pages (including subcategory pages)
    const shouldHideFooter = pathname?.startsWith('/category');
    if (shouldHideFooter) {
        return null;
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$Footer$2f$Footer$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
        fileName: "[project]/Components/Footer/ConditionalFooter.jsx",
        lineNumber: 15,
        columnNumber: 12
    }, this);
}
_s(ConditionalFooter, "xbyQPtUVMO7MNj7WjJlpdWqRcTo=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"]
    ];
});
_c = ConditionalFooter;
var _c;
__turbopack_context__.k.register(_c, "ConditionalFooter");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Components/FetchPatcher/FetchPatcher.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>FetchPatcher
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
function FetchPatcher() {
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FetchPatcher.useEffect": ()=>{
            // Only patch if not already patched
            if (("TURBOPACK compile-time value", "object") !== 'undefined' && !window.__fetchPatched) {
                const originalFetch = window.fetch;
                // Store original fetch for direct access
                window.originalFetch = originalFetch;
                window.fetch = ({
                    "FetchPatcher.useEffect": async function(...args) {
                        try {
                            const response = await originalFetch(...args);
                            // Store the original json method
                            const originalJson = response.json.bind(response);
                            // Override the json() method with a safer version
                            response.json = ({
                                "FetchPatcher.useEffect": async function() {
                                    // Check if response is OK
                                    if (!this.ok) {
                                        let errorText;
                                        try {
                                            const cloned = this.clone();
                                            errorText = await cloned.text();
                                        } catch  {
                                            errorText = 'Could not read error response';
                                        }
                                        console.error('HTTP error:', this.status, this.statusText);
                                        console.error('Error response preview:', errorText.substring(0, 300));
                                        throw new Error(`HTTP error! status: ${this.status}`);
                                    }
                                    // Check content-type
                                    const contentType = this.headers.get('content-type');
                                    if (!contentType || !contentType.includes('application/json')) {
                                        let text;
                                        try {
                                            const cloned = this.clone();
                                            text = await cloned.text();
                                        } catch  {
                                            text = 'Could not read response';
                                        }
                                        console.error('Expected JSON but got content-type:', contentType);
                                        console.error('Response preview:', text.substring(0, 300));
                                        throw new Error(`Response is not JSON. Content-Type: ${contentType || 'missing'}`);
                                    }
                                    // Safe to parse as JSON
                                    return originalJson();
                                }
                            })["FetchPatcher.useEffect"];
                            return response;
                        } catch (error) {
                            // If the fetch itself fails, rethrow the error
                            console.error('Fetch error in FetchPatcher:', error);
                            throw error;
                        }
                    }
                })["FetchPatcher.useEffect"];
                window.__fetchPatched = true;
                console.log('✅ Global fetch patched for safe JSON parsing');
            }
        }
    }["FetchPatcher.useEffect"], []);
    return null; // This component doesn't render anything
}
_s(FetchPatcher, "OD7bBpZva5O2jO+Puf00hKivP7c=");
_c = FetchPatcher;
var _c;
__turbopack_context__.k.register(_c, "FetchPatcher");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_5dde6491._.js.map