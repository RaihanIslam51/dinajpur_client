'use client';
import React, { useState, useEffect } from 'react';
import PoliceStationCard from '../components/PoliceStationCard';
import PoliceStationFormModal from '../components/PoliceStationFormModal';
import PoliceStationDetailModal from '../components/PoliceStationDetailModal';
import Button from '../../../components/common/Button';
import Loader from '../../../components/common/Loader';

const stationTypeFilters = ['সকল', 'মডেল থানা', 'উপজেলা থানা', 'পুলিশ ফাঁড়ি', 'হাইওয়ে পুলিশ'];

export const PoliceStationPage = () => {
    const [stations, setStations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeType, setActiveType] = useState('সকল');
    const [searchQuery, setSearchQuery] = useState('');
    const [onlineGdOnly, setOnlineGdOnly] = useState(false);
    const [isFormModalOpen, setIsFormModalOpen] = useState(false);
    const [selectedStation, setSelectedStation] = useState(null);

    const fetchStations = async () => {
        setLoading(true);
        try {
            const res = await fetch('http://localhost:5000/api/police-stations');
            const data = await res.json();
            if (data.success) {
                setStations(data.data || []);
            }
        } catch (err) {
            console.error('Failed to fetch police stations:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStations();
    }, []);

    // Filter logic
    const filteredStations = stations.filter(item => {
        const matchesType = activeType === 'সকল' || 
            (activeType === 'মডেল থানা' && item.policeStationType.includes('মডেল')) ||
            (activeType === 'উপজেলা থানা' && item.policeStationType.includes('উপজেলা')) ||
            (activeType === 'পুলিশ ফাঁড়ি' && item.policeStationType.includes('ফাঁড়ি')) ||
            (activeType === 'হাইওয়ে পুলিশ' && item.policeStationType.includes('হাইওয়ে'));

        const matchesOnlineGd = !onlineGdOnly || item.onlineGD;

        const q = searchQuery.toLowerCase();
        const matchesSearch = !searchQuery || 
            item.name.toLowerCase().includes(q) ||
            item.area.toLowerCase().includes(q) ||
            item.ocName.toLowerCase().includes(q) ||
            item.address.toLowerCase().includes(q);

        return matchesType && matchesOnlineGd && matchesSearch;
    });

    return (
        <div className="space-y-6 max-w-7xl mx-auto pb-12">
            {/* Header Banner */}
            <div className="bg-white border border-brand-border rounded-xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div>
                    <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-white text-brand-teal border border-brand-teal mb-3">
                        👮 আইন-শৃঙ্খলা ও থানা সেবা • দিনাজপুর
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-black tracking-tight mb-2">
                        থানা পুলিশ ও ফাঁড়ির তালিকা
                    </h1>
                    <p className="text-sm text-brand-muted max-w-2xl">
                        দিনাজপুর জেলার সকল থানা, মডেল থানা, ফাঁড়ি, ওসি সাহেবের মোবাইল নম্বর, জরুরি ৯৯৯ হেল্পলাইন এবং অনলাইন জিডি সেবা।
                    </p>
                </div>
                <Button
                    variant="primary"
                    onClick={() => setIsFormModalOpen(true)}
                    className="w-full md:w-auto text-base shadow-xs"
                >
                    ＋ নতুন থানা যোগ করুন
                </Button>
            </div>

            {/* Filter & Search Bar */}
            <div className="bg-white border border-brand-border rounded-xl p-4 space-y-4">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    {/* Station Type Pills */}
                    <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 scrollbar-none">
                        <span className="text-xs font-bold text-brand-black whitespace-nowrap mr-1">থানার ধরণ:</span>
                        {stationTypeFilters.map((type) => (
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

                    {/* Search & Online GD Toggle */}
                    <div className="flex items-center gap-3 w-full sm:w-auto">
                        <label className="flex items-center gap-1.5 text-xs font-bold text-brand-black cursor-pointer whitespace-nowrap">
                            <input
                                type="checkbox"
                                checked={onlineGdOnly}
                                onChange={(e) => setOnlineGdOnly(e.target.checked)}
                                className="w-4 h-4 text-brand-teal rounded border-brand-border focus:ring-brand-teal"
                            />
                            💻 অনলাইন জিডি সুবিধাসম্পন্ন
                        </label>
                        <input
                            type="text"
                            placeholder="থানার নাম, এলাকা বা ওসি..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="px-3.5 py-2 rounded-md border border-brand-border bg-white text-brand-black text-xs placeholder:text-brand-muted outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal w-full sm:w-60"
                        />
                    </div>
                </div>
            </div>

            {/* Grid Listing */}
            {loading ? (
                <Loader message="দিনাজপুর জেলার থানাসমূহ লোড হচ্ছে..." />
            ) : filteredStations.length === 0 ? (
                <div className="bg-white border border-brand-border rounded-xl p-12 text-center text-brand-muted">
                    <p className="text-base font-semibold text-brand-black mb-1">কোনো থানার তথ্য পাওয়া যায়নি</p>
                    <p className="text-xs mb-4">অনুগ্রহ করে ফিল্টার পরিবর্তন বা সার্চ কি-ওয়ার্ড চেক করুন।</p>
                    <Button variant="outline" onClick={() => { setActiveType('সকল'); setOnlineGdOnly(false); setSearchQuery(''); }}>
                        ফিল্টার রিসেট করুন
                    </Button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredStations.map((item) => (
                        <PoliceStationCard
                            key={item._id || item.id}
                            item={item}
                            onSelect={(ps) => setSelectedStation(ps)}
                        />
                    ))}
                </div>
            )}

            {/* Form Modal */}
            <PoliceStationFormModal
                isOpen={isFormModalOpen}
                onClose={() => setIsFormModalOpen(false)}
                onSubmitSuccess={() => fetchStations()}
            />

            {/* Detail View Modal */}
            <PoliceStationDetailModal
                item={selectedStation}
                onClose={() => setSelectedStation(null)}
            />
        </div>
    );
};

export default PoliceStationPage;
