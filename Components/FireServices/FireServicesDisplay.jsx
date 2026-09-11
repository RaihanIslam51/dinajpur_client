'use client';

import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import { 
    FiAlertCircle, FiSearch, FiPlus, FiGrid, FiList, 
    FiFilter, FiPhone, FiRefreshCw, FiShield 
} from 'react-icons/fi';
import { apiCall } from '../../lib/api';
import FireServiceCard from '../../src/features/fireService/components/FireServiceCard';
import FireServiceFormModal from '../../src/features/fireService/components/FireServiceFormModal';
import FireServiceDetailModal from '../../src/features/fireService/components/FireServiceDetailModal';
import { 
    getFireServices, 
    createFireService, 
    updateFireService, 
    deleteFireService 
} from '../../src/features/fireService/services/fireServiceService';

const SERVICE_TYPES = [
    'সকল সেবা',
    'ফায়ার সার্ভিস',
    'এ্যাম্বুলেন্স সেবা',
    'জাতীয় জরুরি সেবা ৯৯৯',
    'বিদ্যুৎ সেবা',
    'গ্যাস জরুরি সেবা'
];

export default function FireServicesDisplay() {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [viewMode, setViewMode] = useState('grid');
    const [selectedServiceType, setSelectedServiceType] = useState('সকল সেবা');
    const [searchQuery, setSearchQuery] = useState('');

    // Modal states
    const [isFormModalOpen, setIsFormModalOpen] = useState(false);
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
    const [editingService, setEditingService] = useState(null);
    const [selectedServiceDetail, setSelectedServiceDetail] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        fetchServices();
    }, []);

    const fetchServices = async () => {
        setLoading(true);
        try {
            const res = await getFireServices();
            let items = [];
            if (Array.isArray(res)) {
                items = res;
            } else if (res && Array.isArray(res.data)) {
                items = res.data;
            } else if (res && res.success && Array.isArray(res.data)) {
                items = res.data;
            }

            if (items.length > 0) {
                setServices(items);
            } else {
                const legacyRes = await apiCall('/api/fire-services');
                const legacyData = await legacyRes.json();
                if (legacyData && Array.isArray(legacyData.data)) {
                    setServices(legacyData.data);
                } else if (Array.isArray(legacyData)) {
                    setServices(legacyData);
                }
            }
        } catch (error) {
            console.error('Error fetching emergency services:', error);
            try {
                const rawRes = await fetch('http://localhost:5000/api/fire-services');
                const rawJson = await rawRes.json();
                if (rawJson && Array.isArray(rawJson.data)) {
                    setServices(rawJson.data);
                }
            } catch (err) {
                console.error('Fallback fetch error:', err);
            }
        } finally {
            setLoading(false);
        }
    };

    const handleCreateOrUpdate = async (formData) => {
        setIsSubmitting(true);
        try {
            if (editingService) {
                const res = await updateFireService(editingService._id || editingService.id, formData);
                if (res) {
                    Swal.fire('সফল!', 'জরুরি সেবার তথ্য হালনাগাদ করা হয়েছে।', 'success');
                    fetchServices();
                    setIsFormModalOpen(false);
                    setEditingService(null);
                }
            } else {
                const res = await createFireService(formData);
                if (res) {
                    Swal.fire('সফল!', 'নতুন জরুরি সেবা যুক্ত করা হয়েছে।', 'success');
                    fetchServices();
                    setIsFormModalOpen(false);
                }
            }
        } catch (err) {
            console.error('Error saving emergency service:', err);
            Swal.fire('ত্রুটি!', 'তথ্য সংরক্ষণে ব্যর্থ হয়েছে।', 'error');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDelete = async (id) => {
        const result = await Swal.fire({
            title: 'আপনি কি নিশ্চিত?',
            text: "এই জরুরি সেবার তথ্যটি ডিলিট করতে চান?",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'হ্যাঁ, ডিলিট করুন!',
            cancelButtonText: 'বাতিল'
        });

        if (result.isConfirmed) {
            try {
                await deleteFireService(id);
                Swal.fire('ডিলিট হয়েছে!', 'তথ্যটি মুছে ফেলা হয়েছে।', 'success');
                fetchServices();
            } catch (err) {
                console.error('Delete error:', err);
                Swal.fire('ত্রুটি!', 'মুছে ফেলতে ব্যর্থ হয়েছে।', 'error');
            }
        }
    };

    const handleOpenEdit = (item) => {
        setEditingService(item);
        setIsFormModalOpen(true);
    };

    const handleOpenDetail = (item) => {
        setSelectedServiceDetail(item);
        setIsDetailModalOpen(true);
    };

    // Filtering logic
    const filteredServices = services.filter(item => {
        const matchesType = selectedServiceType === 'সকল সেবা' || item.serviceType === selectedServiceType;
        const name = item.name || item.stationName || '';
        const area = item.area || item.location || '';
        const hotline = item.hotline || item.emergencyNumber || '';
        
        const matchesSearch = searchQuery === '' || 
            name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            area.toLowerCase().includes(searchQuery.toLowerCase()) ||
            hotline.toLowerCase().includes(searchQuery.toLowerCase());

        return matchesType && matchesSearch;
    });

    return (
        <div className="min-h-screen bg-white py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto space-y-6">
                
                {/* Header Banner */}
                <div className="bg-[#0E7C7B] rounded-3xl p-6 sm:p-8 text-white shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div className="space-y-2">
                        <div className="inline-flex items-center gap-2 bg-white/15 px-3 py-1 rounded-full text-xs text-white backdrop-blur-sm font-semibold">
                            <FiAlertCircle className="text-white text-sm" /> ২৪/৭ জরুরি সেবা ডিরেক্টরি
                        </div>
                        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">জরুরি সেবা (Emergency Services)</h1>
                        <p className="text-teal-100 text-sm max-w-xl">
                            দিনাজপুর জেলা ফায়ার সার্ভিস, এ্যাম্বুলেন্স হটলাইন, জাতীয় জরুরি সেবা ৯৯৯, বিদ্যুৎ ও গ্যাসে জরুরি সহায়তার অফিসিয়াল নম্বর
                        </p>
                    </div>

                    <button
                        onClick={() => {
                            setEditingService(null);
                            setIsFormModalOpen(true);
                        }}
                        className="bg-white hover:bg-gray-100 text-[#0E7C7B] font-bold px-6 py-3.5 rounded-xl shadow-sm transition-all duration-300 flex items-center gap-2 shrink-0 border border-white"
                    >
                        <FiPlus className="text-xl" /> নতুন জরুরি সেবা যুক্ত করুন
                    </button>
                </div>

                {/* Emergency Quick Hotlines Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                    <a href="tel:999" className="bg-white border border-gray-200 text-[#111111] p-4 rounded-2xl shadow-sm hover:border-[#0E7C7B] hover:shadow-md transition-all flex items-center justify-between group">
                        <div>
                            <span className="text-[10px] font-bold text-gray-500 uppercase block">জাতীয় জরুরি সেবা</span>
                            <span className="text-2xl font-black text-[#111111] block">৯৯৯</span>
                        </div>
                        <div className="bg-[#0E7C7B]/10 text-[#0E7C7B] p-2.5 rounded-xl group-hover:bg-[#0E7C7B] group-hover:text-white transition-colors">
                            <FiPhone className="text-xl" />
                        </div>
                    </a>

                    <a href="tel:053165123" className="bg-white border border-gray-200 text-[#111111] p-4 rounded-2xl shadow-sm hover:border-[#0E7C7B] hover:shadow-md transition-all flex items-center justify-between group">
                        <div>
                            <span className="text-[10px] font-bold text-gray-500 uppercase block">দিনাজপুর ফায়ার স্টেশন</span>
                            <span className="text-lg font-extrabold text-[#111111] block">০৫৩১-৬৫১২৩</span>
                        </div>
                        <div className="bg-[#0E7C7B]/10 text-[#0E7C7B] p-2.5 rounded-xl group-hover:bg-[#0E7C7B] group-hover:text-white transition-colors">
                            <FiPhone className="text-xl" />
                        </div>
                    </a>

                    <a href="tel:01711445566" className="bg-white border border-gray-200 text-[#111111] p-4 rounded-2xl shadow-sm hover:border-[#0E7C7B] hover:shadow-md transition-all flex items-center justify-between group">
                        <div>
                            <span className="text-[10px] font-bold text-gray-500 uppercase block">জরুরি এ্যাম্বুলেন্স</span>
                            <span className="text-sm font-extrabold text-[#111111] block">০১৭১১-৪৪৫৫৬৬</span>
                        </div>
                        <div className="bg-[#0E7C7B]/10 text-[#0E7C7B] p-2.5 rounded-xl group-hover:bg-[#0E7C7B] group-hover:text-white transition-colors">
                            <FiPhone className="text-xl" />
                        </div>
                    </a>

                    <a href="tel:16163" className="bg-white border border-gray-200 text-[#111111] p-4 rounded-2xl shadow-sm hover:border-[#0E7C7B] hover:shadow-md transition-all flex items-center justify-between group">
                        <div>
                            <span className="text-[10px] font-bold text-gray-500 uppercase block">নেসকো বিদ্যুৎ হটলাইন</span>
                            <span className="text-2xl font-black text-[#111111] block">১৬১৬৩</span>
                        </div>
                        <div className="bg-[#0E7C7B]/10 text-[#0E7C7B] p-2.5 rounded-xl group-hover:bg-[#0E7C7B] group-hover:text-white transition-colors">
                            <FiPhone className="text-xl" />
                        </div>
                    </a>
                </div>

                {/* Filter & Search Toolbar */}
                <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm space-y-4">
                    <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
                        {/* Search Bar */}
                        <div className="relative w-full md:w-96">
                            <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-base" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="সেবার নাম, হটলাইন বা এলাকা খুঁজুন..."
                                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#0E7C7B] focus:bg-white transition-all"
                            />
                        </div>

                        {/* View Mode & Count */}
                        <div className="flex items-center justify-between w-full md:w-auto gap-4">
                            <span className="text-xs font-semibold text-gray-500 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-200">
                                মোট জরুরি সেবা: <strong className="text-[#0E7C7B]">{filteredServices.length}</strong> টি
                            </span>

                            <div className="flex items-center gap-1 bg-gray-50 p-1 rounded-xl border border-gray-200">
                                <button
                                    onClick={() => setViewMode('grid')}
                                    className={`p-2 rounded-lg text-sm transition-all ${viewMode === 'grid' ? 'bg-[#0E7C7B] text-white shadow-sm font-bold' : 'text-gray-600 hover:text-[#111111]'}`}
                                    title="Grid View"
                                >
                                    <FiGrid />
                                </button>
                                <button
                                    onClick={() => setViewMode('list')}
                                    className={`p-2 rounded-lg text-sm transition-all ${viewMode === 'list' ? 'bg-[#0E7C7B] text-white shadow-sm font-bold' : 'text-gray-600 hover:text-[#111111]'}`}
                                    title="List View"
                                >
                                    <FiList />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Service Type Filter Pills */}
                    <div className="pt-2 border-t border-gray-200 flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                        <span className="text-xs font-bold text-gray-500 shrink-0 flex items-center gap-1">
                            <FiFilter /> সেবার ধরন:
                        </span>
                        <div className="flex gap-2 overflow-x-auto pb-1 w-full scrollbar-none">
                            {SERVICE_TYPES.map(st => (
                                <button
                                    key={st}
                                    onClick={() => setSelectedServiceType(st)}
                                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                                        selectedServiceType === st 
                                            ? 'bg-[#0E7C7B] text-white shadow-sm' 
                                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                    }`}
                                >
                                    {st}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Emergency Services Grid / List */}
                {loading ? (
                    <div className="py-20 text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0E7C7B] mx-auto mb-4"></div>
                        <p className="text-gray-600 text-sm font-medium">জরুরি সেবার তথ্য লোড হচ্ছে...</p>
                    </div>
                ) : filteredServices.length === 0 ? (
                    <div className="bg-white rounded-2xl p-12 text-center border border-gray-200 space-y-4">
                        <div className="w-16 h-16 bg-[#0E7C7B]/10 text-[#0E7C7B] rounded-full flex items-center justify-center mx-auto text-2xl">
                            <FiAlertCircle />
                        </div>
                        <h3 className="text-xl font-bold text-[#111111]">কোনো জরুরি সেবার তথ্য পাওয়া যায়নি</h3>
                        <p className="text-gray-500 text-sm max-w-md mx-auto">
                            আপনার অনুসন্ধানের সাথে মিলে এমন কোনো সেবার নম্বর পাওয়া যায়নি।
                        </p>
                        <button
                            onClick={() => {
                                setSelectedServiceType('সকল সেবা');
                                setSearchQuery('');
                            }}
                            className="inline-flex items-center gap-2 bg-[#111111] text-white font-medium text-xs px-4 py-2 rounded-xl hover:bg-black transition-colors"
                        >
                            <FiRefreshCw /> রিসেট করুন
                        </button>
                    </div>
                ) : (
                    <div className={
                        viewMode === 'grid' 
                            ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" 
                            : "space-y-4"
                    }>
                        {filteredServices.map(item => (
                            <FireServiceCard 
                                key={item._id || item.id} 
                                item={item}
                                onView={handleOpenDetail}
                                onEdit={handleOpenEdit}
                                onDelete={handleDelete}
                            />
                        ))}
                    </div>
                )}
            </div>

            {/* Form Modal */}
            <FireServiceFormModal 
                isOpen={isFormModalOpen}
                onClose={() => {
                    setIsFormModalOpen(false);
                    setEditingService(null);
                }}
                onSubmit={handleCreateOrUpdate}
                initialData={editingService}
                isSubmitting={isSubmitting}
            />

            {/* Detail View Modal */}
            <FireServiceDetailModal 
                isOpen={isDetailModalOpen}
                onClose={() => {
                    setIsDetailModalOpen(false);
                    setSelectedServiceDetail(null);
                }}
                item={selectedServiceDetail}
            />
        </div>
    );
}
