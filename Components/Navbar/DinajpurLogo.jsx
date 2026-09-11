'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';

const DinajpurLogo = () => {
    const [hasDrawn, setHasDrawn] = useState(false);

    useEffect(() => {
        // Staggered stroke draw on initial load
        const timer = setTimeout(() => setHasDrawn(true), 100);
        return () => clearTimeout(timer);
    }, []);

    return (
        <Link
            href="/"
            className="group flex items-center gap-3.5 select-none outline-none
                       active:scale-95 motion-reduce:active:scale-100
                       transition-all duration-200 ease-out"
            aria-label="দিনাজপুর হোম"
        >
            {/* Bold Circular Badge Container — 36px on mobile, 44px on desktop */}
            <div
                className="relative w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white flex items-center
                           justify-center flex-shrink-0 ring-2 ring-[#0E7C7B]
                           group-hover:bg-teal-50/50 group-hover:ring-[#0E7C7B]
                           group-focus-visible:ring-3 group-focus-visible:ring-offset-2
                           transition-all duration-300 shadow-xs"
            >
                {/* Outer Orbit Sweep Ring with Beacon Dot */}
                <div
                    className="absolute -inset-1 rounded-full border border-[#0E7C7B]/30 opacity-0
                               group-hover:opacity-100 group-hover:animate-[spin_3s_linear_infinite]
                               motion-reduce:!animate-none pointer-events-none transition-opacity duration-300"
                    aria-hidden="true"
                >
                    <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#0E7C7B] shadow-sm"></span>
                </div>

                {/* Bolder Landmark Line Icon — Kantajew Temple & Arch Silhouette */}
                <svg
                    viewBox="0 0 36 36"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-5 h-5 sm:w-6 sm:h-6 text-[#0E7C7B] transition-transform duration-300 ease-out
                               group-hover:scale-110 group-hover:-translate-y-0.5 motion-reduce:!transform-none"
                    role="img"
                    aria-hidden="true"
                >
                    {[
                        { d: 'M 5 30 H 31', len: 26, delay: 0 },
                        { d: 'M 8.5 30 V 22 H 27.5 V 30', len: 44, delay: 80 },
                        {
                            d: 'M 13.5 30 V 24 C 13.5 22 15.5 21 18 21 C 20.5 21 22.5 22 22.5 24 V 30',
                            len: 32,
                            delay: 140,
                        },
                        { d: 'M 10.5 22 V 16 H 25.5 V 22', len: 36, delay: 200 },
                        { d: 'M 14.5 16 V 11 H 21.5 V 16', len: 22, delay: 260 },
                        { d: 'M 18 3.5 L 20.5 11 H 15.5 Z', len: 22, delay: 320 },
                        { d: 'M 9.5 16 L 11 11.5 H 8 Z', len: 16, delay: 370 },
                        { d: 'M 26.5 16 L 28 11.5 H 25 Z', len: 16, delay: 370 },
                    ].map((seg, i) => (
                        <path
                            key={i}
                            d={seg.d}
                            strokeDasharray={seg.len}
                            strokeDashoffset={hasDrawn ? 0 : seg.len}
                            style={{
                                transition: `stroke-dashoffset 600ms cubic-bezier(0.16, 1, 0.3, 1) ${seg.delay}ms`,
                            }}
                            className="motion-reduce:!transition-none"
                        />
                    ))}
                </svg>
            </div>

            {/* Bolder Wordmark Container */}
            <div className="flex flex-col justify-center">
                <span
                    className="text-xl sm:text-3xl font-extrabold text-[#111111] leading-none tracking-tight
                               group-hover:text-[#0E7C7B] transition-colors duration-300"
                    style={{ fontFamily: "'Hind Siliguri', 'Noto Sans Bengali', sans-serif" }}
                >
                    দিনাজপুর
                </span>
                
                {/* Thicker 3px Teal Underline Accent with Spring Hover Animation */}
                <div
                    className="h-[2.5px] sm:h-[3px] w-5 sm:w-6 bg-[#0E7C7B] mt-1 sm:mt-1.5 rounded-full
                               group-hover:w-full group-focus-visible:w-full
                               transition-all duration-300 ease-out"
                    aria-hidden="true"
                />
            </div>
        </Link>
    );
};

export default DinajpurLogo;