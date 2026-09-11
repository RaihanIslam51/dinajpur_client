'use client';
import React from 'react';
import Link from 'next/link';

export const Navbar = () => {
    return (
        <header className="sticky top-0 z-40 bg-white border-b border-brand-border">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
                {/* Brand Logo */}
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="w-11 h-11 rounded-lg bg-brand-teal text-white flex items-center justify-center font-bold text-2xl tracking-tight">
                        D
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xl sm:text-2xl font-bold text-brand-black leading-tight group-hover:text-brand-teal transition-colors">
                            Dinajpur Smart City
                        </span>
                        <span className="text-sm text-brand-muted">Civic Services Portal</span>
                    </div>
                </Link>

                {/* Navigation Links */}
                <nav className="hidden md:flex items-center gap-8 text-base sm:text-lg font-bold">
                    <Link href="/" className="text-brand-teal hover:underline">Home</Link>
                    <Link href="/categories" className="text-brand-black hover:text-brand-teal transition-colors">Categories</Link>
                    <Link href="/about" className="text-brand-black hover:text-brand-teal transition-colors">About City</Link>
                </nav>

                {/* Action Buttons */}
                <div className="flex items-center gap-3">
                    <Link
                        href="/complaint"
                        className="relative group flex items-center gap-2 px-4 py-2.5 text-base font-extrabold text-brand-teal border-2 border-brand-teal rounded-lg hover:bg-brand-teal hover:text-white transition-all shadow-sm ring-2 ring-brand-teal/30"
                        aria-label="Complain"
                    >
                        <span className="absolute -top-1 -right-1 flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-teal opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-teal"></span>
                        </span>
                        <svg className="w-5 h-5 flex-shrink-0 animate-pulse group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                        </svg>
                        <span>Complain</span>
                    </Link>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
