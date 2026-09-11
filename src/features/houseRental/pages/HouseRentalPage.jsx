'use client';
import React, { useState, useEffect } from 'react';
import HouseRentalCard from '../components/HouseRentalCard';
import HouseRentalFormModal from '../components/HouseRentalFormModal';
import HouseRentalDetailModal from '../components/HouseRentalDetailModal';
import Button from '../../../components/common/Button';
import Loader from '../../../components/common/Loader';

const propertyTypes = ['সকল', 'ফ্ল্যাট / এপার্টমেন্ট', 'সাবলেট', 'মেস / সিট', 'সম্পূর্ণ বাড়ি'];
const areas = ['সকল এলাকা', 'উপশহর', 'দিনাজপুর সদর', 'সুইহারী', 'পুলহাট'];

export const HouseRentalPage = () => {
    const [rentals, setRentals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeType, setActiveType] = useState('সকল');
    const [selectedArea, setSelectedArea] = useState('সকল এলাকা');
    const [selectedBedrooms, setSelectedBedrooms] = useState('0');
    const [searchQuery, setSearchQuery] = useState('');
    const [isFormModalOpen, setIsFormModalOpen] = useState(false);
    const [selectedRental, setSelectedRental] = useState(null);

    const fetchRentals = async () => {
        setLoading(true);
        try {
            const res = await fetch('http://localhost:5000/api/house-rentals');
            const data = await res.json();
            if (data.success) {
                setRentals(data.data || []);
            }
        } catch (err) {
            console.error('Failed to fetch house rentals:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRentals();
    }, []);

    // Filter logic
    const filteredRentals = rentals.filter(item => {
        const matchesType = activeType === 'সকল' || item.propertyType === activeType;
        const matchesArea = selectedArea === 'সকল এলাকা' || item.area === selectedArea;
        const matchesBed = selectedBedrooms === '0' || Number(item.bedrooms) === Number(selectedBedrooms);
        const matchesSearch = !searchQuery || 
            item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.area.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesType && matchesArea && matchesBed && matchesSearch;
    });

    return (
        <div className="space-y-6 max-w-7xl mx-auto pb-12">
            {/* Header Banner */}
            <div className="bg-white border border-brand-border rounded-xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div>
                    <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-white text-brand-teal border border-brand-teal mb-3">
                        🏠 আবাসন ডিরেক্টরি • দিনাজপুর
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-black tracking-tight mb-2">
                        বাসা ও ফ্ল্যাট ভাড়া
                    </h1>
                    <p className="text-sm text-brand-muted max-w-2xl">
                        দিনাজপুরের বিভিন্ন এলাকায় ফ্যামিলি ফ্ল্যাট, সাবলেট, ও স্টুডেন্ট ব্যাচেলর মেসের সরাসরি বাড়িওয়ালার পোস্ট।
                    </p>
                </div>
                <Button
                    variant="primary"
                    onClick={() => setIsFormModalOpen(true)}
                    className="w-full md:w-auto text-base shadow-xs"
                >
                    ＋ নতুন বাসা ভাড়া পোস্ট করুন
                </Button>
            </div>

            {/* Filter & Search Bar */}
            <div className="bg-white border border-brand-border rounded-xl p-4 flex flex-col md:flex-row items-center justify-between gap-4">
                {/* Property Type Pills */}
                <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
                    {propertyTypes.map((type) => (
                        <button
                            key={type}
                            onClick={() => setActiveType(type)}
                            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border ${
                                activeType === type
                                    ? 'bg-brand-teal text-white border-brand-teal'
                                    : 'bg-white text-brand-black border-brand-border hover:border-brand-teal'
                            }`}
                        >
                            {type}
                        </button>
                    ))}
                </div>

                {/* Filters & Search Input */}
                <div className="flex items-center gap-3 w-full md:w-auto">
                    <select
                        value={selectedArea}
                        onChange={(e) => setSelectedArea(e.target.value)}
                        className="px-3.5 py-2 rounded-md border border-brand-border bg-white text-brand-black text-xs outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal"
                    >
                        {areas.map(a => <option key={a} value={a}>{a}</option>)}
                    </select>

                    <select
                        value={selectedBedrooms}
                        onChange={(e) => setSelectedBedrooms(e.target.value)}
                        className="px-3.5 py-2 rounded-md border border-brand-border bg-white text-brand-black text-xs outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal"
                    >
                        <option value="0">সকল বেডরুম</option>
                        <option value="1">১ বেডরুম</option>
                        <option value="2">২ বেডরুম</option>
                        <option value="3">৩ বেডরুম</option>
                    </select>

                    <input
                        type="text"
                        placeholder="ঠিকানা বা শিরোনাম খুঁজুন..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="px-3.5 py-2 rounded-md border border-brand-border bg-white text-brand-black text-xs placeholder:text-brand-muted outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal w-full md:w-48"
                    />
                </div>
            </div>

            {/* Grid Listing */}
            {loading ? (
                <Loader message="দিনাজপুরের বাসা ভাড়ার পোস্টসমূহ লোড হচ্ছে..." />
            ) : filteredRentals.length === 0 ? (
                <div className="bg-white border border-brand-border rounded-xl p-12 text-center text-brand-muted">
                    <p className="text-base font-semibold text-brand-black mb-1">কোনো বাসা ভাড়ার তথ্য পাওয়া যায়নি</p>
                    <p className="text-xs mb-4">অনুগ্রহ করে ফিল্টার রিসেট করুন অথবা নতুন পোস্ট করুন।</p>
                    <Button variant="outline" onClick={() => { setActiveType('সকল'); setSelectedArea('সকল এলাকা'); setSelectedBedrooms('0'); setSearchQuery(''); }}>
                        ফিল্টার রিসেট করুন
                    </Button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredRentals.map((item) => (
                        <HouseRentalCard
                            key={item._id || item.id}
                            item={item}
                            onSelect={(r) => setSelectedRental(r)}
                        />
                    ))}
                </div>
            )}

            {/* Form Modal */}
            <HouseRentalFormModal
                isOpen={isFormModalOpen}
                onClose={() => setIsFormModalOpen(false)}
                onSubmitSuccess={() => fetchRentals()}
            />

            {/* Detail View Modal */}
            <HouseRentalDetailModal
                item={selectedRental}
                onClose={() => setSelectedRental(null)}
            />
        </div>
    );
};

export default HouseRentalPage;
