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
        ...(user && user.role === 'admin' ? [{ href: '/dashboard', label: 'ড্যাশবোর্ড' }] : []),
    ];

    const quickLinks = [
        { icon: '🏥', label: 'হাসপাতাল', href: '/hospital' },
        { icon: '🚑', label: 'এম্বুলেন্স', href: '/ambulance' },
        { icon: '🏦', label: 'ব্যাংক', href: '/bank' },
        { icon: '📚', label: 'শিক্ষা', href: '/education' },
    ];

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
            isScrolled ? 'bg-white shadow-md' : 'bg-white'
        }`}>
            <div className="container mx-auto px-1 sm:px-1 lg:px-1">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-2">
                        <div className="w-9 h-9 rounded-lg overflow-hidden">
                            <Image
                                src="/logo1.png"
                                alt="MidNight Saidpur"
                                width={36}
                                height={36}
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <span className="text-lg font-bold text-gray-900">
                            মিডনাইট সৈয়দপুর
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`text-sm font-medium transition-colors ${
                                    pathname === link.href
                                        ? 'text-[#0F3A47]'
                                        : 'text-gray-600 hover:text-[#0F3A47]'
                                }`}
                            >
                                {link.label}
                            </Link>
                        ))}

                        {/* Quick Links Dropdown */}
                        <div className="relative">
                            <button
                                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                className="flex items-center space-x-1 text-sm font-medium text-gray-600 hover:text-[#0F3A47] transition-colors"
                            >
                                {/* <span>আরও</span>
                                <ChevronDownIcon /> */}
                            </button>

                            {isDropdownOpen && (
                                <>
                                    <div 
                                        className="fixed inset-0 z-10" 
                                        onClick={() => setIsDropdownOpen(false)}
                                    ></div>
                                    {/* <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-20">
                                        {quickLinks.map((link, index) => (
                                            <Link
                                                key={index}
                                                href={link.href}
                                                target={link.external ? '_blank' : '_self'}
                                                rel={link.external ? 'noopener noreferrer' : ''}
                                                onClick={() => setIsDropdownOpen(false)}
                                                className="flex items-center space-x-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                            >
                                                <span className="text-base">{link.icon}</span>
                                                <span>{link.label}</span>
                                            </Link>
                                        ))}
                                    </div> */}
                                </>
                            )}
                        </div>
                    </div>

                    {/* Right Side Actions */}
                    <div className="flex items-center space-x-4">
                        {user ? (
                            <Link
                                href="/profile"
                                className="flex items-center justify-center w-9 h-9 bg-[#0F3A47] text-white rounded-full hover:bg-[#0D3440] transition-colors"
                                aria-label="Profile"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                                </svg>
                            </Link>
                        ) : (
                            <Link
                                href="/auth/login"
                                className="hidden sm:inline-flex items-center px-4 py-2 bg-[#0F3A47] text-white text-sm font-medium rounded-lg hover:bg-[#0D3440] transition-colors"
                            >
                                লগইন
                            </Link>
                        )}

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="md:hidden p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                            aria-label="Toggle menu"
                        >
                            {isMobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="md:hidden border-t border-gray-200 py-4">
                        <div className="space-y-1">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={`block px-4 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                                        pathname === link.href
                                            ? 'text-[#0F3A47] bg-gray-50'
                                            : 'text-gray-600 hover:bg-gray-50'
                                    }`}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>

                        {/* Mobile Quick Links */}
                        {/* <div className="mt-4 pt-4 border-t border-gray-200 space-y-1">
                            <p className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                                দ্রুত লিঙ্ক
                            </p>
                            {quickLinks.map((link, index) => (
                                <Link
                                    key={index}
                                    href={link.href}
                                    target={link.external ? '_blank' : '_self'}
                                    rel={link.external ? 'noopener noreferrer' : ''}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="flex items-center space-x-3 px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
                                >
                                    <span className="text-base">{link.icon}</span>
                                    <span>{link.label}</span>
                                </Link>
                            ))}
                        </div> */}

                        {/* Mobile Sign In */}
                        {!user && (
                            <div className="mt-4 pt-4 border-t border-gray-200 px-4">
                                <Link
                                    href="/auth/login"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="block w-full text-center px-4 py-2.5 bg-[#0F3A47] text-white text-sm font-medium rounded-lg hover:bg-[#0D3440] transition-colors"
                                >
                                   লগইন
                                </Link>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
