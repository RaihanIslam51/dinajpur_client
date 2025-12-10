'use client';
import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

// Simplified Icons
const MenuIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
    </svg>
);

const CloseIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
    </svg>
);

const ChevronDownIcon = () => (
    <svg className="w-4 h-4 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
    </svg>
);

const Navbar = () => {
    const pathname = usePathname();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [user, setUser] = useState(null);

    const handleScroll = useCallback(() => {
        setIsScrolled(window.scrollY > 10);
    }, []);

    useEffect(() => {
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [handleScroll]);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    // Hide navbar in admin dashboard
    if (pathname.startsWith('/dashboard')) {
        return null;
    }

    const navLinks = [
        { href: '/about', label: 'আমাদের সম্পর্কে' },
        ...(user ? [{ href: '/dashboard', label: 'ড্যাশবোর্ড' }] : []),
    ];

    const quickLinks = [
        { icon: '🏥', label: 'হাসপাতাল', href: '/hospital' },
        { icon: '🚑', label: 'এম্বুলেন্স', href: '/ambulance' },
        { icon: '🏦', label: 'ব্যাংক', href: '/bank' },
        { icon: '📚', label: 'শিক্ষা', href: '/education' },
    ];

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
            isScrolled
                ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-100'
                : 'bg-white/90 backdrop-blur-sm'
        }`}>
            <div className="container mx-auto ">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-3 group">
                        <div className="w-10 h-10 rounded-xl overflow-hidden shadow-sm group-hover:shadow-md transition-shadow duration-300">
                            <Image
                                src="/logo1.png"
                                alt="MidNight Saidpur Logo"
                                width={40}
                                height={40}
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="hidden sm:block">
                            <span className="text-xl font-bold bg-gradient-to-r from-[#0F3A47] to-[#22C55E] bg-clip-text text-transparent">
                                মিডনাইট সৈয়দপুর
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="text-gray-700 hover:text-[#0F3A47] font-medium transition-colors duration-200 relative group"
                            >
                                {link.label}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#0F3A47] group-hover:w-full transition-all duration-200"></span>
                            </Link>
                        ))}

                        {/* Quick Links Dropdown */}
                        <div className="relative">
                            <button
                                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                className="flex items-center space-x-2 text-gray-700 hover:text-[#0F3A47] font-medium transition-colors duration-200"
                            >
                                <span>আরও</span>
                                <ChevronDownIcon />
                            </button>

                            {isDropdownOpen && (
                                <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50">
                                    {quickLinks.map((link, index) => (
                                        <Link
                                            key={index}
                                            href={link.href}
                                            target={link.external ? '_blank' : '_self'}
                                            rel={link.external ? 'noopener noreferrer' : ''}
                                            onClick={() => setIsDropdownOpen(false)}
                                            className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-[#0F3A47] transition-colors duration-200"
                                        >
                                            <span className="text-lg">{link.icon}</span>
                                            <span className="font-medium">{link.label}</span>
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Sign In Button or Profile Icon */}
                    <div className="flex items-center space-x-4">
                        {user ? (
                            <Link
                                href="/profile"
                                className="flex items-center justify-center w-10 h-10 bg-[#0F3A47] text-white rounded-full hover:bg-[#0D3440] transition-colors duration-200"
                                aria-label="Profile"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                                </svg>
                            </Link>
                        ) : (
                            <Link
                                href="/auth/login"
                                className="hidden sm:inline-flex items-center px-6 py-2.5 bg-[#0F3A47] text-white font-semibold rounded-lg hover:bg-[#0D3440] transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                            >
                                সাইন ইন
                            </Link>
                        )}

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="lg:hidden p-2 rounded-lg text-gray-700 hover:text-[#0F3A47] hover:bg-gray-100 transition-colors duration-200"
                            aria-label="Toggle menu"
                        >
                            {isMobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="lg:hidden border-t border-gray-100 bg-white/95 backdrop-blur-sm">
                        <div className="px-4 py-6 space-y-4">
                            {/* Mobile Nav Links */}
                            <div className="space-y-2">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="block px-4 py-3 text-gray-700 hover:text-[#0F3A47] hover:bg-gray-50 rounded-lg font-medium transition-colors duration-200"
                                    >
                                        {link.label}
                                    </Link>
                                ))}
                            </div>

                            {/* Mobile Quick Links */}
                            <div className="border-t border-gray-100 pt-4 space-y-2">
                                <p className="text-sm font-semibold text-gray-900 mb-3">দ্রুত লিঙ্ক</p>
                                {quickLinks.map((link, index) => (
                                    <Link
                                        key={index}
                                        href={link.href}
                                        target={link.external ? '_blank' : '_self'}
                                        rel={link.external ? 'noopener noreferrer' : ''}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:text-[#0F3A47] hover:bg-gray-50 rounded-lg transition-colors duration-200"
                                    >
                                        <span className="text-lg">{link.icon}</span>
                                        <span className="font-medium">{link.label}</span>
                                    </Link>
                                ))}
                            </div>

                            {/* Mobile Sign In or Profile */}
                            <div className="border-t border-gray-100 pt-4">
                                {user ? (
                                    <Link
                                        href="/profile"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="block w-full text-center px-6 py-3 bg-[#0F3A47] text-white font-semibold rounded-lg hover:bg-[#0D3440] transition-all duration-200 shadow-md"
                                    >
                                        প্রোফাইল
                                    </Link>
                                ) : (
                                    <Link
                                        href="/auth/login"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="block w-full text-center px-6 py-3 bg-[#0F3A47] text-white font-semibold rounded-lg hover:bg-[#0D3440] transition-all duration-200 shadow-md"
                                    >
                                        সাইন ইন
                                    </Link>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
