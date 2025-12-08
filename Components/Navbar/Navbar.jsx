'use client';
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';

// Flaticon SVG Icons (you can replace these with your downloaded Flaticon icons)
const FlaticonCall = () => (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M6.62,10.79c1.44,2.83,3.76,5.14,6.59,6.59l2.2-2.2c0.27-0.27,0.67-0.36,1.02-0.24 c1.12,0.37,2.33,0.57,3.57,0.57c0.55,0,1,0.45,1,1V20c0,0.55-0.45,1-1,1c-9.39,0-17-7.61-17-17c0-0.55,0.45-1,1-1h3.5 c0.55,0,1,0.45,1,1c0,1.25,0.2,2.45,0.57,3.57c0.11,0.35,0.03,0.74-0.25,1.02L6.62,10.79z"/>
    </svg>
);

const FlaticonMessage = () => (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20,2H4C2.9,2,2,2.9,2,4v18l4-4h14c1.1,0,2-0.9,2-2V4C22,2.9,21.1,2,20,2z M18,14H6v-2h12V14z M18,11H6V9h12V11z M18,8H6V6h12V8z"/>
    </svg>
);

const FlaticonEmail = () => (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20,4H4C2.9,4,2.01,4.9,2.01,6L2,18c0,1.1,0.89,2,1.99,2h16c1.1,0,2-0.9,2-2V6C22,4.9,21.1,4,20,4z M20,8l-8,5L4,8V6l8,5l8-5V8z"/>
    </svg>
);

const FlaticonFacebook = () => (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M24,12.073c0-6.627-5.373-12-12-12s-12,5.373-12,12c0,5.99,4.388,10.954,10.125,11.854v-8.385H7.078v-3.47h3.047V9.43 c0-3.007,1.792-4.669,4.533-4.669c1.312,0,2.686,0.235,2.686,0.235v2.953H15.83c-1.491,0-1.956,0.925-1.956,1.874v2.25h3.328 l-0.532,3.47h-2.796v8.385C19.612,23.027,24,18.062,24,12.073z"/>
    </svg>
);

const FlaticonInstagram = () => (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12,2.163c3.204,0,3.584,0.012,4.85,0.07c3.252,0.148,4.771,1.691,4.919,4.919c0.058,1.265,0.069,1.645,0.069,4.849 s-0.012,3.584-0.069,4.849c-0.149,3.225-1.664,4.771-4.919,4.919C15.584,21.987,15.204,22,12,22s-3.584-0.012-4.849-0.07 c-3.26-0.149-4.771-1.699-4.919-4.92C2.013,15.745,2,15.365,2,12s0.013-3.584,0.07-4.849C2.219,3.926,3.734,2.381,6.989,2.233 C8.254,2.175,8.634,2.163,12,2.163z M12,5.838c-3.403,0-6.162,2.759-6.162,6.162s2.759,6.163,6.162,6.163s6.162-2.759,6.162-6.163 S15.403,5.838,12,5.838z M12,16c-2.209,0-4-1.79-4-4s1.791-4,4-4s4,1.791,4,4S14.209,16,12,16z M18.406,4.155c-0.796,0-1.441,0.645-1.441,1.44s0.645,1.44,1.441,1.44c0.795,0,1.439-0.645,1.439-1.44S19.201,4.155,18.406,4.155z"/>
    </svg>
);

const FlaticonYoutube = () => (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.498,6.186a3.016,3.016,0,0,0-2.122-2.136C19.505,3.545,12,3.545,12,3.545s-7.505,0-9.377,0.505A3.017,3.017,0,0,0,0.502,6.186C0,8.07,0,12,0,12s0,3.93,0.502,5.814a3.016,3.016,0,0,0,2.122,2.136c1.871,0.505,9.376,0.505,9.376,0.505s7.505,0,9.377-0.505a3.015,3.015,0,0,0,2.122-2.136C24,15.93,24,12,24,12S24,8.07,23.498,6.186ZM9.545,15.568V8.432L15.818,12Z"/>
    </svg>
);

const FlaticonNotification = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-5 5v-5zM15 7v5H9v5H4V7h11z"></path>
    </svg>
);

const FlaticonMenu = () => (
    <svg className="w-6 h-6 text-black" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
        <path d="M4 6h16M4 12h16M4 18h16"></path>
    </svg>
);

const FlaticonClose = () => (
    <svg className="w-6 h-6 text-black" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
        <path d="M6 18L18 6M6 6l12 12"></path>
    </svg>
);

const FlaticonChevronDown = () => (
    <svg className="w-4 h-4 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
    </svg>
);

const FlaticonLogout = () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path>
    </svg>
);

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isSupportOpen, setIsSupportOpen] = useState(false);
    const [isSocialOpen, setIsSocialOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false); // This should come from your auth context/state

    // Mock user data - replace with actual user data from your auth system
    const user = useMemo(() => ({
        name: 'John Doe',
        email: 'john@example.com',
        avatar: '/avatar-placeholder.png'
    }), []);

    const handleScroll = useCallback(() => {
        setIsScrolled(window.scrollY > 20);
    }, []);

    const handleClickOutside = useCallback((event) => {
        if (!event.target.closest('.dropdown-container')) {
            setIsSupportOpen(false);
            setIsSocialOpen(false);
            setIsProfileOpen(false);
        }
    }, []);

    useEffect(() => {
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [handleScroll]);

    // Close dropdowns when clicking outside
    useEffect(() => {
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [handleClickOutside]);

    const navLinks = useMemo(() => [
       
        { href: '/about', label: 'About' },
        { href: '/dashboard', label: 'Dashboard' },
       
    ], []);

    const supportOptions = useMemo(() => [
        { label: 'Call', icon: <FlaticonCall />, action: () => window.location.href = 'tel:+1234567890' },
        { label: 'Message', icon: <FlaticonMessage />, action: () => window.open('https://wa.me/1234567890', '_blank') },
        { label: 'Email', icon: <FlaticonEmail />, action: () => window.location.href = 'mailto:support@midnightsaidpur.com' },
    ], []);

    const socialLinks = useMemo(() => [
        { label: 'Facebook Page', icon: <FlaticonFacebook />, url: 'https://facebook.com/midnightsaidpur' },
        { label: 'Facebook Group', icon: <FlaticonFacebook />, url: 'https://facebook.com/groups/midnightsaidpur' },
        { label: 'Instagram', icon: <FlaticonInstagram />, url: 'https://instagram.com/midnightsaidpur' },
        { label: 'Website', icon: <FlaticonCall />, url: 'https://midnightsaidpur.com' },
        { label: 'YouTube', icon: <FlaticonYoutube />, url: 'https://youtube.com/@midnightsaidpur' },
    ], []);

    const handleLogout = useCallback(() => {
        // Implement logout logic here
        setIsLoggedIn(false);
        setIsProfileOpen(false);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                isScrolled
                    ? 'bg-white shadow-lg border-b border-gray-200'
                    : 'bg-white/95 backdrop-blur-sm'
            }`}
        >
            <div className="container mx-auto px-3 sm:px-4 lg:px-6">
                <div className="flex justify-between items-center h-15">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-3 group">
                        <div className="w-13 h-13 rounded-lg overflow-hidden ">
                            <Image
                                src="/logo1.png"
                                alt="MidNight Saidpur Logo"
                                width={48}
                                height={48}
                                className="w-full h-full object-cover"
                            />
                        </div>
                        
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center space-x-1 ">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="px-4 py-2 text-black font-medium hover:text-[#0F3A47] hover:bg-gray-50 rounded-lg transition-all duration-200"
                            >
                                {link.label}
                            </Link>
                        ))}

                        {/* Support Dropdown */}
                        <div className="relative dropdown-container">
                            <button
                                onClick={() => {
                                    setIsSupportOpen(!isSupportOpen);
                                    setIsSocialOpen(false);
                                    setIsProfileOpen(false);
                                }}
                                className="px-4 py-2 text-gray-700 font-medium hover:text-[#0F3A47] hover:bg-gray-50 rounded-lg transition-all duration-200 flex items-center space-x-1"
                            >
                                <span>Support</span>
                                <FlaticonChevronDown />
                            </button>
                            {isSupportOpen && (
                                <div className="absolute top-full mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                                    {supportOptions.map((option, index) => (
                                        <button
                                            key={index}
                                            onClick={() => {
                                                option.action();
                                                setIsSupportOpen(false);
                                            }}
                                            className="w-full px-4 py-2 text-left text-gray-700 hover:bg-gray-50 hover:text-[#0F3A47] transition-colors duration-200 flex items-center space-x-3"
                                        >
                                            {option.icon}
                                            <span>{option.label}</span>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Social Media Dropdown */}
                        <div className="relative dropdown-container">
                            <button
                                onClick={() => {
                                    setIsSocialOpen(!isSocialOpen);
                                    setIsSupportOpen(false);
                                    setIsProfileOpen(false);
                                }}
                                className="px-4 py-2 text-gray-700 font-medium hover:text-[#0F3A47] hover:bg-gray-50 rounded-lg transition-all duration-200 flex items-center space-x-1"
                            >
                                <span>Social</span>
                                <FlaticonChevronDown />
                            </button>
                            {isSocialOpen && (
                                <div className="absolute top-full mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                                    {socialLinks.map((social, index) => (
                                        <a
                                            key={index}
                                            href={social.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            onClick={() => setIsSocialOpen(false)}
                                            className="px-4 py-2 text-gray-700    flex items-center space-x-3"
                                        >
                                            {social.icon}
                                            <span className="truncate text-black">{social.label}</span>
                                        </a>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right Side Icons */}
                    <div className="flex items-center space-x-2">
                        {/* Notification Icon */}
                        <button className="p-2 text-gray-700 hover:text-[#0F3A47] hover:bg-gray-50 rounded-lg transition-colors duration-200 relative">
                            <FlaticonNotification />
                            {/* Notification Badge */}
                            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs flex items-center justify-center text-white">3</span>
                        </button>

                        {/* Login/Profile Section */}
                        {isLoggedIn ? (
                            <div className="relative dropdown-container">
                                <button
                                    onClick={() => {
                                        setIsProfileOpen(!isProfileOpen);
                                        setIsSupportOpen(false);
                                        setIsSocialOpen(false);
                                    }}
                                    className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                                >
                                    <Image
                                        src={user.avatar}
                                        alt="Profile"
                                        width={32}
                                        height={32}
                                        className="w-8 h-8 rounded-full border-2 border-gray-200"
                                        onError={(e) => {
                                            e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=22C55E&color=fff`;
                                        }}
                                    />
                                    <FlaticonChevronDown />
                                </button>
                                {isProfileOpen && (
                                    <div className="absolute top-full right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                                        <div className="px-4 py-3 border-b border-gray-200">
                                            <p className="font-semibold text-gray-900">{user.name}</p>
                                            <p className="text-sm text-gray-500">{user.email}</p>
                                        </div>
                                        <Link
                                            href="/profile"
                                            onClick={() => setIsProfileOpen(false)}
                                            className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-[#0F3A47] transition-colors duration-200"
                                        >
                                            View Profile
                                        </Link>
                                        <Link
                                            href="/settings"
                                            onClick={() => setIsProfileOpen(false)}
                                            className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-[#0F3A47] transition-colors duration-200"
                                        >
                                            Settings
                                        </Link>
                                        <button
                                            onClick={handleLogout}
                                            className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 transition-colors duration-200 flex items-center space-x-2"
                                        >
                                            <FlaticonLogout />
                                            <span>Logout</span>
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <Link
                                href="auth/login"
                                className="hidden sm:inline-block px-6 py-2 bg-[#0F3A47] text-white font-semibold rounded-lg hover:bg-[#0F3A47] transition-colors duration-300 shadow-md hover:shadow-lg"
                            >
                                Sign In
                            </Link>
                        )}

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
                            aria-label="Toggle menu"
                        >
                            {isMobileMenuOpen ? <FlaticonClose /> : <FlaticonMenu />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="lg:hidden py-4 border-t border-gray-200 bg-white">
                        <div className="flex flex-col space-y-2">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="px-4 py-3 text-gray-700 font-medium hover:text-[#0F3A47] hover:bg-gray-50 rounded-lg transition-all duration-200"
                                >
                                    {link.label}
                                </Link>
                            ))}

                            {/* Mobile Support Options */}
                            <div className="px-4 py-2">
                                <p className="text-sm font-semibold text-gray-900 mb-2">Support</p>
                                <div className="space-y-1">
                                    {supportOptions.map((option, index) => (
                                        <button
                                            key={index}
                                            onClick={() => {
                                                option.action();
                                                setIsMobileMenuOpen(false);
                                            }}
                                            className="w-full text-left px-3 py-2 text-gray-700 hover:text-[#0F3A47] hover:bg-gray-50 rounded transition-colors duration-200 flex items-center space-x-3"
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={option.icon}></path>
                                            </svg>
                                            <span>{option.label}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Mobile Social Links */}
                            <div className="px-4 py-2">
                                <p className="text-sm font-semibold text-gray-900 mb-2">Social Media</p>
                                <div className="space-y-1">
                                    {socialLinks.map((social, index) => (
                                        <a
                                            key={index}
                                            href={social.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                            className="flex items-center space-x-3 px-3 py-2 text-gray-700 hover:text-[#0F3A47] hover:bg-gray-50 rounded transition-colors duration-200"
                                        >
                                            {social.icon}
                                            <span className="truncate">{social.label}</span>
                                        </a>
                                    ))}
                                </div>
                            </div>

                            {/* Mobile Login/Profile */}
                            {isLoggedIn ? (
                                <div className="px-4 py-2 border-t border-gray-200">
                                    <div className="flex items-center space-x-3 mb-3">
                                        <Image
                                            src={user.avatar}
                                            alt="Profile"
                                            width={40}
                                            height={40}
                                            className="w-10 h-10 rounded-full border-2 border-gray-200"
                                            onError={(e) => {
                                                e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=22C55E&color=fff`;
                                            }}
                                        />
                                        <div>
                                            <p className="font-semibold text-gray-900">{user.name}</p>
                                            <p className="text-sm text-gray-500">{user.email}</p>
                                        </div>
                                    </div>
                                    <Link
                                        href="/profile"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="block px-3 py-2 text-gray-700 hover:text-[#0F3A47] hover:bg-gray-50 rounded transition-colors duration-200"
                                    >
                                        View Profile
                                    </Link>
                                    <Link
                                        href="/settings"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="block px-3 py-2 text-gray-700 hover:text-[#0F3A47] hover:bg-gray-50 rounded transition-colors duration-200"
                                    >
                                        Settings
                                    </Link>
                                    <button
                                        onClick={() => {
                                            handleLogout();
                                            setIsMobileMenuOpen(false);
                                        }}
                                        className="w-full text-left px-3 py-2 text-red-600 hover:bg-red-50 rounded transition-colors duration-200 flex items-center space-x-2"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path>
                                        </svg>
                                        <span>Logout</span>
                                    </button>
                                </div>
                            ) : (
                                <Link
                                    href="auth/signin"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="mx-4 mt-2 block text-center px-6 py-3 bg-[#0F3A47] text-white font-semibold rounded-lg hover:bg-[#0F3A47] transition-colors duration-300"
                                >
                                    Sign In
                                </Link>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;