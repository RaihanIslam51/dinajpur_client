'use client';

import React, { useState, useEffect } from 'react';
import { apiCall } from '../../lib/api';
import { FiSearch, FiPlus, FiRefreshCw, FiBriefcase } from 'react-icons/fi';
import Swal from 'sweetalert2';
import EntrepreneurCard from '../../src/features/entrepreneur/components/EntrepreneurCard';
import EntrepreneurFormModal from '../../src/features/entrepreneur/components/EntrepreneurFormModal';
import EntrepreneurDetailModal from '../../src/features/entrepreneur/components/EntrepreneurDetailModal';

export default function EntrepreneursDisplay() {
    const [entrepreneurs, setEntrepreneurs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('all');

    // Modals
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [selectedEntrepreneur, setSelectedEntrepreneur] = useState(null);
    const [editingEntrepreneur, setEditingEntrepreneur] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        fetchEntrepreneurs();
    }, []);

    const fetchEntrepreneurs = async () => {
        setLoading(true);
        try {
            const response = await apiCall('/api/entrepreneurs');
            const data = await response.json();
            if (data.success && Array.isArray(data.data)) {
                setEntrepreneurs(data.data);
            } else {
                setEntrepreneurs([]);
            }
        } catch (error) {
            console.error('Error fetching entrepreneurs:', error);
            Swal.fire({
                icon: 'error',
                title: 'ত্রুটি!',
                text: 'উদ্যোক্তা কর্নার তথ্য লোড করতে ব্যর্থ হয়েছে।'
            });
        } finally {
            setLoading(false);
        }
    };

    const handleCreateNew = () => {
        setEditingEntrepreneur(null);
        setIsFormOpen(true);
    };

    const handleEdit = (item) => {
        setEditingEntrepreneur(item);
        setIsFormOpen(true);
    };

    const handleViewDetail = (item) => {
        setSelectedEntrepreneur(item);
        setIsDetailOpen(true);
    };

    const handleDelete = async (id) => {
        const result = await Swal.fire({
            title: 'আপনি কি নিশ্চিত?',
            text: 'এই উদ্যোক্তা প্রোফাইল মুছে ফেলা হবে!',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'হ্যাঁ, মুছুন!',
            cancelButtonText: 'বাতিল'
        });

        if (result.isConfirmed) {
            try {
                const response = await apiCall(`/api/entrepreneurs/${id}`, {
                    method: 'DELETE'
                });
                const data = await response.json();
                if (data.success) {
                    Swal.fire('সফল!', 'উদ্যোক্তা প্রোফাইল মুছে ফেলা হয়েছে।', 'success');
                    fetchEntrepreneurs();
                } else {
                    Swal.fire('ত্রুটি!', data.message || 'মুছতে ব্যর্থ হয়েছে।', 'error');
                }
            } catch (error) {
                console.error('Error deleting entrepreneur:', error);
                Swal.fire('ত্রুটি!', 'সার্ভার সমস্যা হয়েছে।', 'error');
            }
        }
    };

    const handleFormSubmit = async (formData) => {
        setIsSubmitting(true);
        try {
            const endpoint = editingEntrepreneur
                ? `/api/entrepreneurs/${editingEntrepreneur._id || editingEntrepreneur.id}`
                : '/api/entrepreneurs';
            
            const method = editingEntrepreneur ? 'PUT' : 'POST';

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
                    text: editingEntrepreneur ? 'উদ্যোক্তা তথ্য আপডেট হয়েছে!' : 'নতুন উদ্যোক্তা যুক্ত হয়েছে!'
                });
                setIsFormOpen(false);
                setEditingEntrepreneur(null);
                fetchEntrepreneurs();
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

    // Filtered entrepreneurs
    const filteredEntrepreneurs = entrepreneurs.filter(item => {
        const name = item.name || '';
        const businessName = item.businessName || '';
        const address = item.address || '';
        const matchesSearch = searchQuery === '' || 
            name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            businessName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            address.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesCat = categoryFilter === 'all' || 
            (item.businessCategory && item.businessCategory.includes(categoryFilter));

        return matchesSearch && matchesCat;
    });

    return (
        <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto space-y-6">
                {/* Header Banner */}
                <div className="bg-[#0E7C7B] text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                        <div className="p-4 bg-white/10 backdrop-blur-md rounded-2xl">
                            <FiBriefcase className="text-3xl sm:text-4xl text-white" />
                        </div>
                        <div>
                            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">উদ্যোক্তা কর্নার (Entrepreneur Corner)</h1>
                            <p className="text-emerald-100 text-sm mt-1">দিনাজপুরের স্থানীয় সফল ও উদীয়মান উদ্যোক্তাদের ডিরেক্টরি, পণ্য ও সফলতার গল্প</p>
                        </div>
                    </div>

                    <button
                        onClick={handleCreateNew}
                        className="bg-white text-[#0E7C7B] hover:bg-emerald-50 px-6 py-3 rounded-2xl font-bold text-sm shadow-lg transition-all duration-200 flex items-center gap-2 flex-shrink-0"
                    >
                        <FiPlus className="text-lg" /> নতুন উদ্যোক্তা যোগ করুন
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
                            placeholder="উদ্যোক্তা বা ব্যবসার নাম সার্চ করুন..."
                            className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-[#0E7C7B] outline-none transition-all"
                        />
                    </div>

                    <div className="flex flex-wrap gap-3 w-full md:w-auto">
                        <select
                            value={categoryFilter}
                            onChange={(e) => setCategoryFilter(e.target.value)}
                            className="px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 outline-none focus:ring-2 focus:ring-[#0E7C7B]"
                        >
                            <option value="all">সকল ক্যাটাগরি</option>
                            <option value="হস্তশিল্প">হস্তশিল্প ও কুটির শিল্প</option>
                            <option value="কৃষি">কৃষি প্রক্রিয়াজাতকরণ</option>
                            <option value="খাদ্য">খাদ্য ও পানীয়</option>
                            <option value="আইটি">আইটি ও ফ্রিল্যান্সিং</option>
                        </select>

                        <button
                            onClick={fetchEntrepreneurs}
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
                        <p className="text-slate-500 font-semibold text-sm">উদ্যোক্তা কর্নার লোড হচ্ছে...</p>
                    </div>
                ) : filteredEntrepreneurs.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredEntrepreneurs.map((item) => (
                            <EntrepreneurCard
                                key={item._id || item.id}
                                item={item}
                                onView={handleViewDetail}
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center space-y-3">
                        <FiBriefcase className="text-5xl text-slate-300 mx-auto" />
                        <h3 className="text-lg font-bold text-slate-700">কোন উদ্যোক্তা পাওয়া যায়নি</h3>
                        <p className="text-slate-500 text-sm">অনুসন্ধানের ফিল্টার পরিবর্তন করে আবার চেষ্টা করুন।</p>
                    </div>
                )}
            </div>

            {/* Modals */}
            <EntrepreneurFormModal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleFormSubmit}
                initialData={editingEntrepreneur}
                isSubmitting={isSubmitting}
            />

            <EntrepreneurDetailModal
                isOpen={isDetailOpen}
                onClose={() => setIsDetailOpen(false)}
                item={selectedEntrepreneur}
            />
        </div>
    );
}
