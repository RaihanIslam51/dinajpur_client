'use client';
import React, { useState, useEffect } from 'react';
import BloodServiceCard from '../components/BloodServiceCard';
import BloodServiceFormModal from '../components/BloodServiceFormModal';
import BloodServiceDetailModal from '../components/BloodServiceDetailModal';
import Button from '../../../components/common/Button';
import Loader from '../../../components/common/Loader';

const bloodGroupFilters = ['সকল', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export const BloodServicePage = () => {
    const [donors, setDonors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeGroup, setActiveGroup] = useState('সকল');
    const [searchQuery, setSearchQuery] = useState('');
    const [emergencyOnly, setEmergencyOnly] = useState(false);
    const [isFormModalOpen, setIsFormModalOpen] = useState(false);
    const [selectedDonor, setSelectedDonor] = useState(null);

    const fetchDonors = async () => {
        setLoading(true);
        try {
            const res = await fetch('http://localhost:5000/api/blood-services');
            const data = await res.json();
            if (data.success) {
                setDonors(data.data || []);
            }
        } catch (err) {
            console.error('Failed to fetch blood services:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDonors();
    }, []);

    // Filter logic
    const filteredDonors = donors.filter(item => {
        const matchesGroup = activeGroup === 'সকল' || item.bloodGroup === activeGroup;
        const matchesEmergency = !emergencyOnly || item.availableForEmergency;

        const q = searchQuery.toLowerCase();
        const matchesSearch = !searchQuery || 
            item.name.toLowerCase().includes(q) ||
            item.area.toLowerCase().includes(q) ||
            item.hospital.toLowerCase().includes(q) ||
            item.bloodGroup.toLowerCase().includes(q);

        return matchesGroup && matchesEmergency && matchesSearch;
    });

    return (
        <div className="space-y-6 max-w-7xl mx-auto pb-12">
            {/* Header Banner */}
            <div className="bg-white border border-brand-border rounded-xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div>
                    <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-red-50 text-red-700 border border-red-200 mb-3">
                        🩸 জরুরি রক্তদান ডিরেক্টরি • দিনাজপুর
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-black tracking-tight mb-2">
                        রক্ত সেবা ও স্বেচ্ছাসেবী রক্তদাতা
                    </h1>
                    <p className="text-sm text-brand-muted max-w-2xl">
                        দিনাজপুরের সকল রক্তের গ্রুপের স্বেচ্ছাসেবী রক্তদাতা, ব্লাড ব্যাংক এবং রক্তদান সংস্থার সাথে সরাসরি যোগাযোগ করুন।
                    </p>
                </div>
                <Button
                    variant="primary"
                    onClick={() => setIsFormModalOpen(true)}
                    className="w-full md:w-auto text-base shadow-xs bg-red-600 hover:bg-red-700 border-red-600"
                >
                    ＋ নতুন রক্তদাতা / সংস্থা যোগ করুন
                </Button>
            </div>

            {/* Blood Group Filter Bar */}
            <div className="bg-white border border-brand-border rounded-xl p-4 space-y-4">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    {/* Blood Group Pills */}
                    <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 scrollbar-none">
                        <span className="text-xs font-bold text-brand-black whitespace-nowrap mr-1">রক্তের গ্রুপ:</span>
                        {bloodGroupFilters.map((bg) => (
                            <button
                                key={bg}
                                onClick={() => setActiveGroup(bg)}
                                className={`px-3 py-1 rounded-full text-xs font-extrabold whitespace-nowrap transition-all border ${
                                    activeGroup === bg
                                        ? 'bg-red-600 text-white border-red-600 shadow-xs'
                                        : 'bg-white text-brand-black border-brand-border hover:border-red-500'
                                }`}
                            >
                                {bg}
                            </button>
                        ))}
                    </div>

                    {/* Search & Emergency Checkbox */}
                    <div className="flex items-center gap-3 w-full sm:w-auto">
                        <label className="flex items-center gap-1.5 text-xs font-bold text-red-700 cursor-pointer whitespace-nowrap">
                            <input
                                type="checkbox"
                                checked={emergencyOnly}
                                onChange={(e) => setEmergencyOnly(e.target.checked)}
                                className="w-4 h-4 text-red-600 rounded border-brand-border focus:ring-red-500"
                            />
                            🚑 ২৪/৭ জরুরি রক্তদাতা
                        </label>
                        <input
                            type="text"
                            placeholder="ডোনারের নাম, গ্রুপ বা এলাকা খুঁজুন..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="px-3.5 py-2 rounded-md border border-brand-border bg-white text-brand-black text-xs placeholder:text-brand-muted outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal w-full sm:w-60"
                        />
                    </div>
                </div>
            </div>

            {/* Grid Listing */}
            {loading ? (
                <Loader message="দিনাজপুরের রক্তদাতা ও ব্লাড ব্যাংকসমূহ লোড হচ্ছে..." />
            ) : filteredDonors.length === 0 ? (
                <div className="bg-white border border-brand-border rounded-xl p-12 text-center text-brand-muted">
                    <p className="text-base font-semibold text-brand-black mb-1">কোনো রক্তদাতার তথ্য পাওয়া যায়নি</p>
                    <p className="text-xs mb-4">অনুগ্রহ করে রক্তের গ্রুপ ফিল্টার পরিবর্তন বা সার্চ কি-ওয়ার্ড চেক করুন।</p>
                    <Button variant="outline" onClick={() => { setActiveGroup('সকল'); setEmergencyOnly(false); setSearchQuery(''); }}>
                        ফিল্টার রিসেট করুন
                    </Button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredDonors.map((item) => (
                        <BloodServiceCard
                            key={item._id || item.id}
                            item={item}
                            onSelect={(d) => setSelectedDonor(d)}
                        />
                    ))}
                </div>
            )}

            {/* Form Modal */}
            <BloodServiceFormModal
                isOpen={isFormModalOpen}
                onClose={() => setIsFormModalOpen(false)}
                onSubmitSuccess={() => fetchDonors()}
            />

            {/* Detail View Modal */}
            <BloodServiceDetailModal
                item={selectedDonor}
                onClose={() => setSelectedDonor(null)}
            />
        </div>
    );
};

export default BloodServicePage;
