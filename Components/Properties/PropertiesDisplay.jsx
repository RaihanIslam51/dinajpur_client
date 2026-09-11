'use client';

import React, { useState, useEffect } from 'react';
import { apiCall } from '../../lib/api';
import { FiSearch, FiPlus, FiRefreshCw, FiHome } from 'react-icons/fi';
import Swal from 'sweetalert2';
import PropertyCard from '../../src/features/property/components/PropertyCard';
import PropertyFormModal from '../../src/features/property/components/PropertyFormModal';
import PropertyDetailModal from '../../src/features/property/components/PropertyDetailModal';

export default function PropertiesDisplay() {
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [typeFilter, setTypeFilter] = useState('all');

    // Modals
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [selectedProperty, setSelectedProperty] = useState(null);
    const [editingProperty, setEditingProperty] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        fetchProperties();
    }, []);

    const fetchProperties = async () => {
        setLoading(true);
        try {
            const response = await apiCall('/api/properties');
            const data = await response.json();
            if (data.success && Array.isArray(data.data)) {
                setProperties(data.data);
            } else {
                setProperties([]);
            }
        } catch (error) {
            console.error('Error fetching properties:', error);
            Swal.fire({
                icon: 'error',
                title: 'ত্রুটি!',
                text: 'প্রপার্টি তথ্য লোড করতে ব্যর্থ হয়েছে।'
            });
        } finally {
            setLoading(false);
        }
    };

    const handleCreateNew = () => {
        setEditingProperty(null);
        setIsFormOpen(true);
    };

    const handleEdit = (property) => {
        setEditingProperty(property);
        setIsFormOpen(true);
    };

    const handleViewDetail = (property) => {
        setSelectedProperty(property);
        setIsDetailOpen(true);
    };

    const handleDelete = async (id) => {
        const result = await Swal.fire({
            title: 'আপনি কি নিশ্চিত?',
            text: 'এই প্রপার্টি বিজ্ঞাপনটি মুছে ফেলা হবে!',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'হ্যাঁ, মুছুন!',
            cancelButtonText: 'বাতিল'
        });

        if (result.isConfirmed) {
            try {
                const response = await apiCall(`/api/properties/${id}`, {
                    method: 'DELETE'
                });
                const data = await response.json();
                if (data.success) {
                    Swal.fire('সফল!', 'প্রপার্টি বিজ্ঞাপন মুছে ফেলা হয়েছে।', 'success');
                    fetchProperties();
                } else {
                    Swal.fire('ত্রুটি!', data.message || 'মুছতে ব্যর্থ হয়েছে।', 'error');
                }
            } catch (error) {
                console.error('Error deleting property:', error);
                Swal.fire('ত্রুটি!', 'সার্ভার সমস্যা হয়েছে।', 'error');
            }
        }
    };

    const handleFormSubmit = async (formData) => {
        setIsSubmitting(true);
        try {
            const endpoint = editingProperty
                ? `/api/properties/${editingProperty._id || editingProperty.id}`
                : '/api/properties';
            
            const method = editingProperty ? 'PUT' : 'POST';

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
                    text: editingProperty ? 'প্রপার্টি তথ্য আপডেট হয়েছে!' : 'নতুন প্রপার্টি যুক্ত হয়েছে!'
                });
                setIsFormOpen(false);
                setEditingProperty(null);
                fetchProperties();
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

    // Filtered properties
    const filteredProperties = properties.filter(property => {
        const title = property.title || property.name || '';
        const address = property.address || '';
        const area = property.area || '';
        const matchesSearch = searchQuery === '' || 
            title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            address.toLowerCase().includes(searchQuery.toLowerCase()) ||
            area.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesType = typeFilter === 'all' || 
            (property.propertyType && property.propertyType.includes(typeFilter));

        return matchesSearch && matchesType;
    });

    return (
        <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto space-y-6">
                {/* Header Banner */}
                <div className="bg-[#0E7C7B] text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                        <div className="p-4 bg-white/10 backdrop-blur-md rounded-2xl">
                            <FiHome className="text-3xl sm:text-4xl text-white" />
                        </div>
                        <div>
                            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">ফ্ল্যাট ও জমি (Properties for Sale & Rent)</h1>
                            <p className="text-emerald-100 text-sm mt-1">দিনাজপুর শহরের ফ্ল্যাট, বসতবাড়ির জমি, প্লট ও বাণিজ্যিক প্রপার্টির ক্যাটালগ</p>
                        </div>
                    </div>

                    <button
                        onClick={handleCreateNew}
                        className="bg-white text-[#0E7C7B] hover:bg-emerald-50 px-6 py-3 rounded-2xl font-bold text-sm shadow-lg transition-all duration-200 flex items-center gap-2 flex-shrink-0"
                    >
                        <FiPlus className="text-lg" /> নতুন প্রপার্টি পোস্ট করুন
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
                            placeholder="শিরোনাম, এলাকা বা ঠিকানা দিয়ে সার্চ করুন..."
                            className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-[#0E7C7B] outline-none transition-all"
                        />
                    </div>

                    <div className="flex flex-wrap gap-3 w-full md:w-auto">
                        <select
                            value={typeFilter}
                            onChange={(e) => setTypeFilter(e.target.value)}
                            className="px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 outline-none focus:ring-2 focus:ring-[#0E7C7B]"
                        >
                            <option value="all">সকল প্রপার্টি টাইপ</option>
                            <option value="ফ্ল্যাট">ফ্ল্যাট / অপার্টমেন্ট</option>
                            <option value="জমি">আবাসিক জমি</option>
                            <option value="প্লট">প্লট</option>
                            <option value="বাণিজ্যিক">বাণিজ্যিক জমি / স্পেস</option>
                        </select>

                        <button
                            onClick={fetchProperties}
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
                        <p className="text-slate-500 font-semibold text-sm">প্রপার্টি ক্যাটালগ লোড হচ্ছে...</p>
                    </div>
                ) : filteredProperties.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredProperties.map((property) => (
                            <PropertyCard
                                key={property._id || property.id}
                                item={property}
                                onView={handleViewDetail}
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center space-y-3">
                        <FiHome className="text-5xl text-slate-300 mx-auto" />
                        <h3 className="text-lg font-bold text-slate-700">কোন প্রপার্টি বিজ্ঞাপন পাওয়া যায়নি</h3>
                        <p className="text-slate-500 text-sm">অনুসন্ধানের ফিল্টার পরিবর্তন করে আবার চেষ্টা করুন।</p>
                    </div>
                )}
            </div>

            {/* Modals */}
            <PropertyFormModal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleFormSubmit}
                initialData={editingProperty}
                isSubmitting={isSubmitting}
            />

            <PropertyDetailModal
                isOpen={isDetailOpen}
                onClose={() => setIsDetailOpen(false)}
                item={selectedProperty}
            />
        </div>
    );
}
