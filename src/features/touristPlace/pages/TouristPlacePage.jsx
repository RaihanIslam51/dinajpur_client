'use client';
import React, { useState, useEffect } from 'react';
import TouristPlaceCard from '../components/TouristPlaceCard';
import TouristPlaceFormModal from '../components/TouristPlaceFormModal';
import TouristPlaceDetailModal from '../components/TouristPlaceDetailModal';
import Button from '../../../components/common/Button';
import Loader from '../../../components/common/Loader';

const categories = ['সকল', 'ঐতিহাসিক ও প্রত্নতাত্ত্বিক', 'প্রাকৃতিক সৌন্দর্য ও দিঘি', 'বিনোদন পার্ক', 'ধর্মীয় স্থান'];
const areas = ['সকল এলাকা', 'দিনাজপুর সদর', 'কাহারোল', 'নবাবগঞ্জ', 'বীরগঞ্জ', 'ফুলবাড়ী'];

export const TouristPlacePage = () => {
    const [spots, setSpots] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeCategory, setActiveCategory] = useState('সকল');
    const [selectedArea, setSelectedArea] = useState('সকল এলাকা');
    const [searchQuery, setSearchQuery] = useState('');
    const [isFormModalOpen, setIsFormModalOpen] = useState(false);
    const [selectedSpot, setSelectedSpot] = useState(null);

    const fetchSpots = async () => {
        setLoading(true);
        try {
            const res = await fetch('http://localhost:5000/api/tourist-places');
            const data = await res.json();
            if (data.success) {
                setSpots(data.data || []);
            }
        } catch (err) {
            console.error('Failed to fetch tourist places:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSpots();
    }, []);

    // Filter logic
    const filteredSpots = spots.filter(item => {
        const matchesCategory = activeCategory === 'সকল' || item.category === activeCategory;
        const matchesArea = selectedArea === 'সকল এলাকা' || item.area === selectedArea;
        const matchesSearch = !searchQuery || 
            item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.area.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesArea && matchesSearch;
    });

    return (
        <div className="space-y-6 max-w-7xl mx-auto pb-12">
            {/* Header Banner */}
            <div className="bg-white border border-brand-border rounded-xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div>
                    <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-white text-brand-teal border border-brand-teal mb-3">
                        🕌 পর্যটন ও ভ্রমণ নির্দেশিকা
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-black tracking-tight mb-2">
                        দিনাজপুরের দর্শনীয় স্থানসমূহ
                    </h1>
                    <p className="text-sm text-brand-muted max-w-2xl">
                        দিনাজপুরের ইতিহাস, পোড়ামাটির শিল্পশৈলী, সর্ববৃহৎ মানবসৃষ্ট দিঘি ও আকর্ষণীয় পর্যটন কেন্দ্রসমূহের পরিচিতি।
                    </p>
                </div>
                <Button
                    variant="primary"
                    onClick={() => setIsFormModalOpen(true)}
                    className="w-full md:w-auto text-base shadow-xs"
                >
                    ＋ নতুন দর্শনীয় স্থান যোগ করুন
                </Button>
            </div>

            {/* Filter & Search Bar */}
            <div className="bg-white border border-brand-border rounded-xl p-4 flex flex-col md:flex-row items-center justify-between gap-4">
                {/* Category Pills */}
                <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border ${
                                activeCategory === cat
                                    ? 'bg-brand-teal text-white border-brand-teal'
                                    : 'bg-white text-brand-black border-brand-border hover:border-brand-teal'
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Search & Area Filter */}
                <div className="flex items-center gap-3 w-full md:w-auto">
                    <select
                        value={selectedArea}
                        onChange={(e) => setSelectedArea(e.target.value)}
                        className="px-3.5 py-2 rounded-md border border-brand-border bg-white text-brand-black text-xs outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal"
                    >
                        {areas.map(a => <option key={a} value={a}>{a}</option>)}
                    </select>

                    <input
                        type="text"
                        placeholder="স্থান বা এলাকা খুঁজুন..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="px-3.5 py-2 rounded-md border border-brand-border bg-white text-brand-black text-xs placeholder:text-brand-muted outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal w-full md:w-52"
                    />
                </div>
            </div>

            {/* Grid Listing */}
            {loading ? (
                <Loader message="দিনাজপুরের দর্শনীয় স্থানসমূহ লোড হচ্ছে..." />
            ) : filteredSpots.length === 0 ? (
                <div className="bg-white border border-brand-border rounded-xl p-12 text-center text-brand-muted">
                    <p className="text-base font-semibold text-brand-black mb-1">কোনো দর্শনীয় স্থান পাওয়া যায়নি</p>
                    <p className="text-xs mb-4">অনুগ্রহ করে ফিল্টার পরিবর্তন বা সার্চ কি-ওয়ার্ড চেক করুন।</p>
                    <Button variant="outline" onClick={() => { setActiveCategory('সকল'); setSelectedArea('সকল এলাকা'); setSearchQuery(''); }}>
                        ফিল্টার রিসেট করুন
                    </Button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredSpots.map((spot) => (
                        <TouristPlaceCard
                            key={spot._id || spot.id}
                            item={spot}
                            onSelect={(s) => setSelectedSpot(s)}
                        />
                    ))}
                </div>
            )}

            {/* Entry Form Modal */}
            <TouristPlaceFormModal
                isOpen={isFormModalOpen}
                onClose={() => setIsFormModalOpen(false)}
                onSubmitSuccess={() => fetchSpots()}
            />

            {/* Detail View Modal */}
            <TouristPlaceDetailModal
                spot={selectedSpot}
                onClose={() => setSelectedSpot(null)}
            />
        </div>
    );
};

export default TouristPlacePage;
