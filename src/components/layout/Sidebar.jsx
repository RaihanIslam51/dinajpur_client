'use client';
import React from 'react';
import Link from 'next/link';

const categoriesList = [
    { name: 'Hospitals', path: '/categories/hospitals' },
    { name: 'Doctors', path: '/categories/doctors' },
    { name: 'Diagnostic Centers', path: '/categories/diagnostic-centers' },
    { name: 'Blood Donors', path: '/categories/blood-services' },
    { name: 'Fire Services', path: '/categories/fire-services' },
    { name: 'Police Stations', path: '/categories/police-stations' },
    { name: 'Bus Services', path: '/categories/bus-services' },
    { name: 'Train Services', path: '/categories/train-services' },
    { name: 'Courier Services', path: '/categories/courier-services' },
    { name: 'Electricity Office', path: '/categories/electricity-offices' },
    { name: 'Municipal Services', path: '/categories/municipal-services' },
    { name: 'Hotels', path: '/categories/hotels' },
    { name: 'Restaurants', path: '/categories/restaurants' },
    { name: 'Tourist Places', path: '/categories/tourist-places' },
    { name: 'House Rentals', path: '/categories/house-rentals' },
    { name: 'Property Listings', path: '/categories/properties' },
    { name: 'Job Openings', path: '/categories/jobs' },
    { name: 'Entrepreneurs', path: '/categories/entrepreneurs' },
    { name: 'Market Rates', path: '/categories/market-rates' },
    { name: 'Teachers / Tutors', path: '/categories/teachers' },
    { name: 'Products Marketplace', path: '/categories/products' },
];

export const Sidebar = () => {
    return (
        <aside className="w-64 bg-white border-r border-brand-border h-[calc(100vh-4rem)] sticky top-16 overflow-y-auto p-4 hidden lg:block">
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-muted mb-3 px-3">
                City Services (26 Modules)
            </h4>
            <nav className="flex flex-col gap-1">
                {categoriesList.map((cat, idx) => (
                    <Link
                        key={idx}
                        href={cat.path}
                        className="px-3 py-2 text-sm font-medium text-brand-black rounded-md hover:bg-gray-50 hover:text-brand-teal transition-colors"
                    >
                        {cat.name}
                    </Link>
                ))}
            </nav>
        </aside>
    );
};

export default Sidebar;
