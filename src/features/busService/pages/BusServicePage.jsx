'use client';
import React, { useState, useEffect } from 'react';
import BusServiceCard from '../components/BusServiceCard';
import BusServiceFormModal from '../components/BusServiceFormModal';
import BusServiceDetailModal from '../components/BusServiceDetailModal';
import Button from '../../../components/common/Button';
import Loader from '../../../components/common/Loader';

const serviceTypes = ['সকল', 'এসি স্কা নিয়ে', 'নন-এসি চেয়ার', 'লোকাল ডাইরেক্ট'];

export const BusServicePage = () => {
    const [buses, setBuses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeType, setActiveType] = useState('সকল');
    const [searchQuery, setSearchQuery] = useState('');
    const [isFormModalOpen, setIsFormModalOpen] = useState(false);
    const [selectedBus, setSelectedBus] = useState(null);

    const fetchBuses = async () => {
        setLoading(true);
        try {
            const res = await fetch('http://localhost:5000/api/bus-services');
            const data = await res.json();
            if (data.success) {
                setBuses(data.data || []);
            }
        } catch (err) {
            console.error('Failed to fetch bus services:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBuses();
    }, []);

    // Filter logic
    const filteredBuses = buses.filter(item => {
        const matchesType = activeType === 'সকল' || 
            (activeType === 'এসি স্কা নিয়ে' && (item.serviceType.includes('এসি') || item.serviceType.toLowerCase().includes('ac'))) ||
            (activeType === 'নন-এসি চেয়ার' && (item.serviceType.includes('নন-এসি') || item.serviceType.toLowerCase().includes('non-ac'))) ||
            (activeType === 'লোকাল ডাইরেক্ট' && item.serviceType.includes('লোকাল'));

        const matchesSearch = !searchQuery || 
            item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.route.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.endPoint.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesType && matchesSearch;
    });

    return (
        <div className="space-y-6 max-w-7xl mx-auto pb-12">
            {/* Header Banner */}
            <div className="bg-white border border-brand-border rounded-xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div>
                    <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-white text-brand-teal border border-brand-teal mb-3">
                        🚌 পরিবহন ডিরেক্টরি • দিনাজপুর
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-black tracking-tight mb-2">
                        বাস সেবা ও সময়সূচী
                    </h1>
                    <p className="text-sm text-brand-muted max-w-2xl">
                        দিনাজপুর থেকে ঢাকা, চট্টগ্রাম, সিলেট, রংপুর ও বিভিন্ন জেলা শহরের সকল বাস কোম্পানির কাউন্টার নম্বর, ভাড়া ও ছাড়ার সময়সূচী।
                    </p>
                </div>
                <Button
                    variant="primary"
                    onClick={() => setIsFormModalOpen(true)}
                    className="w-full md:w-auto text-base shadow-xs"
                >
                    ＋ নতুন বাস সেবা যোগ করুন
                </Button>
            </div>

            {/* Filter & Search Bar */}
            <div className="bg-white border border-brand-border rounded-xl p-4 flex flex-col md:flex-row items-center justify-between gap-4">
                {/* Service Type Pills */}
                <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
                    {serviceTypes.map((type) => (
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

                {/* Search Input */}
                <div className="flex items-center gap-3 w-full md:w-auto">
                    <input
                        type="text"
                        placeholder="বাসের নাম বা গন্তব্য খুঁজুন..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="px-3.5 py-2 rounded-md border border-brand-border bg-white text-brand-black text-xs placeholder:text-brand-muted outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal w-full md:w-64"
                    />
                </div>
            </div>

            {/* Grid Listing */}
            {loading ? (
                <Loader message="দিনাজপুর বাস সেবাসমূহ লোড হচ্ছে..." />
            ) : filteredBuses.length === 0 ? (
                <div className="bg-white border border-brand-border rounded-xl p-12 text-center text-brand-muted">
                    <p className="text-base font-semibold text-brand-black mb-1">কোনো বাস সেবার তথ্য পাওয়া যায়নি</p>
                    <p className="text-xs mb-4">অনুগ্রহ করে ফিল্টার পরিবর্তন বা সার্চ কি-ওয়ার্ড চেক করুন।</p>
                    <Button variant="outline" onClick={() => { setActiveType('সকল'); setSearchQuery(''); }}>
                        ফিল্টার রিসেট করুন
                    </Button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredBuses.map((item) => (
                        <BusServiceCard
                            key={item._id || item.id}
                            item={item}
                            onSelect={(b) => setSelectedBus(b)}
                        />
                    ))}
                </div>
            )}

            {/* Form Modal */}
            <BusServiceFormModal
                isOpen={isFormModalOpen}
                onClose={() => setIsFormModalOpen(false)}
                onSubmitSuccess={() => fetchBuses()}
            />

            {/* Detail View Modal */}
            <BusServiceDetailModal
                item={selectedBus}
                onClose={() => setSelectedBus(null)}
            />
        </div>
    );
};

export default BusServicePage;
