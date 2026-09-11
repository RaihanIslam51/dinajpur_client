'use client';

import React, { useState, useEffect } from 'react';
import { apiCall } from '../../lib/api';
import { FiSearch, FiPlus, FiRefreshCw, FiZap } from 'react-icons/fi';
import Swal from 'sweetalert2';
import ElectricityOfficeCard from '../../src/features/electricityOffice/components/ElectricityOfficeCard';
import ElectricityOfficeFormModal from '../../src/features/electricityOffice/components/ElectricityOfficeFormModal';
import ElectricityOfficeDetailModal from '../../src/features/electricityOffice/components/ElectricityOfficeDetailModal';

export default function ElectricityOfficeDisplay() {
    const [offices, setOffices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [typeFilter, setTypeFilter] = useState('all');

    // Modals
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [selectedOffice, setSelectedOffice] = useState(null);
    const [editingOffice, setEditingOffice] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        fetchElectricityOffices();
    }, []);

    const fetchElectricityOffices = async () => {
        setLoading(true);
        try {
            const response = await apiCall('/api/electricity-offices');
            const data = await response.json();
            if (data.success && Array.isArray(data.data)) {
                setOffices(data.data);
            } else {
                setOffices([]);
            }
        } catch (error) {
            console.error('Error fetching electricity offices:', error);
            Swal.fire({
                icon: 'error',
                title: 'ত্রুটি!',
                text: 'বিদ্যুৎ অফিস তথ্য লোড করতে ব্যর্থ হয়েছে।'
            });
        } finally {
            setLoading(false);
        }
    };

    const handleCreateNew = () => {
        setEditingOffice(null);
        setIsFormOpen(true);
    };

    const handleEdit = (office) => {
        setEditingOffice(office);
        setIsFormOpen(true);
    };

    const handleViewDetail = (office) => {
        setSelectedOffice(office);
        setIsDetailOpen(true);
    };

    const handleDelete = async (id) => {
        const result = await Swal.fire({
            title: 'আপনি কি নিশ্চিত?',
            text: 'এই বিদ্যুৎ অফিস তথ্য মুছে ফেলা হবে!',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'হ্যাঁ, মুছুন!',
            cancelButtonText: 'বাতিল'
        });

        if (result.isConfirmed) {
            try {
                const response = await apiCall(`/api/electricity-offices/${id}`, {
                    method: 'DELETE'
                });
                const data = await response.json();
                if (data.success) {
                    Swal.fire('সফল!', 'বিদ্যুৎ অফিস মুছে ফেলা হয়েছে।', 'success');
                    fetchElectricityOffices();
                } else {
                    Swal.fire('ত্রুটি!', data.message || 'মুছতে ব্যর্থ হয়েছে।', 'error');
                }
            } catch (error) {
                console.error('Error deleting electricity office:', error);
                Swal.fire('ত্রুটি!', 'সার্ভার সমস্যা হয়েছে।', 'error');
            }
        }
    };

    const handleFormSubmit = async (formData) => {
        setIsSubmitting(true);
        try {
            const endpoint = editingOffice
                ? `/api/electricity-offices/${editingOffice._id || editingOffice.id}`
                : '/api/electricity-offices';
            
            const method = editingOffice ? 'PUT' : 'POST';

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
                    text: editingOffice ? 'বিদ্যুৎ অফিস আপডেট হয়েছে!' : 'নতুন বিদ্যুৎ অফিস যুক্ত হয়েছে!'
                });
                setIsFormOpen(false);
                setEditingOffice(null);
                fetchElectricityOffices();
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

    // Filtered electricity offices
    const filteredOffices = offices.filter(office => {
        const name = office.name || office.title || '';
        const address = office.address || '';
        const area = office.area || '';
        const matchesSearch = searchQuery === '' || 
            name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            address.toLowerCase().includes(searchQuery.toLowerCase()) ||
            area.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesType = typeFilter === 'all' || 
            (office.officeType && office.officeType.includes(typeFilter));

        return matchesSearch && matchesType;
    });

    return (
        <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto space-y-6">
                {/* Header Banner */}
                <div className="bg-[#0E7C7B] text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                        <div className="p-4 bg-amber-400/20 backdrop-blur-md rounded-2xl">
                            <FiZap className="text-3xl sm:text-4xl text-amber-300" />
                        </div>
                        <div>
                            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">বিদ্যুৎ অফিস (Electricity Offices)</h1>
                            <p className="text-emerald-100 text-sm mt-1">দিনাজপুরের নেসকো, পল্লি বিদ্যুৎ সমিতি ও গ্রিড অফিসের জরুরি নম্বর ও সেবা</p>
                        </div>
                    </div>

                    <button
                        onClick={handleCreateNew}
                        className="bg-white text-[#0E7C7B] hover:bg-emerald-50 px-6 py-3 rounded-2xl font-bold text-sm shadow-lg transition-all duration-200 flex items-center gap-2 flex-shrink-0"
                    >
                        <FiPlus className="text-lg" /> নতুন অফিস যোগ করুন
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
                            placeholder="অফিসের নাম, এলাকা বা ঠিকানা সার্চ করুন..."
                            className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-[#0E7C7B] outline-none transition-all"
                        />
                    </div>

                    <div className="flex flex-wrap gap-3 w-full md:w-auto">
                        <select
                            value={typeFilter}
                            onChange={(e) => setTypeFilter(e.target.value)}
                            className="px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 outline-none focus:ring-2 focus:ring-[#0E7C7B]"
                        >
                            <option value="all">সকল বিদ্যুৎ অফিস</option>
                            <option value="নেসকো">নেসকো (NESCO)</option>
                            <option value="পল্লি বিদ্যুৎ">পল্লি বিদ্যুৎ (Palli Bidyut)</option>
                            <option value="গ্রিড">পাওয়ার গ্রিড (PGCB)</option>
                        </select>

                        <button
                            onClick={fetchElectricityOffices}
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
                        <p className="text-slate-500 font-semibold text-sm">বিদ্যুৎ অফিস তথ্য লোড হচ্ছে...</p>
                    </div>
                ) : filteredOffices.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredOffices.map((office) => (
                            <ElectricityOfficeCard
                                key={office._id || office.id}
                                item={office}
                                onView={handleViewDetail}
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center space-y-3">
                        <FiZap className="text-5xl text-slate-300 mx-auto" />
                        <h3 className="text-lg font-bold text-slate-700">কোন বিদ্যুৎ অফিস পাওয়া যায়নি</h3>
                        <p className="text-slate-500 text-sm">অনুসন্ধানের ফিল্টার পরিবর্তন করে আবার চেষ্টা করুন।</p>
                    </div>
                )}
            </div>

            {/* Modals */}
            <ElectricityOfficeFormModal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleFormSubmit}
                initialData={editingOffice}
                isSubmitting={isSubmitting}
            />

            <ElectricityOfficeDetailModal
                isOpen={isDetailOpen}
                onClose={() => setIsDetailOpen(false)}
                item={selectedOffice}
            />
        </div>
    );
}