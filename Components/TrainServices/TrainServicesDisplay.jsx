'use client';

import React, { useState, useEffect } from 'react';
import { apiCall } from '../../lib/api';
import { FiSearch, FiPlus, FiRefreshCw, FiExternalLink } from 'react-icons/fi';
import Swal from 'sweetalert2';
import TrainServiceCard from '../../src/features/trainService/components/TrainServiceCard';
import TrainServiceFormModal from '../../src/features/trainService/components/TrainServiceFormModal';
import TrainServiceDetailModal from '../../src/features/trainService/components/TrainServiceDetailModal';

export default function TrainServicesDisplay() {
    const [trains, setTrains] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [typeFilter, setTypeFilter] = useState('all');

    // Modals
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [selectedTrain, setSelectedTrain] = useState(null);
    const [editingTrain, setEditingTrain] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        fetchTrainServices();
    }, []);

    const fetchTrainServices = async () => {
        setLoading(true);
        try {
            const response = await apiCall('/api/train-services');
            const data = await response.json();
            if (data.success && Array.isArray(data.data)) {
                setTrains(data.data);
            } else {
                setTrains([]);
            }
        } catch (error) {
            console.error('Error fetching train services:', error);
            Swal.fire({
                icon: 'error',
                title: 'ত্রুটি!',
                text: 'ট্রেন সেবা তথ্য লোড করতে ব্যর্থ হয়েছে।'
            });
        } finally {
            setLoading(false);
        }
    };

    const handleCreateNew = () => {
        setEditingTrain(null);
        setIsFormOpen(true);
    };

    const handleEdit = (train) => {
        setEditingTrain(train);
        setIsFormOpen(true);
    };

    const handleViewDetail = (train) => {
        setSelectedTrain(train);
        setIsDetailOpen(true);
    };

    const handleDelete = async (id) => {
        const result = await Swal.fire({
            title: 'আপনি কি নিশ্চিত?',
            text: 'এই ট্রেন সেবা তথ্য মুছে ফেলা হবে!',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'হ্যাঁ, মুছুন!',
            cancelButtonText: 'বাতিল'
        });

        if (result.isConfirmed) {
            try {
                const response = await apiCall(`/api/train-services/${id}`, {
                    method: 'DELETE'
                });
                const data = await response.json();
                if (data.success) {
                    Swal.fire('সফল!', 'ট্রেন সেবা মুছে ফেলা হয়েছে।', 'success');
                    fetchTrainServices();
                } else {
                    Swal.fire('ত্রুটি!', data.message || 'মুছতে ব্যর্থ হয়েছে।', 'error');
                }
            } catch (error) {
                console.error('Error deleting train service:', error);
                Swal.fire('ত্রুটি!', 'সার্ভার সমস্যা হয়েছে।', 'error');
            }
        }
    };

    const handleFormSubmit = async (formData) => {
        setIsSubmitting(true);
        try {
            const endpoint = editingTrain
                ? `/api/train-services/${editingTrain._id || editingTrain.id}`
                : '/api/train-services';
            
            const method = editingTrain ? 'PUT' : 'POST';

            const response = await apiCall(endpoint, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            const data = await response.json();
            if (data.success) {
                Swal.fire({
                    icon: 'success',
                    title: 'সফল!',
                    text: editingTrain ? 'ট্রেন সেবা আপডেট হয়েছে!' : 'নতুন ট্রেন সেবা যুক্ত হয়েছে!'
                });
                setIsFormOpen(false);
                setEditingTrain(null);
                fetchTrainServices();
            } else {
                Swal.fire('ত্রুটি!', data.message || 'সংরক্ষণ ব্যর্থ হয়েছে।', 'error');
            }
        } catch (error) {
            console.error('Error submitting form:', error);
            Swal.fire('ত্রুটি!', 'সার্ভার সংযোগ সমস্যা।', 'error');
        } finally {
            setIsSubmitting(false);
        }
    };

    // Filtered train services
    const filteredTrains = trains.filter(train => {
        const trainName = train.trainName || train.name || '';
        const trainNumber = train.trainNumber || '';
        const route = train.route || '';
        const matchesSearch = searchQuery === '' || 
            trainName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            trainNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
            route.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesType = typeFilter === 'all' || 
            (train.trainType && train.trainType.includes(typeFilter));

        return matchesSearch && matchesType;
    });

    return (
        <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto space-y-6">
                {/* Header Banner */}
                <div className="bg-[#0E7C7B] text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                        <div className="p-4 bg-white/10 backdrop-blur-md rounded-2xl text-4xl">
                            🚆
                        </div>
                        <div>
                            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">ট্রেন সেবা (Train Services)</h1>
                            <p className="text-emerald-100 text-sm mt-1">দিনাজপুর রেলওয়ে স্টেশন থেকে সকল আন্তঃনগর ও মেল ট্রেন সময়সূচি ও ভাড়া</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 flex-wrap sm:flex-nowrap w-full sm:w-auto">
                        <a
                            href="https://eticket.railway.gov.bd"
                            target="_blank"
                            rel="noreferrer"
                            className="bg-white/20 hover:bg-white/30 text-white border border-white/40 px-5 py-3 rounded-2xl font-bold text-sm shadow-md transition-all duration-200 flex items-center gap-2"
                        >
                            <FiExternalLink /> ই-টিকিট পোর্টাল
                        </a>

                        <button
                            onClick={handleCreateNew}
                            className="bg-white text-[#0E7C7B] hover:bg-emerald-50 px-6 py-3 rounded-2xl font-bold text-sm shadow-lg transition-all duration-200 flex items-center gap-2 flex-shrink-0"
                        >
                            <FiPlus className="text-lg" /> নতুন ট্রেন যোগ করুন
                        </button>
                    </div>
                </div>

                {/* Filter and Search Bar */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
                    <div className="relative w-full md:w-96">
                        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="ট্রেনের নাম, নম্বর বা রুট সার্চ করুন..."
                            className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-[#0E7C7B] outline-none transition-all"
                        />
                    </div>

                    <div className="flex flex-wrap gap-3 w-full md:w-auto">
                        <select
                            value={typeFilter}
                            onChange={(e) => setTypeFilter(e.target.value)}
                            className="px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 outline-none focus:ring-2 focus:ring-[#0E7C7B]"
                        >
                            <option value="all">সকল ট্রেন (All Trains)</option>
                            <option value="আন্তঃনগর">আন্তঃনগর (Intercity)</option>
                            <option value="কম্যুটার">কম্যুটার (Commuter)</option>
                            <option value="মেইল">মেইল / লোকাল (Mail/Local)</option>
                        </select>

                        <button
                            onClick={fetchTrainServices}
                            className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-semibold transition-colors flex items-center gap-1"
                            title="রিফ্রেশ করুন"
                        >
                            <FiRefreshCw />
                        </button>
                    </div>
                </div>

                {/* Content Grid */}
                {loading ? (
                    <div className="py-20 text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0E7C7B] mx-auto mb-3"></div>
                        <p className="text-slate-500 font-semibold text-sm">ট্রেন সেবা লোড হচ্ছে...</p>
                    </div>
                ) : filteredTrains.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredTrains.map((train) => (
                            <TrainServiceCard
                                key={train._id || train.id}
                                item={train}
                                onView={handleViewDetail}
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center space-y-3">
                        <span className="text-5xl mx-auto block">🚆</span>
                        <h3 className="text-lg font-bold text-slate-700">কোন ট্রেন সেবা পাওয়া যায়নি</h3>
                        <p className="text-slate-500 text-sm">অনুসন্ধানের ফিল্টার পরিবর্তন করে আবার চেষ্টা করুন।</p>
                    </div>
                )}
            </div>

            {/* Modals */}
            <TrainServiceFormModal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleFormSubmit}
                initialData={editingTrain}
                isSubmitting={isSubmitting}
            />

            <TrainServiceDetailModal
                isOpen={isDetailOpen}
                onClose={() => setIsDetailOpen(false)}
                item={selectedTrain}
            />
        </div>
    );
}