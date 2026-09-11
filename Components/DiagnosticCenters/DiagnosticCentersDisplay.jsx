'use client';
import React, { useState, useEffect, useCallback } from 'react';
import { 
    FiActivity, FiMapPin, FiPhone, FiClock, FiDollarSign, FiStar, 
    FiSearch, FiPlus, FiEdit2, FiTrash2, FiGrid, FiList, FiX, FiEye, 
    FiCheckCircle, FiHome, FiFileText, FiTruck, FiGlobe, FiMail, FiCheck, FiRefreshCw 
} from 'react-icons/fi';
import Swal from 'sweetalert2';
import { apiCall } from '../../lib/api';
import DiagnosticCenterFormModal from '../../src/features/diagnosticCenter/components/DiagnosticCenterFormModal';
import DiagnosticCenterDetailModal from '../../src/features/diagnosticCenter/components/DiagnosticCenterDetailModal';

const DiagnosticCentersDisplay = () => {
  const [viewMode, setViewMode] = useState('column');
  const [diagnosticCenters, setDiagnosticCenters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [selectedCenter, setSelectedCenter] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [editingCenter, setEditingCenter] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [searchTerm, setSearchTerm] = useState('');
  const [sampleFilter, setSampleFilter] = useState(false);

  const fetchDiagnosticCenters = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      let url = '/api/diagnostic-centers';
      const params = new URLSearchParams();

      if (searchTerm) params.append('search', searchTerm);

      if (params.toString()) {
        url += `?${params.toString()}`;
      }

      const response = await apiCall(url);
      const data = await response.json();

      if (data.success) {
        setDiagnosticCenters(data.data || []);
      } else {
        setError(data.message || 'ডায়াগনস্টিক সেন্টারের তথ্য লোড করতে সমস্যা হয়েছে');
      }
    } catch (err) {
      console.error('Error fetching diagnostic centers:', err);
      setError('সার্ভারের সাথে সংযোগ স্থাপন করতে সমস্যা হয়েছে');
    } finally {
      setLoading(false);
    }
  }, [searchTerm]);

  useEffect(() => {
    fetchDiagnosticCenters();
  }, [fetchDiagnosticCenters]);

  const handleCreateOrUpdate = async (formData) => {
    try {
      setIsSubmitting(true);
      const url = editingCenter 
        ? `/api/diagnostic-centers/${editingCenter._id || editingCenter.id}`
        : '/api/diagnostic-centers';
      
      const method = editingCenter ? 'PUT' : 'POST';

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
          text: editingCenter ? 'ডায়াগনস্টিক সেন্টারের তথ্য আপডেট হয়েছে' : 'নতুন ডায়াগনস্টিক সেন্টার যোগ হয়েছে',
          confirmButtonColor: '#0E7C7B'
        });
        setShowModal(false);
        setEditingCenter(null);
        fetchDiagnosticCenters();
      } else {
        await Swal.fire({
          icon: 'error',
          title: 'ত্রুটি!',
          text: resData.message || 'তথ্য সংরক্ষণে সমস্যা হয়েছে',
          confirmButtonColor: '#0E7C7B'
        });
      }
    } catch (err) {
      console.error('Error saving diagnostic center:', err);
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
      text: 'এই ডায়াগনস্টিক সেন্টার রেকর্ডটি স্থায়ীভাবে মুছে ফেলা হবে!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'হ্যাঁ, মুছে ফেলুন!',
      cancelButtonText: 'বাতিল'
    });

    if (result.isConfirmed) {
      try {
        const response = await apiCall(`/api/diagnostic-centers/${id}`, { method: 'DELETE' });
        const data = await response.json();

        if (data.success) {
          await Swal.fire({
            icon: 'success',
            title: 'মুছে ফেলা হয়েছে!',
            text: 'ডায়াগনস্টিক সেন্টারের রেকর্ড মুছে ফেলা হয়েছে',
            confirmButtonColor: '#0E7C7B'
          });
          fetchDiagnosticCenters();
        } else {
          await Swal.fire({
            icon: 'error',
            title: 'ত্রুটি!',
            text: data.message || 'মুছে ফেলার প্রক্রিয়ায় সমস্যা হয়েছে',
            confirmButtonColor: '#0E7C7B'
          });
        }
      } catch (err) {
        console.error('Error deleting diagnostic center:', err);
        await Swal.fire({
          icon: 'error',
          title: 'ত্রুটি!',
          text: 'মুছে ফেলার প্রক্রিয়ায় সমস্যা হয়েছে',
          confirmButtonColor: '#0E7C7B'
        });
      }
    }
  };

  const filteredCenters = diagnosticCenters.filter(item => {
    if (sampleFilter && !item.homeSampleCollection) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#111111]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Banner Header */}
        <div className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="bg-[#0E7C7B] p-4 rounded-2xl text-white shadow-lg shadow-teal-700/20">
              <FiActivity className="text-3xl" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold text-gray-900">ডায়াগনস্টিক সেন্টার (Diagnostic Centers)</h1>
              <p className="text-sm text-gray-600 mt-1">দিনাজপুর শহরের প্রিমিয়াম ল্যাবরেটরি, রক্ত পরীক্ষা, সিবিসি, সিটি স্ক্যান ও এমআরআই সেবাসমূহ</p>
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
                setEditingCenter(null);
                setShowModal(true);
              }}
              className="px-6 py-3.5 bg-[#0E7C7B] hover:bg-[#095756] text-white rounded-2xl font-bold text-sm flex items-center gap-2 shadow-lg shadow-teal-700/20 transition-all hover:scale-105"
            >
              <FiPlus className="text-lg" />
              <span>নতুন ডায়াগনস্টিক যোগ করুন</span>
            </button>
          </div>
        </div>

        {/* Search & Filters Bar */}
        <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="relative">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
            <input
              type="text"
              placeholder="ডায়াগনস্টিক সেন্টারের নাম, এলাকা বা টেস্টের নাম দিয়ে অনুসন্ধান করুন..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-sm bg-gray-50/40"
            />
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-gray-100 text-sm">
            <button
              onClick={() => setSampleFilter(!sampleFilter)}
              className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1 transition-colors ${
                sampleFilter ? 'bg-[#0E7C7B] border-[#0E7C7B] text-white' : 'bg-gray-50 border-gray-200 text-gray-700'
              }`}
            >
              <FiHome className="w-3.5 h-3.5" />
              <span>স্যাম্পল হোম কালেকশন</span>
            </button>

            <button
              onClick={() => {
                setSearchTerm('');
                setSampleFilter(false);
                fetchDiagnosticCenters();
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
        ) : filteredCenters.length > 0 ? (
          <div className={viewMode === 'column' 
            ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" 
            : "space-y-4"
          }>
            {filteredCenters.map(center => (
              <div key={center._id || center.id} className={viewMode === 'column'
                ? "bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between"
                : "bg-white rounded-2xl border border-gray-200 p-5 shadow-sm hover:shadow-lg transition-all flex flex-col md:flex-row items-center justify-between gap-6"
              }>
                {viewMode === 'column' ? (
                  <>
                    <div className="relative h-48 bg-gray-100 overflow-hidden">
                      <img 
                        src={center.coverImage || center.logo || (Array.isArray(center.images) && center.images[0]) || 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&auto=format&fit=crop&q=80'} 
                        alt={center.name} 
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-3 left-3 right-3 flex justify-between items-center">
                        <span className="bg-[#0E7C7B] text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                          ডায়াগনস্টিক সেন্টার
                        </span>
                        {center.isVerified && (
                          <FiCheckCircle className="text-teal-400 text-lg bg-black/40 rounded-full" title="যাচাইকৃত" />
                        )}
                      </div>
                      <div className="absolute bottom-3 left-3 right-3 text-white">
                        <p className="text-sm font-extrabold text-teal-300 drop-shadow">{center.openingTime || '07:00 AM'} - {center.closingTime || '11:00 PM'}</p>
                      </div>
                    </div>

                    <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 line-clamp-1">{center.name}</h3>
                        <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                          <FiMapPin className="text-[#0E7C7B]" /> {center.address || center.area || 'দিনাজপুর'}
                        </p>
                        {center.description && (
                          <p className="text-xs text-gray-600 mt-2 line-clamp-2">{center.description}</p>
                        )}
                      </div>

                      <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                        {center.phone && (
                          <a href={`tel:${center.phone}`} className="px-3 py-1.5 bg-teal-50 text-[#0E7C7B] font-bold text-xs rounded-lg flex items-center gap-1">
                            <FiPhone /> {center.phone}
                          </a>
                        )}

                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => {
                              setSelectedCenter(center);
                              setShowDetailsModal(true);
                            }}
                            className="px-3 py-1.5 bg-[#0E7C7B] text-white font-bold text-xs rounded-lg flex items-center gap-1 hover:bg-[#095756]"
                          >
                            <FiEye /> বিস্তারিত
                          </button>
                          <button
                            onClick={() => {
                              setEditingCenter(center);
                              setShowModal(true);
                            }}
                            className="p-1.5 text-gray-600 hover:text-[#0E7C7B]"
                            title="সম্পাদনা"
                          >
                            <FiEdit2 />
                          </button>
                          <button
                            onClick={() => handleDelete(center._id || center.id)}
                            className="p-1.5 text-gray-600 hover:text-red-600"
                            title="ডিলিট"
                          >
                            <FiTrash2 />
                          </button>
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-center gap-4 flex-1">
                      <img 
                        src={center.logo || center.coverImage || 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=300&auto=format&fit=crop&q=80'} 
                        alt={center.name} 
                        className="w-20 h-20 rounded-xl object-cover border border-gray-200 flex-shrink-0"
                      />
                      <div>
                        <h3 className="text-lg font-bold text-gray-900">{center.name}</h3>
                        <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                          <FiMapPin className="text-[#0E7C7B]" /> {center.address || center.area}
                        </p>
                        <p className="text-xs font-bold text-[#0E7C7B] mt-1">{center.openingTime} - {center.closingTime}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {center.phone && (
                        <a href={`tel:${center.phone}`} className="px-4 py-2 bg-teal-50 text-[#0E7C7B] rounded-xl font-bold text-xs flex items-center gap-1.5">
                          <FiPhone /> কল করুন
                        </a>
                      )}
                      <button
                        onClick={() => {
                          setSelectedCenter(center);
                          setShowDetailsModal(true);
                        }}
                        className="px-4 py-2 bg-[#0E7C7B] text-white rounded-xl font-bold text-xs flex items-center gap-1.5"
                      >
                        <FiEye /> বিস্তারিত
                      </button>
                      <button
                        onClick={() => {
                          setEditingCenter(center);
                          setShowModal(true);
                        }}
                        className="p-2 text-gray-600 hover:text-[#0E7C7B]"
                      >
                        <FiEdit2 />
                      </button>
                      <button
                        onClick={() => handleDelete(center._id || center.id)}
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
            <FiActivity className="w-12 h-12 text-gray-300 mx-auto" />
            <h3 className="text-lg font-bold text-gray-800">কোন ডায়াগনস্টিক সেন্টার তালিকাভুক্ত নেই</h3>
            <p className="text-xs text-gray-500">নতুন তথ্য প্রদান করে ডায়াগনস্টিক সেন্টার যোগ করুন।</p>
          </div>
        )}

        {/* 23-Field Form Modal */}
        <DiagnosticCenterFormModal
          isOpen={showModal}
          onClose={() => {
            setShowModal(false);
            setEditingCenter(null);
          }}
          onSubmit={handleCreateOrUpdate}
          initialData={editingCenter}
          isSubmitting={isSubmitting}
        />

        {/* 23-Field Detail View Modal */}
        <DiagnosticCenterDetailModal
          isOpen={showDetailsModal}
          onClose={() => {
            setShowDetailsModal(false);
            setSelectedCenter(null);
          }}
          item={selectedCenter}
        />

      </div>
    </div>
  );
};

export default DiagnosticCentersDisplay;