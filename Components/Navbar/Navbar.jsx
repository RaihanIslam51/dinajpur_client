'use client';
import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import NotificationPopover from './NotificationPopover';
import DinajpurLogo from './DinajpurLogo';

const Navbar = () => {
    const pathname = usePathname();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isNotificationOpen, setIsNotificationOpen] = useState(false);
    const [unreadCount, setUnreadCount] = useState(0);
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
            try {
                setUser(JSON.parse(storedUser));
            } catch (e) {
                console.error(e);
            }
        }
    }, []);

    // Hide navbar in admin dashboard layout
    if (pathname && pathname.startsWith('/dashboard')) {
        return null;
    }

    const navLinks = [
        { href: '/local-news', label: 'স্থানীয় সংবাদ' },
        { href: '/about', label: 'আমাদের সম্পর্কে' },
    ];

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 bg-white border-b border-[#E5E7EB] ${
            isScrolled ? 'shadow-xs' : ''
        }`}>
            <div className="w-full mx-auto px-2 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16 sm:h-20">
                    {/* Logo */}
                    <DinajpurLogo />

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => {
                            const isActive = pathname === link.href;
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`relative text-lg sm:text-xl font-bold transition-colors pb-1 ${
                                        isActive
                                            ? 'text-[#0E7C7B] border-b-2 border-[#0E7C7B]'
                                            : 'text-[#111111] hover:text-[#0E7C7B]'
                                    }`}
                                >
                                    {link.label}
                                </Link>
                            );
                        })}
                    </div>

                    {/* Right Actions */}
                    <div className="flex items-center space-x-2 sm:space-x-4">

                        {/* Complaint High-Visibility Animated Button */}
                        <Link
                            href="/complaint"
                            className="relative group flex items-center space-x-1.5 sm:space-x-2 px-2.5 py-1.5 sm:px-5 sm:py-2.5 rounded-lg sm:rounded-xl border-2 border-[#0E7C7B] text-[#0E7C7B] bg-white hover:bg-[#0E7C7B] hover:text-white text-xs sm:text-base font-extrabold shadow-xs hover:shadow-md transition-all duration-300 transform hover:-translate-y-0.5 ring-2 ring-[#0E7C7B]/30 hover:ring-[#0E7C7B]"
                            aria-label="অভিযোগ করুন"
                        >
                            {/* Animated Pulsing Alert Beacon Dot */}
                            <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5 sm:h-3 sm:w-3">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0E7C7B] opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2.5 w-2.5 sm:h-3 sm:w-3 bg-[#0E7C7B]"></span>
                            </span>

                            {/* Animated Megaphone Icon */}
                            <svg className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0 animate-pulse group-hover:scale-110 group-hover:rotate-12 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                            </svg>
                            <span className="tracking-wide">অভিযোগ</span>
                        </Link>

                        {/* Modern Notification Bell Icon */}
                        <div className="relative">
                            <button
                                onClick={() => setIsNotificationOpen(!isNotificationOpen)}
                                className={`relative p-2 sm:p-2.5 rounded-lg sm:rounded-xl border transition-all duration-200 flex items-center justify-center ${
                                    isNotificationOpen
                                        ? 'bg-teal-50 border-[#0E7C7B] text-[#0E7C7B] shadow-sm'
                                        : 'bg-gray-50/80 hover:bg-teal-50/50 border-gray-200 hover:border-[#0E7C7B]/40 text-gray-700 hover:text-[#0E7C7B]'
                                }`}
                                aria-label="নোটিফিকেশন"
                                title="নোটিফিকেশন দেখুন"
                            >
                                {/* Bell Icon */}
                                <svg className={`w-5 h-5 sm:w-6 sm:h-6 transition-transform ${unreadCount > 0 ? 'animate-bounce' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                                </svg>

                                {/* Unread Counter Badge */}
                                {unreadCount > 0 && (
                                    <span className="absolute -top-1 -right-1 flex h-4 min-w-4 sm:h-5 sm:min-w-5 px-1 items-center justify-center rounded-full bg-[#0E7C7B] text-white text-[10px] sm:text-[11px] font-extrabold shadow-md ring-2 ring-white">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0E7C7B] opacity-75"></span>
                                        <span className="relative z-10">{unreadCount > 99 ? '99+' : unreadCount}</span>
                                    </span>
                                )}
                            </button>

                            {/* Notification Popover Dropdown */}
                            <NotificationPopover
                                isOpen={isNotificationOpen}
                                onClose={() => setIsNotificationOpen(false)}
                                onUnreadCountChange={setUnreadCount}
                            />
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="md:hidden p-1.5 sm:p-2 text-[#111111] hover:text-[#0E7C7B] hover:bg-gray-50 rounded-lg transition-colors"
                            aria-label="Toggle menu"
                        >
                            <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                {isMobileMenuOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="md:hidden border-t border-[#E5E7EB] py-3 bg-white shadow-lg w-full">
                        <div className="space-y-2 px-1">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={`block px-4 py-2.5 rounded-xl text-base font-bold transition-colors ${
                                        pathname === link.href
                                            ? 'bg-teal-50/70 text-[#0E7C7B] border border-[#0E7C7B]'
                                            : 'text-[#111111] hover:bg-gray-50 hover:text-[#0E7C7B]'
                                    }`}
                                >
                                    {link.label}
                                </Link>
                            ))}

                            <Link
                                href="/complaint"
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="relative flex items-center space-x-3 px-4 py-2.5 rounded-xl border-2 border-[#0E7C7B] text-[#0E7C7B] bg-white hover:bg-[#0E7C7B] hover:text-white text-base font-extrabold transition-colors shadow-xs"
                            >
                                <span className="flex h-3 w-3 relative">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0E7C7B] opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-3 w-3 bg-[#0E7C7B]"></span>
                                </span>
                                <svg className="w-5 h-5 flex-shrink-0 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                                </svg>
                                <span>অভিযোগ করুন</span>
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
