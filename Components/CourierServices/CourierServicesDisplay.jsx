'use client';

import React, { useState, useEffect } from 'react';
import { apiCall } from '../../lib/api';
import { FiTruck, FiSearch, FiPlus, FiFilter, FiCheckCircle, FiRefreshCw } from 'react-icons/fi';
import Swal from 'sweetalert2';
import CourierServiceCard from '../../src/features/courierService/components/CourierServiceCard';
import CourierServiceFormModal from '../../src/features/courierService/components/CourierServiceFormModal';
import CourierServiceDetailModal from '../../src/features/courierService/components/CourierServiceDetailModal';

export default function CourierServicesDisplay() {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [codFilter, setCodFilter] = useState('all'); // 'all', 'yes', 'no'
    const [trackingFilter, setTrackingFilter] = useState('all');

    // Modals
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [selectedService, setSelectedService] = useState(null);
    const [editingService, setEditingService] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        fetchCourierServices();
    }, []);

    const fetchCourierServices = async () => {
        setLoading(true);
        try {
            const response = await apiCall('/api/courier-services');
            const data = await response.json();
            if (data.success && Array.isArray(data.data)) {
                setServices(data.data);
            } else {
                setServices([]);
            }
        } catch (error) {
            console.error('Error fetching courier services:', error);
            Swal.fire({
                icon: 'error',
                title: 'ত্রুটি!',
                text: 'কুরিয়ার সেবা তথ্য লোড করতে ব্যর্থ হয়েছে।'
            });
        } finally {
            setLoading(false);
        }
    };

    const handleCreateNew = () => {
        setEditingService(null);
        setIsFormOpen(true);
    };

    const handleEdit = (service) => {
        setEditingService(service);
        setIsFormOpen(true);
    };

    const handleViewDetail = (service) => {
        setSelectedService(service);
        setIsDetailOpen(true);
    };

    const handleDelete = async (id) => {
        const result = await Swal.fire({
            title: 'আপনি কি নিশ্চিত?',
            text: 'এই কুরিয়ার সেবা তথ্য মুছে ফেলা হবে!',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'হ্যাঁ, মুছুন!',
            cancelButtonText: 'বাতিল'
        });

        if (result.isConfirmed) {
            try {
                const response = await apiCall(`/api/courier-services/${id}`, {
                    method: 'DELETE'
                });
                const data = await response.json();
                if (data.success) {
                    Swal.fire('সফল!', 'কুরিয়ার সেবা মুছে ফেলা হয়েছে।', 'success');
                    fetchCourierServices();
                } else {
                    Swal.fire('ত্রুটি!', data.message || 'মুছতে ব্যর্থ হয়েছে।', 'error');
                }
            } catch (error) {
                console.error('Error deleting courier service:', error);
                Swal.fire('ত্রুটি!', 'সার্ভার সমস্যা হয়েছে।', 'error');
            }
        }
    };

    const handleFormSubmit = async (formData) => {
        setIsSubmitting(true);
        try {
            const endpoint = editingService
                ? `/api/courier-services/${editingService._id || editingService.id}`
                : '/api/courier-services';
            
            const method = editingService ? 'PUT' : 'POST';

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
                    text: editingService ? 'কুরিয়ার সেবা আপডেট হয়েছে!' : 'নতুন কুরিয়ার সেবা যুক্ত হয়েছে!'
                });
                setIsFormOpen(false);
                setEditingService(null);
                fetchCourierServices();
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

    // Filtered services
    const filteredServices = services.filter(service => {
        const companyName = service.companyName || service.name || '';
        const address = service.address || '';
        const matchesSearch = searchQuery === '' || 
            companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            address.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesCod = codFilter === 'all' || 
            (codFilter === 'yes' && service.cashOnDelivery) ||
            (codFilter === 'no' && !service.cashOnDelivery);

        const matchesTracking = trackingFilter === 'all' || 
            (trackingFilter === 'yes' && service.trackingAvailable) ||
            (trackingFilter === 'no' && !service.trackingAvailable);

        return matchesSearch && matchesCod && matchesTracking;
    });

    return (
        <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto space-y-6">
                {/* Header Banner */}
                <div className="bg-[#0E7C7B] text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                        <div className="p-4 bg-white/10 backdrop-blur-md rounded-2xl">
                            <FiTruck className="text-3xl sm:text-4xl text-white" />
                        </div>
                        <div>
                            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">কুরিয়ার সেবা (Courier Services)</h1>
                            <p className="text-emerald-100 text-sm mt-1">দিনাজপুর শহরের সকল বিশ্বস্ত কুরিয়ার সেবা, ডেলিভারি চার্জ ও পার্সেল ট্র্যাকিং</p>
                        </div>
                    </div>

                    <button
                        onClick={handleCreateNew}
                        className="bg-white text-[#0E7C7B] hover:bg-emerald-50 px-6 py-3 rounded-2xl font-bold text-sm shadow-lg transition-all duration-200 flex items-center gap-2 flex-shrink-0"
                    >
                        <FiPlus className="text-lg" /> নতুন কুরিয়ার যোগ করুন
                    </button>
                </div>

                {/* Filter and Search Bar */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
                    <div className="relative w-full md:w-96">
                        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="কোম্পানির নাম বা ঠিকানা সার্চ করুন..."
                            className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-[#0E7C7B] outline-none transition-all"
                        />
                    </div>

                    <div className="flex flex-wrap gap-3 w-full md:w-auto">
                        <select
                            value={codFilter}
                            onChange={(e) => setCodFilter(e.target.value)}
                            className="px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 outline-none focus:ring-2 focus:ring-[#0E7C7B]"
                        >
                            <option value="all">সকল কুরিয়ার (COD)</option>
                            <option value="yes">ক্যাশ অন ডেলিভারি (COD)</option>
                            <option value="no">COD ছাড়া</option>
                        </select>

                        <select
                            value={trackingFilter}
                            onChange={(e) => setTrackingFilter(e.target.value)}
                            className="px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 outline-none focus:ring-2 focus:ring-[#0E7C7B]"
                        >
                            <option value="all">সকল ট্র্যাকিং সুবিধা</option>
                            <option value="yes">অনলাইন ট্র্যাকিং আছে</option>
                            <option value="no">ট্র্যাকিং নেই</option>
                        </select>

                        <button
                            onClick={fetchCourierServices}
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
                        <p className="text-slate-500 font-semibold text-sm">কুরিয়ার সেবা লোড হচ্ছে...</p>
                    </div>
                ) : filteredServices.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredServices.map((service) => (
                            <CourierServiceCard
                                key={service._id || service.id}
                                item={service}
                                onView={handleViewDetail}
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center space-y-3">
                        <FiTruck className="text-5xl text-slate-300 mx-auto" />
                        <h3 className="text-lg font-bold text-slate-700">কোন কুরিয়ার সেবা পাওয়া যায়নি</h3>
                        <p className="text-slate-500 text-sm">অনুসন্ধানের ফিল্টার পরিবর্তন করে আবার চেষ্টা করুন।</p>
                    </div>
                )}
            </div>

            {/* Modals */}
            <CourierServiceFormModal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleFormSubmit}
                initialData={editingService}
                isSubmitting={isSubmitting}
            />

            <CourierServiceDetailModal
                isOpen={isDetailOpen}
                onClose={() => setIsDetailOpen(false)}
                item={selectedService}
            />
        </div>
    );
}