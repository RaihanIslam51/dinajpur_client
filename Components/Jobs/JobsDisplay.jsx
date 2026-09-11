'use client';

import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import { 
    FiBriefcase, FiSearch, FiPlus, FiGrid, FiList, 
    FiFilter, FiCheckCircle, FiStar, FiRefreshCw 
} from 'react-icons/fi';
import { apiCall } from '../../lib/api';
import JobCard from '../../src/features/job/components/JobCard';
import JobFormModal from '../../src/features/job/components/JobFormModal';
import JobDetailModal from '../../src/features/job/components/JobDetailModal';
import { getJobs, createJob, updateJob, deleteJob } from '../../src/features/job/services/jobService';

const CATEGORIES = [
    'সকল ক্যাটাগরি',
    'আইটি ও সফটওয়্যার',
    'ব্যাংক ও ফাইন্যান্স',
    'শিক্ষকতা',
    'এনজিও / উন্নয়ন সংস্থা',
    'মার্কেটিং ও সেলস',
    'অ্যাকাউন্টিং ও ফাইন্যান্স',
    'মেডিকেল ও হেলথকেয়ার',
    'প্রকৌশল ও আর্কিটেকচার'
];

export default function JobsDisplay() {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [viewMode, setViewMode] = useState('grid');
    const [selectedCategory, setSelectedCategory] = useState('সকল ক্যাটাগরি');
    const [selectedJobType, setSelectedJobType] = useState('সকল ধরন');
    const [searchQuery, setSearchQuery] = useState('');
    
    // Modal states
    const [isFormModalOpen, setIsFormModalOpen] = useState(false);
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
    const [editingJob, setEditingJob] = useState(null);
    const [selectedJobDetail, setSelectedJobDetail] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {
        setLoading(true);
        try {
            const res = await getJobs();
            let items = [];
            if (Array.isArray(res)) {
                items = res;
            } else if (res && Array.isArray(res.data)) {
                items = res.data;
            } else if (res && res.success && Array.isArray(res.data)) {
                items = res.data;
            }

            if (items.length > 0) {
                setJobs(items);
            } else {
                const rawRes = await fetch('http://localhost:5000/api/jobs');
                const rawJson = await rawRes.json();
                if (rawJson && Array.isArray(rawJson.data)) {
                    setJobs(rawJson.data);
                } else if (Array.isArray(rawJson)) {
                    setJobs(rawJson);
                }
            }
        } catch (error) {
            console.error('Error fetching jobs:', error);
            try {
                const rawRes = await fetch('http://localhost:5000/api/jobs');
                const rawJson = await rawRes.json();
                if (rawJson && Array.isArray(rawJson.data)) {
                    setJobs(rawJson.data);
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
            if (editingJob) {
                const res = await updateJob(editingJob._id || editingJob.id, formData);
                if (res) {
                    Swal.fire('সফল!', 'চাকরির তথ্য সফলভাবে হালনাগাদ করা হয়েছে।', 'success');
                    fetchJobs();
                    setIsFormModalOpen(false);
                    setEditingJob(null);
                }
            } else {
                const res = await createJob(formData);
                if (res) {
                    Swal.fire('সফল!', 'নতুন চাকরির বিজ্ঞপ্তি ডাটাবেসে যুক্ত করা হয়েছে।', 'success');
                    fetchJobs();
                    setIsFormModalOpen(false);
                }
            }
        } catch (err) {
            console.error('Error saving job:', err);
            Swal.fire('ত্রুটি!', 'চাকরির বিজ্ঞপ্তি সংরক্ষণে ব্যর্থ হয়েছে।', 'error');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDelete = async (id) => {
        const result = await Swal.fire({
            title: 'আপনি কি নিশ্চিত?',
            text: "এই চাকরির বিজ্ঞপ্তিটি ডিলিট করতে চান?",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'হ্যাঁ, ডিলিট করুন!',
            cancelButtonText: 'বাতিল'
        });

        if (result.isConfirmed) {
            try {
                await deleteJob(id);
                Swal.fire('ডিলিট হয়েছে!', 'বিজ্ঞপ্তিটি মুছে ফেলা হয়েছে।', 'success');
                fetchJobs();
            } catch (err) {
                console.error('Delete error:', err);
                Swal.fire('ত্রুটি!', 'মুছে ফেলতে ব্যর্থ হয়েছে।', 'error');
            }
        }
    };

    const handleOpenEdit = (item) => {
        setEditingJob(item);
        setIsFormModalOpen(true);
    };

    const handleOpenDetail = (item) => {
        setSelectedJobDetail(item);
        setIsDetailModalOpen(true);
    };

    // Filtering logic
    const filteredJobs = jobs.filter(item => {
        const matchesCategory = selectedCategory === 'সকল ক্যাটাগরি' || item.category === selectedCategory;
        const matchesJobType = selectedJobType === 'সকল ধরন' || item.jobType === selectedJobType;
        const title = item.title || item.jobTitle || '';
        const company = item.companyName || item.company || '';
        const loc = item.location || item.address || '';
        
        const matchesSearch = searchQuery === '' || 
            title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            company.toLowerCase().includes(searchQuery.toLowerCase()) ||
            loc.toLowerCase().includes(searchQuery.toLowerCase());

        return matchesCategory && matchesJobType && matchesSearch;
    });

    return (
        <div className="min-h-screen bg-white py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto space-y-6">
                
                {/* Header Banner */}
                <div className="bg-[#0E7C7B] rounded-3xl p-6 sm:p-8 text-white shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div className="space-y-2">
                        <div className="inline-flex items-center gap-2 bg-white/15 px-3 py-1 rounded-full text-xs text-white backdrop-blur-sm font-semibold">
                            <FiBriefcase className="text-white text-sm" /> দিনাজপুরের বিশ্বস্ত জব পোর্টাল
                        </div>
                        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">চাকরি তথ্য (Job Circulars)</h1>
                        <p className="text-teal-100 text-sm max-w-xl">
                            দিনাজপুর জেলা ও আশেপাশের সরকারি, বেসরকারি, ব্যাংক, আইটি ও এনজিও খাতের সকল চাকরির বিজ্ঞপ্তি ও আবেদন পদ্ধতি
                        </p>
                    </div>

                    <button
                        onClick={() => {
                            setEditingJob(null);
                            setIsFormModalOpen(true);
                        }}
                        className="bg-white hover:bg-gray-100 text-[#0E7C7B] font-bold px-6 py-3.5 rounded-xl shadow-sm transition-all duration-300 flex items-center gap-2 shrink-0 border border-white"
                    >
                        <FiPlus className="text-xl" /> নতুন চাকরি পোস্ট করুন
                    </button>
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
                                placeholder="পদবী, প্রতিষ্ঠান বা লোকেশন খুঁজুন..."
                                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#0E7C7B] focus:bg-white transition-all"
                            />
                        </div>

                        {/* View Mode & Count */}
                        <div className="flex items-center justify-between w-full md:w-auto gap-4">
                            <span className="text-xs font-semibold text-gray-500 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-200">
                                মোট বিজ্ঞপ্তি: <strong className="text-[#0E7C7B]">{filteredJobs.length}</strong> টি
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

                    {/* Category Filter Pills */}
                    <div className="pt-2 border-t border-gray-200 flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                        <span className="text-xs font-bold text-gray-500 shrink-0 flex items-center gap-1">
                            <FiFilter /> ক্যাটাগরি:
                        </span>
                        <div className="flex gap-2 overflow-x-auto pb-1 w-full scrollbar-none">
                            {CATEGORIES.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setSelectedCategory(cat)}
                                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                                        selectedCategory === cat 
                                            ? 'bg-[#0E7C7B] text-white shadow-sm' 
                                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                    }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Job Listings Grid / List */}
                {loading ? (
                    <div className="py-20 text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0E7C7B] mx-auto mb-4"></div>
                        <p className="text-gray-600 text-sm font-medium">চাকরির বিজ্ঞপ্তি লোড হচ্ছে...</p>
                    </div>
                ) : filteredJobs.length === 0 ? (
                    <div className="bg-white rounded-2xl p-12 text-center border border-gray-200 space-y-4">
                        <div className="w-16 h-16 bg-[#0E7C7B]/10 text-[#0E7C7B] rounded-full flex items-center justify-center mx-auto text-2xl">
                            <FiBriefcase />
                        </div>
                        <h3 className="text-xl font-bold text-[#111111]">কোনো চাকরির বিজ্ঞপ্তি পাওয়া যায়নি</h3>
                        <p className="text-gray-500 text-sm max-w-md mx-auto">
                            আপনার অনুসন্ধানের সাথে মিলে এমন কোনো চাকরি তালিকায় নেই। অন্য সার্চ কিওয়ার্ড দিয়ে চেষ্টা করুন।
                        </p>
                        <button
                            onClick={() => {
                                setSelectedCategory('সকল ক্যাটাগরি');
                                setSelectedJobType('সকল ধরন');
                                setSearchQuery('');
                            }}
                            className="inline-flex items-center gap-2 bg-[#111111] text-white font-medium text-xs px-4 py-2 rounded-xl hover:bg-black transition-colors"
                        >
                            <FiRefreshCw /> ফিল্টার রিসেট করুন
                        </button>
                    </div>
                ) : (
                    <div className={
                        viewMode === 'grid' 
                            ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" 
                            : "space-y-4"
                    }>
                        {filteredJobs.map(job => (
                            <JobCard 
                                key={job._id || job.id} 
                                item={job}
                                onView={handleOpenDetail}
                                onEdit={handleOpenEdit}
                                onDelete={handleDelete}
                            />
                        ))}
                    </div>
                )}
            </div>

            {/* Form Modal */}
            <JobFormModal 
                isOpen={isFormModalOpen}
                onClose={() => {
                    setIsFormModalOpen(false);
                    setEditingJob(null);
                }}
                onSubmit={handleCreateOrUpdate}
                initialData={editingJob}
                isSubmitting={isSubmitting}
            />

            {/* Detail View Modal */}
            <JobDetailModal 
                isOpen={isDetailModalOpen}
                onClose={() => {
                    setIsDetailModalOpen(false);
                    setSelectedJobDetail(null);
                }}
                item={selectedJobDetail}
            />
        </div>
    );
}
