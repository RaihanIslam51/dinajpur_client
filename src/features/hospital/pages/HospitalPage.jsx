'use client';
import React, { useState, useEffect } from 'react';
import HospitalCard from '../components/HospitalCard';
import HospitalFormModal from '../components/HospitalFormModal';
import HospitalDetailModal from '../components/HospitalDetailModal';
import Button from '../../../components/common/Button';
import Loader from '../../../components/common/Loader';

const hospitalTypes = ['সকল', 'সরকারি', 'বেসরকারি', 'বিশেষায়িত', 'জরুরি আইসিইউ'];

export const HospitalPage = () => {
    const [hospitals, setHospitals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeType, setActiveType] = useState('সকল');
    const [searchQuery, setSearchQuery] = useState('');
    const [isFormModalOpen, setIsFormModalOpen] = useState(false);
    const [selectedHospital, setSelectedHospital] = useState(null);

    const fetchHospitals = async () => {
        setLoading(true);
        try {
            const res = await fetch('http://localhost:5000/api/hospitals');
            const data = await res.json();
            if (data.success) {
                setHospitals(data.data || []);
            }
        } catch (err) {
            console.error('Failed to fetch hospitals:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchHospitals();
    }, []);

    // Filter logic
    const filteredHospitals = hospitals.filter(item => {
        const matchesType = activeType === 'সকল' || 
            (activeType === 'সরকারি' && item.hospitalType.includes('সরকারি')) ||
            (activeType === 'বেসরকারি' && item.hospitalType.includes('বেসরকারি')) ||
            (activeType === 'বিশেষায়িত' && item.hospitalType.includes('বিশেষায়িত')) ||
            (activeType === 'জরুরি আইসিইউ' && item.icuAvailable);

        const matchesSearch = !searchQuery || 
            item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.area.toLowerCase().includes(searchQuery.toLowerCase());

        return matchesType && matchesSearch;
    });

    return (
        <div className="space-y-6 max-w-7xl mx-auto pb-12">
            {/* Header Banner */}
            <div className="bg-white border border-brand-border rounded-xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div>
                    <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-white text-brand-teal border border-brand-teal mb-3">
                        🏥 স্বাস্থ্যসেবা ডিরেক্টরি • দিনাজপুর
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-black tracking-tight mb-2">
                        হাসপাতাল ও চিকিৎসাকেন্দ্র
                    </h1>
                    <p className="text-sm text-brand-muted max-w-2xl">
                        দিনাজপুরের সকল সরকারি, বেসরকারি ও বিশেষায়িত হাসপাতালের ফোন নম্বর, আইসিইউ/সিসিইউ সুবিধা, মোট বেড সংখ্যা এবং জরুরি অ্যাম্বুলেন্স হটলাইন।
                    </p>
                </div>
                <Button
                    variant="primary"
                    onClick={() => setIsFormModalOpen(true)}
                    className="w-full md:w-auto text-base shadow-xs"
                >
                    ＋ নতুন হাসপাতাল যোগ করুন
                </Button>
            </div>

            {/* Filter & Search Bar */}
            <div className="bg-white border border-brand-border rounded-xl p-4 flex flex-col md:flex-row items-center justify-between gap-4">
                {/* Hospital Type Pills */}
                <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
                    {hospitalTypes.map((type) => (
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
                        placeholder="হাসপাতালের নাম বা এলাকা খুঁজুন..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="px-3.5 py-2 rounded-md border border-brand-border bg-white text-brand-black text-xs placeholder:text-brand-muted outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal w-full md:w-64"
                    />
                </div>
            </div>

            {/* Grid Listing */}
            {loading ? (
                <Loader message="দিনাজপুর শহরের হাসপাতালসমূহ লোড হচ্ছে..." />
            ) : filteredHospitals.length === 0 ? (
                <div className="bg-white border border-brand-border rounded-xl p-12 text-center text-brand-muted">
                    <p className="text-base font-semibold text-brand-black mb-1">কোনো হাসপাতালের তথ্য পাওয়া যায়নি</p>
                    <p className="text-xs mb-4">অনুগ্রহ করে ফিল্টার পরিবর্তন বা সার্চ কি-ওয়ার্ড চেক করুন।</p>
                    <Button variant="outline" onClick={() => { setActiveType('সকল'); setSearchQuery(''); }}>
                        ফিল্টার রিসেট করুন
                    </Button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredHospitals.map((item) => (
                        <HospitalCard
                            key={item._id || item.id}
                            item={item}
                            onSelect={(h) => setSelectedHospital(h)}
                        />
                    ))}
                </div>
            )}

            {/* Form Modal */}
            <HospitalFormModal
                isOpen={isFormModalOpen}
                onClose={() => setIsFormModalOpen(false)}
                onSubmitSuccess={() => fetchHospitals()}
            />

            {/* Detail View Modal */}
            <HospitalDetailModal
                item={selectedHospital}
                onClose={() => setSelectedHospital(null)}
            />
        </div>
    );
};

export default HospitalPage;
