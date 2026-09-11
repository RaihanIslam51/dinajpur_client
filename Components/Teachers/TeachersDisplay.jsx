'use client';
import React, { useState, useEffect, useCallback } from 'react';
import { 
    FiBookOpen, FiMapPin, FiPhone, FiClock, FiDollarSign, FiStar, 
    FiSearch, FiPlus, FiEdit2, FiTrash2, FiGrid, FiList, FiX, FiEye, 
    FiCheckCircle, FiBriefcase, FiGlobe, FiMail, FiCheck, FiRefreshCw, FiHome, FiVideo 
} from 'react-icons/fi';
import Swal from 'sweetalert2';
import { apiCall } from '../../lib/api';
import TeacherFormModal from '../../src/features/teacher/components/TeacherFormModal';
import TeacherDetailModal from '../../src/features/teacher/components/TeacherDetailModal';

const TeachersDisplay = () => {
  const [viewMode, setViewMode] = useState('column');
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [homeTutoringFilter, setHomeTutoringFilter] = useState(false);

  const subjects = [
    'গণিত ও পদার্থবিজ্ঞান', 'ইংরেজি ও জীববিজ্ঞান', 'আইসিটি ও রসায়ন',
    'হিসাববিজ্ঞান ও ফিন্যান্স', 'সাধারণ বিজ্ঞান'
  ];

  const fetchTeachers = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      let url = '/api/teachers';
      const params = new URLSearchParams();

      if (selectedSubject) params.append('subject', selectedSubject);
      if (searchTerm) params.append('search', searchTerm);

      if (params.toString()) {
        url += `?${params.toString()}`;
      }

      const response = await apiCall(url);
      const data = await response.json();

      if (data.success) {
        setTeachers(data.data || []);
      } else {
        setError(data.message || 'শিক্ষকের তথ্য লোড করতে সমস্যা হয়েছে');
      }
    } catch (err) {
      console.error('Error fetching teachers:', err);
      setError('সার্ভারের সাথে সংযোগ স্থাপন করতে সমস্যা হয়েছে');
    } finally {
      setLoading(false);
    }
  }, [selectedSubject, searchTerm]);

  useEffect(() => {
    fetchTeachers();
  }, [fetchTeachers]);

  const handleCreateOrUpdate = async (formData) => {
    try {
      setIsSubmitting(true);
      const url = editingTeacher 
        ? `/api/teachers/${editingTeacher._id || editingTeacher.id}`
        : '/api/teachers';
      
      const method = editingTeacher ? 'PUT' : 'POST';

      const response = await apiCall(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const resData = await response.json();

      if (resData.success) {
        await Swal.fire({
          icon: 'success',
          title: 'সফল!',
          text: editingTeacher ? 'শিক্ষকের তথ্য আপডেট হয়েছে' : 'নতুন শিক্ষক যোগ হয়েছে',
          confirmButtonColor: '#0E7C7B'
        });
        setShowModal(false);
        setEditingTeacher(null);
        fetchTeachers();
      } else {
        await Swal.fire({
          icon: 'error',
          title: 'ত্রুটি!',
          text: resData.message || 'তথ্য সংরক্ষণে সমস্যা হয়েছে',
          confirmButtonColor: '#0E7C7B'
        });
      }
    } catch (err) {
      console.error('Error saving teacher:', err);
      await Swal.fire({
        icon: 'error',
        title: 'ত্রুটি!',
        text: 'তথ্য সংরক্ষণে সমস্যা হয়েছে',
        confirmButtonColor: '#0E7C7B'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'আপনি কি নিশ্চিত?',
      text: 'এই শিক্ষক রেকর্ডটি স্থায়ীভাবে মুছে ফেলা হবে!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'হ্যাঁ, মুছে ফেলুন!',
      cancelButtonText: 'বাতিল'
    });

    if (result.isConfirmed) {
      try {
        const response = await apiCall(`/api/teachers/${id}`, { method: 'DELETE' });
        const data = await response.json();

        if (data.success) {
          await Swal.fire({
            icon: 'success',
            title: 'মুছে ফেলা হয়েছে!',
            text: 'শিক্ষকের রেকর্ড মুছে ফেলা হয়েছে',
            confirmButtonColor: '#0E7C7B'
          });
          fetchTeachers();
        } else {
          await Swal.fire({
            icon: 'error',
            title: 'ত্রুটি!',
            text: data.message || 'মুছে ফেলার প্রক্রিয়ায় সমস্যা হয়েছে',
            confirmButtonColor: '#0E7C7B'
          });
        }
      } catch (err) {
        console.error('Error deleting teacher:', err);
        await Swal.fire({
          icon: 'error',
          title: 'ত্রুটি!',
          text: 'মুছে ফেলার প্রক্রিয়ায় সমস্যা হয়েছে',
          confirmButtonColor: '#0E7C7B'
        });
      }
    }
  };

  const filteredTeachers = teachers.filter(item => {
    if (homeTutoringFilter && !item.homeTutoring) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#111111]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Banner Header */}
        <div className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="bg-[#0E7C7B] p-4 rounded-2xl text-white shadow-lg shadow-teal-700/20">
              <FiBookOpen className="text-3xl" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold text-gray-900">শিক্ষক ডিরেক্টরি (Teachers & Tutors)</h1>
              <p className="text-sm text-gray-600 mt-1">দিনাজপুর শহরের অভিজ্ঞ শিক্ষক, বিশ্ববিদ্যালয় শিক্ষার্থী টিউটর ও বিষয়ভিত্তিক প্রাইভেট কোচিং</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex bg-gray-100 p-1.5 rounded-2xl border border-gray-200">
              <button
                onClick={() => setViewMode('column')}
                className={`p-2.5 rounded-xl transition-all ${
                  viewMode === 'column' ? 'bg-[#0E7C7B] text-white shadow' : 'text-gray-600 hover:bg-gray-200'
                }`}
                title="গ্রিড ভিউ"
              >
                <FiGrid className="text-lg" />
              </button>
              <button
                onClick={() => setViewMode('row')}
                className={`p-2.5 rounded-xl transition-all ${
                  viewMode === 'row' ? 'bg-[#0E7C7B] text-white shadow' : 'text-gray-600 hover:bg-gray-200'
                }`}
                title="লিস্ট ভিউ"
              >
                <FiList className="text-lg" />
              </button>
            </div>

            <button
              onClick={() => {
                setEditingTeacher(null);
                setShowModal(true);
              }}
              className="px-6 py-3.5 bg-[#0E7C7B] hover:bg-[#095756] text-white rounded-2xl font-bold text-sm flex items-center gap-2 shadow-lg shadow-teal-700/20 transition-all hover:scale-105"
            >
              <FiPlus className="text-lg" />
              <span>নতুন শিক্ষক নিবন্ধিত করুন</span>
            </button>
          </div>
        </div>

        {/* Search & Filters Bar */}
        <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            
            {/* Search Input */}
            <div className="relative md:col-span-2">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
              <input
                type="text"
                placeholder="শিক্ষকের নাম, বিষয় বা বিশ্ববিদ্যালয় দিয়ে অনুসন্ধান করুন..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-sm bg-gray-50/40"
              />
            </div>

            {/* Subject Filter */}
            <div>
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-sm bg-gray-50/40"
              >
                <option value="">সকল বিষয়</option>
                {subjects.map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

          </div>

          {/* Quick Toggles */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-gray-100 text-sm">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-gray-500 uppercase">ফিল্টার:</span>
              <button
                onClick={() => setHomeTutoringFilter(!homeTutoringFilter)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1 transition-colors ${
                  homeTutoringFilter ? 'bg-[#0E7C7B] border-[#0E7C7B] text-white' : 'bg-gray-50 border-gray-200 text-gray-700'
                }`}
              >
                <FiHome className="w-3.5 h-3.5" />
                <span>হোম টিউটরিং সুবিধা</span>
              </button>
            </div>

            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedSubject('');
                setHomeTutoringFilter(false);
                fetchTeachers();
              }}
              className="text-xs text-[#0E7C7B] font-bold hover:underline"
            >
              ফিল্টার রিসেট করুন
            </button>
          </div>
        </div>

        {/* Error Notification */}
        {error && (
          <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm font-semibold">
            {error}
          </div>
        )}

        {/* Grid / Row Display */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map(n => (
              <div key={n} className="h-64 bg-gray-100 rounded-2xl animate-pulse"></div>
            ))}
          </div>
        ) : filteredTeachers.length > 0 ? (
          <div className={viewMode === 'column' 
            ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" 
            : "space-y-4"
          }>
            {filteredTeachers.map(teacher => (
              <div key={teacher._id || teacher.id} className={viewMode === 'column'
                ? "bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                : "bg-white rounded-2xl border border-gray-200 p-5 shadow-sm hover:shadow-lg transition-all flex flex-col md:flex-row items-center justify-between gap-6"
              }>
                {viewMode === 'column' ? (
                  <>
                    <div className="space-y-3">
                      <div className="flex items-center gap-4">
                        <img 
                          src={teacher.profileImage || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80'} 
                          alt={teacher.name} 
                          className="w-14 h-14 rounded-full object-cover border-2 border-[#0E7C7B]/20 flex-shrink-0"
                        />
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="bg-[#0E7C7B] text-white text-xs font-bold px-2.5 py-0.5 rounded-full">
                              {teacher.subject || 'শিক্ষক'}
                            </span>
                            {teacher.isVerified && (
                              <FiCheckCircle className="text-teal-500" title="যাচাইকৃত" />
                            )}
                          </div>
                          <h3 className="text-base font-bold text-gray-900 mt-1">{teacher.name}</h3>
                          <p className="text-xs text-gray-500 truncate">{teacher.institution}</p>
                        </div>
                      </div>

                      <div className="p-3 bg-gray-50 rounded-xl border border-gray-100 flex items-center justify-between text-xs">
                        <div>
                          <span className="text-[10px] text-gray-400 font-semibold block uppercase">মাসিক বেতন</span>
                          <span className="font-bold text-[#0E7C7B]">{teacher.monthlyFee || '৳৩৫০০ - ৳৫০০০'}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] text-gray-400 font-semibold block uppercase">এলাকা</span>
                          <span className="font-bold text-gray-700">{teacher.area || 'দিনাজপুর'}</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-gray-100 flex items-center justify-between mt-4">
                      {teacher.phone && (
                        <a href={`tel:${teacher.phone}`} className="px-3 py-1.5 bg-teal-50 text-[#0E7C7B] font-bold text-xs rounded-lg flex items-center gap-1">
                          <FiPhone /> {teacher.phone}
                        </a>
                      )}

                      <div className="flex items-center gap-1 ml-auto">
                        <button
                          onClick={() => {
                            setSelectedTeacher(teacher);
                            setShowDetailsModal(true);
                          }}
                          className="px-3 py-1.5 bg-[#0E7C7B] text-white font-bold text-xs rounded-lg flex items-center gap-1 hover:bg-[#095756]"
                        >
                          <FiEye /> বিস্তারিত
                        </button>
                        <button
                          onClick={() => {
                            setEditingTeacher(teacher);
                            setShowModal(true);
                          }}
                          className="p-1.5 text-gray-600 hover:text-[#0E7C7B]"
                          title="সম্পাদনা"
                        >
                          <FiEdit2 />
                        </button>
                        <button
                          onClick={() => handleDelete(teacher._id || teacher.id)}
                          className="p-1.5 text-gray-600 hover:text-red-600"
                          title="ডিলিট"
                        >
                          <FiTrash2 />
                        </button>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-center gap-4 flex-1">
                      <img 
                        src={teacher.profileImage || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80'} 
                        alt={teacher.name} 
                        className="w-16 h-16 rounded-full object-cover border-2 border-gray-200 flex-shrink-0"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-lg font-bold text-gray-900">{teacher.name}</h3>
                          <span className="bg-teal-50 text-[#0E7C7B] text-xs px-2.5 py-0.5 rounded-full font-bold">
                            {teacher.subject}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                          <FiBriefcase className="text-[#0E7C7B]" /> {teacher.institution} ({teacher.experience})
                        </p>
                        <p className="text-xs font-bold text-[#0E7C7B] mt-1">{teacher.monthlyFee}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {teacher.phone && (
                        <a href={`tel:${teacher.phone}`} className="px-4 py-2 bg-teal-50 text-[#0E7C7B] rounded-xl font-bold text-xs flex items-center gap-1.5">
                          <FiPhone /> কল করুন
                        </a>
                      )}
                      <button
                        onClick={() => {
                          setSelectedTeacher(teacher);
                          setShowDetailsModal(true);
                        }}
                        className="px-4 py-2 bg-[#0E7C7B] text-white rounded-xl font-bold text-xs flex items-center gap-1.5"
                      >
                        <FiEye /> বিস্তারিত
                      </button>
                      <button
                        onClick={() => {
                          setEditingTeacher(teacher);
                          setShowModal(true);
                        }}
                        className="p-2 text-gray-600 hover:text-[#0E7C7B]"
                      >
                        <FiEdit2 />
                      </button>
                      <button
                        onClick={() => handleDelete(teacher._id || teacher.id)}
                        className="p-2 text-gray-600 hover:text-red-600"
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white border border-gray-200 rounded-3xl p-12 text-center space-y-3">
            <FiBookOpen className="w-12 h-12 text-gray-300 mx-auto" />
            <h3 className="text-lg font-bold text-gray-800">কোন শিক্ষক তালিকাভুক্ত নেই</h3>
            <p className="text-xs text-gray-500">নতুন তথ্য প্রদান করে শিক্ষক নিবন্ধিত করুন।</p>
          </div>
        )}

        {/* 23-Field Form Modal */}
        <TeacherFormModal
          isOpen={showModal}
          onClose={() => {
            setShowModal(false);
            setEditingTeacher(null);
          }}
          onSubmit={handleCreateOrUpdate}
          initialData={editingTeacher}
          isSubmitting={isSubmitting}
        />

        {/* 23-Field Detail View Modal */}
        <TeacherDetailModal
          isOpen={showDetailsModal}
          onClose={() => {
            setShowDetailsModal(false);
            setSelectedTeacher(null);
          }}
          item={selectedTeacher}
        />

      </div>
    </div>
  );
};

export default TeachersDisplay;
