'use client';
import React, { useState, useEffect, useCallback } from 'react';
import { FiBookOpen, FiMapPin, FiPhone, FiMail, FiUsers, FiSearch, FiPlus, FiEdit, FiTrash2 } from 'react-icons/fi';
import Image from 'next/image';
import Swal from 'sweetalert2';

const EducationalInstitutionsDisplay = () => {
  const [institutions, setInstitutions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedSubcategory, setSelectedSubcategory] = useState('স্কুল');
  const [selectedInstitutionType, setSelectedInstitutionType] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingInstitution, setEditingInstitution] = useState(null);
  const [formData, setFormData] = useState({
    institutionName: '',
    institutionType: '',
    subcategory: 'স্কুল',
    location: '',
    address: '',
    contactNumber: '',
    email: '',
    website: '',
    principalName: '',
    principalContact: '',
    establishedYear: '',
    totalStudents: '',
    totalTeachers: '',
    curriculum: '',
    mediumOfInstruction: '',
    facilities: '',
    admissionProcess: '',
    fees: '',
    description: '',
    status: 'active',
    featured: false,
    image: null
  });

  const locations = [
    'দিনাজপুর সদর', 'বিরল', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ফুলবাড়ী', 'ঘোড়াঘাট',
    'হাকিমপুর', 'কাহারোল', 'খানসামা', 'নবাবগঞ্জ', 'পার্বতীপুর', 'অন্যান্য'
  ];

  const subcategories = [
    'স্কুল', 'কলেজ', 'মাদ্রাসা', 'বিশ্ববিদ্যালয়', 'প্রশিক্ষণ কেন্দ্র', 'কোচিং সেন্টার', 'অন্যান্য'
  ];

  const institutionTypes = [
    'সরকারি', 'বেসরকারি', 'এমপিওভুক্ত', 'নন-এমপিও', 'আন্তর্জাতিক', 'অন্যান্য'
  ];

  const curricula = [
    'জাতীয় শিক্ষাক্রম', 'ইংরেজি মিডিয়াম', 'মাদ্রাসা শিক্ষাক্রম', 'কারিগরি শিক্ষা',
    'ইবতেদায়ী', 'কওমী', 'আলিয়া', 'অন্যান্য'
  ];

  const mediums = [
    'বাংলা', 'ইংরেজি', 'উর্দু', 'আরবি', 'হিন্দি', 'অন্যান্য'
  ];

  const facilities = [
    'পরিবহন', 'খেলার মাঠ', 'লাইব্রেরি', 'কম্পিউটার ল্যাব', 'বিজ্ঞানাগার',
    'মিলনায়তন', 'মেডিকেল সেন্টার', 'ক্যান্টিন', 'হোস্টেল', 'অন্যান্য'
  ];

  const fetchInstitutions = useCallback(async () => {
    try {
      setLoading(true);
      let url = 'http://localhost:5000/api/educational-institutions';
      const params = new URLSearchParams();

      if (selectedLocation) params.append('location', selectedLocation);
      if (selectedSubcategory) params.append('subcategory', selectedSubcategory);
      if (selectedInstitutionType) params.append('institutionType', selectedInstitutionType);

      if (params.toString()) {
        url += `?${params.toString()}`;
      }

      const response = await fetch(url);
      const data = await response.json();

      if (data.success) {
        setInstitutions(data.data);
      } else {
        setError(data.message || 'শিক্ষা প্রতিষ্ঠানের তথ্য লোড করতে সমস্যা হয়েছে');
      }
    } catch (err) {
      console.error('Error fetching educational institutions:', err);
      setError('সার্ভারের সাথে সংযোগ স্থাপন করতে সমস্যা হয়েছে');
    } finally {
      setLoading(false);
    }
  }, [selectedLocation, selectedSubcategory, selectedInstitutionType]);

  useEffect(() => {
    fetchInstitutions();
  }, [fetchInstitutions]);

  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      fetchInstitutions();
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(`http://localhost:5000/api/educational-institutions/search?q=${encodeURIComponent(searchTerm)}`);
      const data = await response.json();

      if (data.success) {
        setInstitutions(data.data);
      } else {
        setError(data.message || 'অনুসন্ধানে সমস্যা হয়েছে');
      }
    } catch (err) {
      console.error('Error searching educational institutions:', err);
      setError('অনুসন্ধানে সমস্যা হয়েছে');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const submitData = new FormData();
    Object.keys(formData).forEach(key => {
      if (formData[key] !== null && formData[key] !== '') {
        submitData.append(key, formData[key]);
      }
    });

    try {
      const url = editingInstitution
        ? `http://localhost:5000/api/educational-institutions/${editingInstitution._id}`
        : 'http://localhost:5000/api/educational-institutions';

      const method = editingInstitution ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        body: submitData
      });

      const data = await response.json();

      if (data.success) {
        await Swal.fire({
          icon: 'success',
          title: 'সফল!',
          text: editingInstitution ? 'শিক্ষা প্রতিষ্ঠানের তথ্য আপডেট হয়েছে' : 'নতুন শিক্ষা প্রতিষ্ঠান যোগ হয়েছে',
          confirmButtonText: 'ঠিক আছে'
        });
        setShowModal(false);
        resetForm();
        fetchInstitutions();
      } else {
        await Swal.fire({
          icon: 'error',
          title: 'ত্রুটি!',
          text: data.message || 'তথ্য সংরক্ষণে সমস্যা হয়েছে',
          confirmButtonText: 'ঠিক আছে'
        });
      }
    } catch (err) {
      console.error('Error saving educational institution:', err);
      await Swal.fire({
        icon: 'error',
        title: 'ত্রুটি!',
        text: 'তথ্য সংরক্ষণে সমস্যা হয়েছে',
        confirmButtonText: 'ঠিক আছে'
      });
    }
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'আপনি কি নিশ্চিত?',
      text: 'এই শিক্ষা প্রতিষ্ঠানের তথ্য মুছে ফেলা হবে। এই কাজটি আর ফিরিয়ে আনা যাবে না!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'হ্যাঁ, মুছে ফেলুন',
      cancelButtonText: 'বাতিল করুন'
    });

    if (result.isConfirmed) {
      try {
        const response = await fetch(`http://localhost:5000/api/educational-institutions/${id}`, {
          method: 'DELETE'
        });

        const data = await response.json();

        if (data.success) {
          await Swal.fire({
            icon: 'success',
            title: 'মুছে ফেলা হয়েছে!',
            text: 'শিক্ষা প্রতিষ্ঠানের তথ্য মুছে ফেলা হয়েছে',
            confirmButtonText: 'ঠিক আছে'
          });
          fetchInstitutions();
        } else {
          await Swal.fire({
            icon: 'error',
            title: 'ত্রুটি!',
            text: data.message || 'তথ্য মুছে ফেলতে সমস্যা হয়েছে',
            confirmButtonText: 'ঠিক আছে'
          });
        }
      } catch (err) {
        console.error('Error deleting educational institution:', err);
        await Swal.fire({
          icon: 'error',
          title: 'ত্রুটি!',
          text: 'তথ্য মুছে ফেলতে সমস্যা হয়েছে',
          confirmButtonText: 'ঠিক আছে'
        });
      }
    }
  };

  const resetForm = () => {
    setFormData({
      institutionName: '',
      institutionType: '',
      subcategory: 'স্কুল',
      location: '',
      address: '',
      contactNumber: '',
      email: '',
      website: '',
      principalName: '',
      principalContact: '',
      establishedYear: '',
      totalStudents: '',
      totalTeachers: '',
      curriculum: '',
      mediumOfInstruction: '',
      facilities: '',
      admissionProcess: '',
      fees: '',
      description: '',
      status: 'active',
      featured: false,
      image: null
    });
    setEditingInstitution(null);
  };

  const openEditModal = (institution) => {
    setEditingInstitution(institution);
    setFormData({
      institutionName: institution.institutionName || '',
      institutionType: institution.institutionType || '',
      subcategory: institution.subcategory || 'স্কুল',
      location: institution.location || '',
      address: institution.address || '',
      contactNumber: institution.contactNumber || '',
      email: institution.email || '',
      website: institution.website || '',
      principalName: institution.principalName || '',
      principalContact: institution.principalContact || '',
      establishedYear: institution.establishedYear || '',
      totalStudents: institution.totalStudents || '',
      totalTeachers: institution.totalTeachers || '',
      curriculum: institution.curriculum || '',
      mediumOfInstruction: institution.mediumOfInstruction || '',
      facilities: institution.facilities || '',
      admissionProcess: institution.admissionProcess || '',
      fees: institution.fees || '',
      description: institution.description || '',
      status: institution.status || 'active',
      featured: institution.featured || false,
      image: null
    });
    setShowModal(true);
  };

  const filteredInstitutions = institutions.filter(institution =>
    institution.institutionName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    institution.location?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    institution.subcategory?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    institution.curriculum?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading && institutions.length === 0) {
    return (
      <div className="min-h-screen bg-linear-to-br from-green-50 to-emerald-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">শিক্ষা প্রতিষ্ঠানের তথ্য লোড হচ্ছে...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-green-50 to-emerald-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2 flex items-center justify-center gap-3">
            <FiBookOpen className="text-green-500" />
            শিক্ষা-প্রতিষ্ঠান
          </h1>
          <p className="text-gray-600">দিনাজপুরের শিক্ষা প্রতিষ্ঠান এবং স্কুল</p>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">অবস্থান</label>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
              >
                <option value="">সব অবস্থান</option>
                {locations.map(location => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">সাবক্যাটাগরি</label>
              <select
                value={selectedSubcategory}
                onChange={(e) => setSelectedSubcategory(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
              >
                <option value="">সব সাবক্যাটাগরি</option>
                {subcategories.map(subcategory => (
                  <option key={subcategory} value={subcategory}>{subcategory}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">প্রতিষ্ঠানের ধরন</label>
              <select
                value={selectedInstitutionType}
                onChange={(e) => setSelectedInstitutionType(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
              >
                <option value="">সব ধরনের প্রতিষ্ঠান</option>
                {institutionTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div className="flex items-end">
              <button
                onClick={() => {
                  setSelectedLocation('');
                  setSelectedSubcategory('স্কুল');
                  setSelectedInstitutionType('');
                  setSearchTerm('');
                  fetchInstitutions();
                }}
                className="w-full bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600 transition-colors"
              >
                ফিল্টার রিসেট
              </button>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-1">
              <input
                type="text"
                placeholder="শিক্ষা প্রতিষ্ঠানের নাম, অবস্থান বা কারিকুলাম অনুসন্ধান করুন..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
              />
            </div>
            <button
              onClick={handleSearch}
              className="bg-green-500 text-white px-6 py-2 rounded-md hover:bg-green-600 transition-colors flex items-center gap-2"
            >
              <FiSearch />
              অনুসন্ধান
            </button>
            <button
              onClick={() => {
                resetForm();
                setShowModal(true);
              }}
              className="bg-emerald-500 text-white px-6 py-2 rounded-md hover:bg-emerald-600 transition-colors flex items-center gap-2"
            >
              <FiPlus />
              নতুন যোগ করুন
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-8">
            {error}
          </div>
        )}

        {/* Institutions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredInstitutions.map((institution) => (
            <div key={institution._id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              {institution.image && (
                <Image
                  src={`http://localhost:5000${institution.image}`}
                  alt={institution.institutionName}
                  width={400}
                  height={192}
                  className="w-full h-48 object-cover"
                />
              )}
              <div className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-xl font-semibold text-gray-800">{institution.institutionName}</h3>
                  {institution.featured && (
                    <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                      ফিচার্ড
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                    {institution.subcategory}
                  </span>
                  {institution.institutionType && (
                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                      {institution.institutionType}
                    </span>
                  )}
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-gray-600">
                    <FiMapPin className="text-green-500" />
                    <span>{institution.location}</span>
                  </div>

                  {institution.principalName && (
                    <div className="text-sm text-gray-600">
                      <strong>অধ্যক্ষ:</strong> {institution.principalName}
                    </div>
                  )}

                  {institution.totalStudents && institution.totalTeachers && (
                    <div className="flex items-center gap-2 text-gray-600">
                      <FiUsers className="text-green-500" />
                      <span>ছাত্র: {institution.totalStudents} | শিক্ষক: {institution.totalTeachers}</span>
                    </div>
                  )}

                  {institution.curriculum && (
                    <div className="text-sm text-gray-600">
                      <strong>কারিকুলাম:</strong> {institution.curriculum}
                    </div>
                  )}

                  {institution.mediumOfInstruction && (
                    <div className="text-sm text-gray-600">
                      <strong>মাধ্যম:</strong> {institution.mediumOfInstruction}
                    </div>
                  )}

                  {institution.facilities && (
                    <div className="text-sm text-gray-600">
                      <strong>সুবিধা:</strong> {institution.facilities}
                    </div>
                  )}
                </div>

                <div className="flex gap-2">
                  {institution.contactNumber && (
                    <a
                      href={`tel:${institution.contactNumber}`}
                      className="flex-1 bg-green-500 text-white text-center py-2 rounded-md hover:bg-green-600 transition-colors flex items-center justify-center gap-1"
                    >
                      <FiPhone size={16} />
                      যোগাযোগ
                    </a>
                  )}

                  <button
                    onClick={() => openEditModal(institution)}
                    className="bg-orange-500 text-white px-3 py-2 rounded-md hover:bg-orange-600 transition-colors"
                  >
                    <FiEdit size={16} />
                  </button>

                  <button
                    onClick={() => handleDelete(institution._id)}
                    className="bg-red-500 text-white px-3 py-2 rounded-md hover:bg-red-600 transition-colors"
                  >
                    <FiTrash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredInstitutions.length === 0 && !loading && (
          <div className="text-center py-12">
            <FiBookOpen className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <p className="text-gray-500">কোন শিক্ষা প্রতিষ্ঠান পাওয়া যায়নি</p>
          </div>
        )}

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">
                  {editingInstitution ? 'শিক্ষা প্রতিষ্ঠানের তথ্য সম্পাদনা' : 'নতুন শিক্ষা প্রতিষ্ঠান যোগ করুন'}
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">প্রতিষ্ঠানের নাম *</label>
                      <input
                        type="text"
                        required
                        value={formData.institutionName}
                        onChange={(e) => setFormData({...formData, institutionName: e.target.value})}
                        className="w-full p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">সাবক্যাটাগরি *</label>
                      <select
                        required
                        value={formData.subcategory}
                        onChange={(e) => setFormData({...formData, subcategory: e.target.value})}
                        className="w-full p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
                      >
                        <option value="">সাবক্যাটাগরি নির্বাচন করুন</option>
                        {subcategories.map(subcategory => (
                          <option key={subcategory} value={subcategory}>{subcategory}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">প্রতিষ্ঠানের ধরন</label>
                      <select
                        value={formData.institutionType}
                        onChange={(e) => setFormData({...formData, institutionType: e.target.value})}
                        className="w-full p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
                      >
                        <option value="">প্রতিষ্ঠানের ধরন নির্বাচন করুন</option>
                        {institutionTypes.map(type => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">অবস্থান *</label>
                      <select
                        required
                        value={formData.location}
                        onChange={(e) => setFormData({...formData, location: e.target.value})}
                        className="w-full p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
                      >
                        <option value="">অবস্থান নির্বাচন করুন</option>
                        {locations.map(location => (
                          <option key={location} value={location}>{location}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">যোগাযোগ নম্বর</label>
                      <input
                        type="tel"
                        value={formData.contactNumber}
                        onChange={(e) => setFormData({...formData, contactNumber: e.target.value})}
                        className="w-full p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">ইমেইল</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">ওয়েবসাইট</label>
                      <input
                        type="url"
                        value={formData.website}
                        onChange={(e) => setFormData({...formData, website: e.target.value})}
                        placeholder="https://example.com"
                        className="w-full p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">অধ্যক্ষের নাম</label>
                      <input
                        type="text"
                        value={formData.principalName}
                        onChange={(e) => setFormData({...formData, principalName: e.target.value})}
                        className="w-full p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">অধ্যক্ষের যোগাযোগ</label>
                      <input
                        type="tel"
                        value={formData.principalContact}
                        onChange={(e) => setFormData({...formData, principalContact: e.target.value})}
                        className="w-full p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">প্রতিষ্ঠার সাল</label>
                      <input
                        type="number"
                        value={formData.establishedYear}
                        onChange={(e) => setFormData({...formData, establishedYear: e.target.value})}
                        placeholder="যেমন: ১৯৮০"
                        className="w-full p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">মোট ছাত্র সংখ্যা</label>
                      <input
                        type="number"
                        value={formData.totalStudents}
                        onChange={(e) => setFormData({...formData, totalStudents: e.target.value})}
                        className="w-full p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">মোট শিক্ষক সংখ্যা</label>
                      <input
                        type="number"
                        value={formData.totalTeachers}
                        onChange={(e) => setFormData({...formData, totalTeachers: e.target.value})}
                        className="w-full p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">কারিকুলাম</label>
                      <select
                        value={formData.curriculum}
                        onChange={(e) => setFormData({...formData, curriculum: e.target.value})}
                        className="w-full p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
                      >
                        <option value="">কারিকুলাম নির্বাচন করুন</option>
                        {curricula.map(curriculum => (
                          <option key={curriculum} value={curriculum}>{curriculum}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">শিক্ষার মাধ্যম</label>
                      <select
                        value={formData.mediumOfInstruction}
                        onChange={(e) => setFormData({...formData, mediumOfInstruction: e.target.value})}
                        className="w-full p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
                      >
                        <option value="">মাধ্যম নির্বাচন করুন</option>
                        {mediums.map(medium => (
                          <option key={medium} value={medium}>{medium}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">সুবিধা</label>
                    <select
                      value={formData.facilities}
                      onChange={(e) => setFormData({...formData, facilities: e.target.value})}
                      className="w-full p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
                    >
                      <option value="">সুবিধা নির্বাচন করুন</option>
                      {facilities.map(facility => (
                        <option key={facility} value={facility}>{facility}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">ভর্তি প্রক্রিয়া</label>
                    <textarea
                      value={formData.admissionProcess}
                      onChange={(e) => setFormData({...formData, admissionProcess: e.target.value})}
                      rows={2}
                      placeholder="ভর্তি প্রক্রিয়া সম্পর্কে বিস্তারিত..."
                      className="w-full p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">ফি সংক্রান্ত তথ্য</label>
                    <textarea
                      value={formData.fees}
                      onChange={(e) => setFormData({...formData, fees: e.target.value})}
                      rows={2}
                      placeholder="বাৎসরিক ফি, ভর্তি ফি ইত্যাদি..."
                      className="w-full p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">সম্পূর্ণ ঠিকানা</label>
                    <textarea
                      value={formData.address}
                      onChange={(e) => setFormData({...formData, address: e.target.value})}
                      rows={2}
                      placeholder="প্রতিষ্ঠানের সম্পূর্ণ ঠিকানা..."
                      className="w-full p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">বিবরণ</label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                      rows={3}
                      placeholder="প্রতিষ্ঠান সম্পর্কে বিস্তারিত বিবরণ..."
                      className="w-full p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">স্ট্যাটাস</label>
                      <select
                        value={formData.status}
                        onChange={(e) => setFormData({...formData, status: e.target.value})}
                        className="w-full p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
                      >
                        <option value="active">সক্রিয়</option>
                        <option value="inactive">নিষ্ক্রিয়</option>
                      </select>
                    </div>

                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="featured"
                        checked={formData.featured}
                        onChange={(e) => setFormData({...formData, featured: e.target.checked})}
                        className="mr-2"
                      />
                      <label htmlFor="featured" className="text-sm font-medium text-gray-700">
                        ফিচার্ড প্রতিষ্ঠান
                      </label>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">ছবি</label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => setFormData({...formData, image: e.target.files[0]})}
                        className="w-full p-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
                      />
                    </div>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button
                      type="submit"
                      className="flex-1 bg-green-500 text-white py-2 px-4 rounded-md hover:bg-green-600 transition-colors"
                    >
                      {editingInstitution ? 'আপডেট করুন' : 'সংরক্ষণ করুন'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowModal(false)}
                      className="flex-1 bg-gray-500 text-white py-2 px-4 rounded-md hover:bg-gray-600 transition-colors"
                    >
                      বাতিল করুন
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EducationalInstitutionsDisplay;