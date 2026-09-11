'use client';
import React, { useState, useEffect, useCallback } from 'react';
import { 
    FiSearch, FiPlus, FiGrid, FiList, FiBookOpen, FiMapPin, 
    FiCheckCircle, FiRefreshCw, FiHome, FiVideo 
} from 'react-icons/fi';
import Swal from 'sweetalert2';
import TeacherCard from '../components/TeacherCard';
import TeacherFormModal from '../components/TeacherFormModal';
import TeacherDetailModal from '../components/TeacherDetailModal';
import { getTeachers, createTeacher, updateTeacher, deleteTeacher } from '../services/teacherService';

export const TeacherPage = () => {
    const [teachers, setTeachers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedSubject, setSelectedSubject] = useState('all');
    const [homeTutoringFilter, setHomeTutoringFilter] = useState(false);
    const [onlineTeachingFilter, setOnlineTeachingFilter] = useState(false);

    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [selectedItem, setSelectedItem] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);

    const fetchTeachersList = useCallback(async () => {
        try {
            setLoading(true);
            const params = {};
            if (selectedSubject !== 'all') params.subject = selectedSubject;
            if (searchQuery) params.search = searchQuery;

            const res = await getTeachers(params);
            const data = res.data?.data || res.data || [];
            setTeachers(data);
        } catch (err) {
            console.error('Error fetching teachers:', err);
            Swal.fire({
                icon: 'error',
                title: 'ত্রুটি!',
                text: 'শিক্ষক তালিকা লোড করতে সমস্যা হয়েছে।',
                confirmButtonColor: '#0E7C7B'
            });
        } finally {
            setLoading(false);
        }
    }, [selectedSubject, searchQuery]);

    useEffect(() => {
        fetchTeachersList();
    }, [fetchTeachersList]);

    const handleCreateOrUpdate = async (formData) => {
        try {
            setIsSubmitting(true);
            if (editingItem) {
                await updateTeacher(editingItem._id || editingItem.id, formData);
                Swal.fire({
                    icon: 'success',
                    title: 'সফল!',
                    text: 'শিক্ষকের তথ্য সফলভাবে আপডেট হয়েছে।',
                    confirmButtonColor: '#0E7C7B'
                });
            } else {
                await createTeacher(formData);
                Swal.fire({
                    icon: 'success',
                    title: 'সফল!',
                    text: 'নতুন শিক্ষক সফলভাবে নিবন্ধিত হয়েছে।',
                    confirmButtonColor: '#0E7C7B'
                });
            }
            setIsFormOpen(false);
            setEditingItem(null);
            fetchTeachersList();
        } catch (err) {
            console.error('Error submitting teacher:', err);
            Swal.fire({
                icon: 'error',
                title: 'ত্রুটি!',
                text: 'তথ্য সংরক্ষণ করা সম্ভব হয়নি।',
                confirmButtonColor: '#0E7C7B'
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDelete = async (id) => {
        const result = await Swal.fire({
            title: 'আপনি কি নিশ্চিত?',
            text: 'এই শিক্ষকের তথ্যটি মুছে ফেলা হবে!',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'হ্যাঁ, মুছে ফেলুন!',
            cancelButtonText: 'বাতিল'
        });

        if (result.isConfirmed) {
            try {
                await deleteTeacher(id);
                Swal.fire({
                    icon: 'success',
                    title: 'মুছে ফেলা হয়েছে!',
                    text: 'শিক্ষক রেকর্ড সফলভাবে ডিলিট হয়েছে।',
                    confirmButtonColor: '#0E7C7B'
                });
                fetchTeachersList();
            } catch (err) {
                console.error('Error deleting teacher:', err);
                Swal.fire({
                    icon: 'error',
                    title: 'ত্রুটি!',
                    text: 'তথ্য মুছে ফেলা সম্ভব হয়নি।',
                    confirmButtonColor: '#0E7C7B'
                });
            }
        }
    };

    const filteredTeachers = teachers.filter(item => {
        if (homeTutoringFilter && !item.homeTutoring) return false;
        if (onlineTeachingFilter && !item.onlineTeaching) return false;
        return true;
    });

    return (
        <div className="min-h-screen bg-gray-50/50 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto space-y-8">

                {/* Hero / Header Card */}
                <div className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-sm relative overflow-hidden">
                    <div className="absolute -right-10 -bottom-10 w-60 h-60 bg-teal-50 rounded-full blur-2xl pointer-events-none"></div>
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
                        <div className="flex items-center gap-5">
                            <div className="p-4 bg-[#0E7C7B] text-white rounded-2xl shadow-lg shadow-teal-700/20">
                                <FiBookOpen className="w-8 h-8" />
                            </div>
                            <div>
                                <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
                                    শিক্ষক ও টিউটর ডিরেক্টরি (Teachers & Home Tutors)
                                </h1>
                                <p className="text-sm text-gray-600 mt-1 max-w-xl">
                                    দিনাজপুরের অভিজ্ঞ হোম টিউটর, বিষয়ভিত্তিক শিক্ষক ও বিশ্ববিদ্যালয়ের শিক্ষার্থী টিউটরদের মোবাইল নম্বর, ডিগ্রি ও পারিশ্রমিক।
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <button
                                onClick={fetchTeachersList}
                                className="p-3 border border-gray-200 hover:border-[#0E7C7B] text-gray-600 hover:text-[#0E7C7B] rounded-2xl transition-colors bg-white shadow-sm"
                                title="রিফ্রেশ"
                            >
                                <FiRefreshCw className={`w-5 h-5 ${loading ? 'animate-spin text-[#0E7C7B]' : ''}`} />
                            </button>
                            <button
                                onClick={() => {
                                    setEditingItem(null);
                                    setIsFormOpen(true);
                                }}
                                className="px-6 py-3.5 bg-[#0E7C7B] hover:bg-[#095756] text-white rounded-2xl font-bold text-sm flex items-center gap-2 shadow-lg shadow-teal-700/20 transition-all hover:scale-105"
                            >
                                <FiPlus className="w-5 h-5" />
                                <span>নতুন শিক্ষক নিবন্ধিত করুন</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Filter and Search Bar */}
                <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Search Input */}
                        <div className="relative">
                            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                                type="text"
                                placeholder="শিক্ষকের নাম, বিষয়, বিশ্ববিদ্যালয় বা এলাকা দিয়ে অনুসন্ধান করুন..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-sm text-gray-900 bg-gray-50/30"
                            />
                        </div>

                        {/* Subject Filter */}
                        <div>
                            <select
                                value={selectedSubject}
                                onChange={(e) => setSelectedSubject(e.target.value)}
                                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-sm text-gray-900 bg-gray-50/30"
                            >
                                <option value="all">সকল পঠিত বিষয় (All Subjects)</option>
                                <option value="গণিত">গণিত (Math)</option>
                                <option value="পদার্থবিজ্ঞান">পদার্থবিজ্ঞান (Physics)</option>
                                <option value="রসায়ন">রসায়ন (Chemistry)</option>
                                <option value="ইংরেজি">ইংরেজি (English)</option>
                                <option value="আইসিটি">আইসিটি (ICT)</option>
                                <option value="জীববিজ্ঞান">জীববিজ্ঞান (Biology)</option>
                            </select>
                        </div>
                    </div>

                    {/* Quick Service Toggles */}
                    <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-gray-100">
                        <div className="flex flex-wrap items-center gap-3">
                            <span className="text-xs font-bold text-gray-500 uppercase">সার্ভিস ফিল্টার:</span>
                            <button
                                onClick={() => setHomeTutoringFilter(!homeTutoringFilter)}
                                className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                                    homeTutoringFilter ? 'bg-[#0E7C7B] border-[#0E7C7B] text-white' : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                                }`}
                            >
                                <FiHome className="w-3.5 h-3.5" />
                                <span>হোম টিউটরিং</span>
                            </button>
                            <button
                                onClick={() => setOnlineTeachingFilter(!onlineTeachingFilter)}
                                className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                                    onlineTeachingFilter ? 'bg-[#0E7C7B] border-[#0E7C7B] text-white' : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                                }`}
                            >
                                <FiVideo className="w-3.5 h-3.5" />
                                <span>অনলাইন ক্লাস</span>
                            </button>
                        </div>

                        <div className="text-xs text-gray-500 font-semibold">
                            মোট শিক্ষক: <span className="text-[#0E7C7B] font-bold">{filteredTeachers.length}</span> জন
                        </div>
                    </div>
                </div>

                {/* Grid List */}
                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[1, 2, 3].map(n => (
                            <div key={n} className="h-64 bg-gray-200 rounded-2xl animate-pulse"></div>
                        ))}
                    </div>
                ) : filteredTeachers.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredTeachers.map(teacher => (
                            <TeacherCard
                                key={teacher._id || teacher.id}
                                item={teacher}
                                onViewDetails={(item) => {
                                    setSelectedItem(item);
                                    setIsDetailOpen(true);
                                }}
                                onEdit={(item) => {
                                    setEditingItem(item);
                                    setIsFormOpen(true);
                                }}
                                onDelete={handleDelete}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="bg-white border border-gray-200 rounded-3xl p-12 text-center space-y-4">
                        <FiBookOpen className="w-12 h-12 text-gray-300 mx-auto" />
                        <h3 className="text-lg font-bold text-gray-800">কোন শিক্ষক পাওয়া যায়নি</h3>
                        <p className="text-sm text-gray-500 max-w-md mx-auto">
                            আপনার অনুসন্ধানের সাথে কোন শিক্ষক মেইল করেনি। অন্য কোনো বিষয় লিখে অনুসন্ধান করুন অথবা নতুন একজন শিক্ষকের তথ্য নিবন্ধিত করুন।
                        </p>
                    </div>
                )}

                {/* Form Modal */}
                <TeacherFormModal
                    isOpen={isFormOpen}
                    onClose={() => {
                        setIsFormOpen(false);
                        setEditingItem(null);
                    }}
                    onSubmit={handleCreateOrUpdate}
                    initialData={editingItem}
                    isSubmitting={isSubmitting}
                />

                {/* Detail Modal */}
                <TeacherDetailModal
                    isOpen={isDetailOpen}
                    onClose={() => {
                        setIsDetailOpen(false);
                        setSelectedItem(null);
                    }}
                    item={selectedItem}
                />

            </div>
        </div>
    );
};

export default TeacherPage;
