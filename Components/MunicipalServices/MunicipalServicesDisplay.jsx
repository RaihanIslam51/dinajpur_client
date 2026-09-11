'use client';
import React, { useState, useEffect, useCallback } from 'react';
import { 
    FiFileText, FiMapPin, FiPhone, FiClock, FiDollarSign, 
    FiSearch, FiPlus, FiEdit2, FiTrash2, FiGrid, FiList, FiX, FiEye, 
    FiCheckCircle, FiBriefcase, FiGlobe, FiMail, FiCheck, FiRefreshCw 
} from 'react-icons/fi';
import Swal from 'sweetalert2';
import { apiCall } from '../../lib/api';
import MunicipalServiceFormModal from '../../src/features/municipalService/components/MunicipalServiceFormModal';
import MunicipalServiceDetailModal from '../../src/features/municipalService/components/MunicipalServiceDetailModal';

const MunicipalServicesDisplay = () => {
  const [viewMode, setViewMode] = useState('column');
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [selectedService, setSelectedService] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedServiceType, setSelectedServiceType] = useState('');
  const [onlineOnlyFilter, setOnlineOnlyFilter] = useState(false);

  const serviceTypes = [
    'লাইসেন্স ও সনদ', 'কর ও রাজস্ব', 'স্বাস্থ্য ও পরিচ্ছন্নতা', 'অবকাঠামো ও ওয়াটার'
  ];

  const fetchServices = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      let url = '/api/municipal-services';
      const params = new URLSearchParams();

      if (selectedServiceType) params.append('serviceType', selectedServiceType);
      if (searchTerm) params.append('search', searchTerm);

      if (params.toString()) {
        url += `?${params.toString()}`;
      }

      const response = await apiCall(url);
      const data = await response.json();

      if (data.success) {
        setServices(data.data || []);
      } else {
        setError(data.message || 'পৌর সেবার তথ্য লোড করতে সমস্যা হয়েছে');
      }
    } catch (err) {
      console.error('Error fetching municipal services:', err);
      setError('সার্ভারের সাথে সংযোগ স্থাপন করতে সমস্যা হয়েছে');
    } finally {
      setLoading(false);
    }
  }, [selectedServiceType, searchTerm]);

  useEffect(() => {
    fetchServices();
  }, [fetchServices]);

  const handleCreateOrUpdate = async (formData) => {
    try {
      setIsSubmitting(true);
      const url = editingService 
        ? `/api/municipal-services/${editingService._id || editingService.id}`
        : '/api/municipal-services';
      
      const method = editingService ? 'PUT' : 'POST';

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
          text: editingService ? 'পৌর সেবার তথ্য আপডেট হয়েছে' : 'নতুন পৌর সেবা যোগ হয়েছে',
          confirmButtonColor: '#0E7C7B'
        });
        setShowModal(false);
        setEditingService(null);
        fetchServices();
      } else {
        await Swal.fire({
          icon: 'error',
          title: 'ত্রুটি!',
          text: resData.message || 'তথ্য সংরক্ষণে সমস্যা হয়েছে',
          confirmButtonColor: '#0E7C7B'
        });
      }
    } catch (err) {
      console.error('Error saving municipal service:', err);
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
      text: 'এই পৌর সেবা রেকর্ডটি স্থায়ীভাবে মুছে ফেলা হবে!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'হ্যাঁ, মুছে ফেলুন!',
      cancelButtonText: 'বাতিল'
    });

    if (result.isConfirmed) {
      try {
        const response = await apiCall(`/api/municipal-services/${id}`, { method: 'DELETE' });
        const data = await response.json();

        if (data.success) {
          await Swal.fire({
            icon: 'success',
            title: 'মুছে ফেলা হয়েছে!',
            text: 'পৌর সেবার রেকর্ড মুছে ফেলা হয়েছে',
            confirmButtonColor: '#0E7C7B'
          });
          fetchServices();
        } else {
          await Swal.fire({
            icon: 'error',
            title: 'ত্রুটি!',
            text: data.message || 'মুছে ফেলার প্রক্রিয়ায় সমস্যা হয়েছে',
            confirmButtonColor: '#0E7C7B'
          });
        }
      } catch (err) {
        console.error('Error deleting municipal service:', err);
        await Swal.fire({
          icon: 'error',
          title: 'ত্রুটি!',
          text: 'মুছে ফেলার প্রক্রিয়ায় সমস্যা হয়েছে',
          confirmButtonColor: '#0E7C7B'
        });
      }
    }
  };

  const filteredServices = services.filter(item => {
    if (onlineOnlyFilter && !item.onlineApplication) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#111111]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Banner Header */}
        <div className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="bg-[#0E7C7B] p-4 rounded-2xl text-white shadow-lg shadow-teal-700/20">
              <FiFileText className="text-3xl" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold text-gray-900">পৌর সেবা (Municipal Services)</h1>
              <p className="text-sm text-gray-600 mt-1">দিনাজপুর পৌরসভার ই-ট্রেড লাইসেন্স, নাগরিকত্ব সনদ, জন্ম-মৃত্যু নিবন্ধন ও বর্জ্য ব্যবস্থাপনা সেবাসমূহ</p>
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
                setEditingService(null);
                setShowModal(true);
              }}
              className="px-6 py-3.5 bg-[#0E7C7B] hover:bg-[#095756] text-white rounded-2xl font-bold text-sm flex items-center gap-2 shadow-lg shadow-teal-700/20 transition-all hover:scale-105"
            >
              <FiPlus className="text-lg" />
              <span>নতুন পৌর সেবা যোগ করুন</span>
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
                placeholder="সেবার নাম, শাখা বা নিয়মাবলী দিয়ে অনুসন্ধান করুন..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-sm bg-gray-50/40"
              />
            </div>

            {/* Service Type Filter */}
            <div>
              <select
                value={selectedServiceType}
                onChange={(e) => setSelectedServiceType(e.target.value)}
                className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] focus:border-[#0E7C7B] text-sm bg-gray-50/40"
              >
                <option value="">সকল সেবার ধরণ</option>
                {serviceTypes.map(st => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>

          </div>

          {/* Quick Toggles */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-gray-100 text-sm">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-gray-500 uppercase">ফিল্টার:</span>
              <button
                onClick={() => setOnlineOnlyFilter(!onlineOnlyFilter)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1 transition-colors ${
                  onlineOnlyFilter ? 'bg-[#0E7C7B] border-[#0E7C7B] text-white' : 'bg-gray-50 border-gray-200 text-gray-700'
                }`}
              >
                <FiCheckCircle className="w-3.5 h-3.5" />
                <span>ই-আবেদন সমর্থিত</span>
              </button>
            </div>

            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedServiceType('');
                setOnlineOnlyFilter(false);
                fetchServices();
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
        ) : filteredServices.length > 0 ? (
          <div className={viewMode === 'column' 
            ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" 
            : "space-y-4"
          }>
            {filteredServices.map(service => (
              <div key={service._id || service.id} className={viewMode === 'column'
                ? "bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                : "bg-white rounded-2xl border border-gray-200 p-5 shadow-sm hover:shadow-lg transition-all flex flex-col md:flex-row items-center justify-between gap-6"
              }>
                {viewMode === 'column' ? (
                  <>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="bg-[#0E7C7B] text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                          {service.serviceType || 'পৌর সেবা'}
                        </span>
                        {service.onlineApplication && (
                          <span className="bg-teal-50 text-[#0E7C7B] text-xs font-bold px-2 py-0.5 rounded border border-teal-200">
                            ই-আবেদন
                          </span>
                        )}
                      </div>

                      <div>
                        <h3 className="text-lg font-bold text-gray-900 line-clamp-1">{service.name}</h3>
                        <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                          <FiBriefcase className="text-[#0E7C7B]" /> {service.officeName || 'দিনাজপুর পৌরসভা'}
                        </p>
                      </div>

                      {service.description && (
                        <p className="text-xs text-gray-600 line-clamp-2">{service.description}</p>
                      )}

                      <div className="p-3 bg-gray-50 rounded-xl border border-gray-100 grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <span className="text-[10px] text-gray-400 font-semibold block">সেবা ফি</span>
                          <span className="font-bold text-[#0E7C7B]">{service.serviceFee || 'বিনামূল্যে'}</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-gray-400 font-semibold block">সময়সীমা</span>
                          <span className="font-bold text-gray-700">{service.processingTime || '১-৩ দিন'}</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-gray-100 flex items-center justify-between mt-4">
                      {(service.phone || service.hotline) && (
                        <a href={`tel:${service.phone || service.hotline}`} className="px-3 py-1.5 bg-teal-50 text-[#0E7C7B] font-bold text-xs rounded-lg flex items-center gap-1">
                          <FiPhone /> {service.phone || service.hotline}
                        </a>
                      )}

                      <div className="flex items-center gap-1 ml-auto">
                        <button
                          onClick={() => {
                            setSelectedService(service);
                            setShowDetailsModal(true);
                          }}
                          className="px-3 py-1.5 bg-[#0E7C7B] text-white font-bold text-xs rounded-lg flex items-center gap-1 hover:bg-[#095756]"
                        >
                          <FiEye /> বিস্তারিত
                        </button>
                        <button
                          onClick={() => {
                            setEditingService(service);
                            setShowModal(true);
                          }}
                          className="p-1.5 text-gray-600 hover:text-[#0E7C7B]"
                          title="সম্পাদনা"
                        >
                          <FiEdit2 />
                        </button>
                        <button
                          onClick={() => handleDelete(service._id || service.id)}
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
                      <div className="p-3 bg-[#0E7C7B]/10 rounded-xl text-[#0E7C7B]">
                        <FiFileText className="text-2xl" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-lg font-bold text-gray-900">{service.name}</h3>
                          <span className="bg-teal-50 text-[#0E7C7B] text-xs px-2.5 py-0.5 rounded-full font-bold">
                            {service.serviceType || 'পৌর সেবা'}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                          <FiBriefcase className="text-[#0E7C7B]" /> {service.officeName}
                        </p>
                        <p className="text-xs font-bold text-[#0E7C7B] mt-1">{service.serviceFee} • {service.processingTime}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {(service.phone || service.hotline) && (
                        <a href={`tel:${service.phone || service.hotline}`} className="px-4 py-2 bg-teal-50 text-[#0E7C7B] rounded-xl font-bold text-xs flex items-center gap-1.5">
                          <FiPhone /> হটলাইন
                        </a>
                      )}
                      <button
                        onClick={() => {
                          setSelectedService(service);
                          setShowDetailsModal(true);
                        }}
                        className="px-4 py-2 bg-[#0E7C7B] text-white rounded-xl font-bold text-xs flex items-center gap-1.5"
                      >
                        <FiEye /> বিস্তারিত
                      </button>
                      <button
                        onClick={() => {
                          setEditingService(service);
                          setShowModal(true);
                        }}
                        className="p-2 text-gray-600 hover:text-[#0E7C7B]"
                      >
                        <FiEdit2 />
                      </button>
                      <button
                        onClick={() => handleDelete(service._id || service.id)}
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
            <FiFileText className="w-12 h-12 text-gray-300 mx-auto" />
            <h3 className="text-lg font-bold text-gray-800">কোন পৌর সেবা তালিকাভুক্ত নেই</h3>
            <p className="text-xs text-gray-500">নতুন তথ্য প্রদান করে সেবা যোগ করুন।</p>
          </div>
        )}

        {/* 17-Field Form Modal */}
        <MunicipalServiceFormModal
          isOpen={showModal}
          onClose={() => {
            setShowModal(false);
            setEditingService(null);
          }}
          onSubmit={handleCreateOrUpdate}
          initialData={editingService}
          isSubmitting={isSubmitting}
        />

        {/* 17-Field Detail View Modal */}
        <MunicipalServiceDetailModal
          isOpen={showDetailsModal}
          onClose={() => {
            setShowDetailsModal(false);
            setSelectedService(null);
          }}
          item={selectedService}
        />

      </div>
    </div>
  );
};

export default MunicipalServicesDisplay;