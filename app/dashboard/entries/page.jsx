'use client';
import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Swal from 'sweetalert2';
import { apiCall } from '../../../lib/api';

const formatDisplayVal = (val, fallback = '-') => {
    if (val === null || val === undefined) return fallback;
    if (typeof val === 'string' || typeof val === 'number') return String(val) || fallback;
    if (typeof val === 'object') return val.name || val.phone || val.id || fallback;
    return String(val) || fallback;
};

const AllEntriesPage = () => {
    const searchParams = useSearchParams();
    const [entries, setEntries] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedDataType, setSelectedDataType] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [selectedSubcategory, setSelectedSubcategory] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const [editingEntry, setEditingEntry] = useState(null);
    const [showEditModal, setShowEditModal] = useState(false);
    
    // Get unique data types from entries
    const dataTypes = [...new Set(entries.map(entry => entry.dataType).filter(Boolean))];

    useEffect(() => {
        fetchCategories();
        fetchEntries();
        
        if (searchParams) {
            const qSearch = searchParams.get('search');
            const qDataType = searchParams.get('dataType');
            if (qSearch) setSearchQuery(qSearch);
            if (qDataType) setSelectedDataType(qDataType);
        }
    }, [searchParams]);

    const fetchCategories = async () => {
        try {
            const response = await apiCall('/api/categories');
            const data = await response.json();
            if (data.success) {
                setCategories(data.data);
            }
        } catch (error) {
            console.error('Error fetching categories:', error);
        }
    };

    const fetchEntries = async () => {
        try {
            setLoading(true);
            
            // All API endpoints to fetch data from
            const endpoints = [
                { url: '/api/tourist-places', type: 'পর্যটন স্থান' },
                { url: '/api/hospitals', type: 'হাসপাতাল' },
                { url: '/api/market-rates', type: 'বাজার দর' },
                { url: '/api/bus-services', type: 'বাস সার্ভিস' },
                { url: '/api/train-services', type: 'ট্রেন সার্ভিস' },
                { url: '/api/courier-services', type: 'কুরিয়ার সার্ভিস' },
                { url: '/api/diagnostic-centers', type: 'ডায়াগনস্টিক সেন্টার' },
                { url: '/api/electricity-offices', type: 'বিদ্যুৎ অফিস' },
                { url: '/api/entrepreneurs', type: 'উদ্যোক্তা' },
                { url: '/api/fire-services', type: 'ফায়ার সার্ভিস' },
                { url: '/api/hotels', type: 'হোটেল' },
                { url: '/api/house-rentals', type: 'বাড়ি ভাড়া' },
                { url: '/api/jobs', type: 'চাকরি' },
                { url: '/api/municipal-services', type: 'পৌরসভা সেবা' },
                { url: '/api/police-stations', type: 'থানা' },
                { url: '/api/products', type: 'পণ্য' },
                { url: '/api/properties', type: 'সম্পত্তি' },
                { url: '/api/restaurants', type: 'রেস্তোরাঁ' },
                { url: '/api/teachers', type: 'শিক্ষক' },
                { url: '/api/blood-services', type: 'রক্তদান' },
                { url: '/api/categories/entries/all', type: 'অন্যান্য এন্ট্রি' }
            ];

            // Fetch from all endpoints in parallel
            const promises = endpoints.map(async ({ url, type }) => {
                try {
                    const response = await apiCall(url);
                    const data = await response.json();
                    
                    if (data.success && data.data) {
                        // Add type to each entry
                        return (Array.isArray(data.data) ? data.data : [data.data]).map(entry => ({
                            ...entry,
                            dataType: type,
                            apiEndpoint: url
                        }));
                    }
                    return [];
                } catch (err) {
                    console.warn(`Failed to fetch from ${url}:`, err.message);
                    return [];
                }
            });

            const results = await Promise.all(promises);
            const allEntries = results.flat();
            
            console.log(`Total entries loaded: ${allEntries.length}`);
            setEntries(allEntries);
        } catch (error) {
            console.error('Error fetching entries:', error);
            Swal.fire('ত্রুটি!', 'এন্ট্রি লোড করতে সমস্যা হয়েছে', 'error');
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteEntry = async (id, name, apiEndpoint) => {
        const result = await Swal.fire({
            title: 'ডিলিট করবেন?',
            text: `"${name}" এই এন্ট্রিটি ডিলিট করতে চান?`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'হ্যাঁ, ডিলিট করুন',
            cancelButtonText: 'বাতিল'
        });

        if (result.isConfirmed) {
            try {
                // Use the correct endpoint for deletion
                const deleteUrl = apiEndpoint === '/api/categories/entries/all' 
                    ? `/api/categories/entries/${id}`
                    : `${apiEndpoint}/${id}`;
                
                const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}${deleteUrl}`, {
                    method: 'DELETE',
                });

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const data = await response.json();

                if (data.success) {
                    await Swal.fire('ডিলিট সম্পন্ন!', 'এন্ট্রিটি ডিলিট হয়েছে', 'success');
                    fetchEntries();
                } else {
                    throw new Error(data.message || 'ডিলিট ব্যর্থ');
                }
            } catch (error) {
                console.error('Delete error:', error);
                Swal.fire('ত্রুটি!', 'এন্ট্রি ডিলিট করতে সমস্যা হয়েছে', 'error');
            }
        }
    };

    const handleEditEntry = (entry) => {
        setEditingEntry(entry);
        setShowEditModal(true);
    };

    const handleUpdateEntry = async (e) => {
        e.preventDefault();
        
        try {
            // Use the correct endpoint for updating
            const updateUrl = editingEntry.apiEndpoint === '/api/categories/entries/all' 
                ? `/api/categories/entries/${editingEntry._id}`
                : `${editingEntry.apiEndpoint}/${editingEntry._id}`;
            
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}${updateUrl}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(editingEntry),
            });

            const data = await response.json();

            if (data.success) {
                await Swal.fire('আপডেট সম্পন্ন!', 'এন্ট্রি আপডেট হয়েছে', 'success');
                setShowEditModal(false);
                setEditingEntry(null);
                fetchEntries();
            } else {
                throw new Error(data.message || 'আপডেট ব্যর্থ');
            }
        } catch (error) {
            console.error('Update error:', error);
            Swal.fire('ত্রুটি!', 'এন্ট্রি আপডেট করতে সমস্যা হয়েছে', 'error');
        }
    };

    const filteredEntries = entries.filter(entry => {
        const matchesDataType = !selectedDataType || entry.dataType === selectedDataType;
        const matchesCategory = !selectedCategory || entry.categoryId === selectedCategory;
        const matchesSubcategory = !selectedSubcategory || entry.subcategoryName === selectedSubcategory;
        const matchesSearch = !searchQuery || 
            entry.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            entry.phone?.includes(searchQuery) ||
            entry.address?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            entry.location?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            entry.categoryName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            entry.dataType?.toLowerCase().includes(searchQuery.toLowerCase());
        
        return matchesDataType && matchesCategory && matchesSubcategory && matchesSearch;
    });

    const selectedCategoryData = categories.find(c => c._id === selectedCategory);

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 sm:p-6 lg:p-8">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">সকল এন্ট্রি ম্যানেজমেন্ট</h1>
                <p className="text-gray-600">সব ক্যাটাগরির এন্ট্রি দেখুন, আপডেট এবং ডিলিট করুন</p>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 mb-8">
                <h3 className="text-lg font-bold text-gray-900 mb-4">🔍 ফিল্টার</h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">ডেটা টাইপ</label>
                        <select
                            value={selectedDataType}
                            onChange={(e) => {
                                setSelectedDataType(e.target.value);
                                setSelectedCategory('');
                                setSelectedSubcategory('');
                            }}
                            className="w-full text-gray-900 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-all"
                        >
                            <option value="">সকল ডেটা টাইপ</option>
                            {dataTypes.sort().map((type, idx) => (
                                <option key={idx} value={type}>{type}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">ক্যাটাগরি</label>
                        <select
                            value={selectedCategory}
                            onChange={(e) => {
                                setSelectedCategory(e.target.value);
                                setSelectedSubcategory('');
                            }}
                            className="w-full text-gray-900 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-all"
                            disabled={selectedDataType && selectedDataType !== 'অন্যান্য এন্ট্রি'}
                        >
                            <option value="">সকল ক্যাটাগরি</option>
                            {categories.map(cat => (
                                <option key={cat._id} value={cat._id}>{cat.name}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">সাবক্যাটাগরি</label>
                        <select
                            value={selectedSubcategory}
                            onChange={(e) => setSelectedSubcategory(e.target.value)}
                            className="w-full text-gray-900 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-all"
                            disabled={!selectedCategory || (selectedDataType && selectedDataType !== 'অন্যান্য এন্ট্রি')}
                        >
                            <option value="">সকল সাবক্যাটাগরি</option>
                            {selectedCategoryData?.subcategories?.map((sub, idx) => {
                                const subName = typeof sub === 'string' ? sub : sub.name;
                                return <option key={idx} value={subName}>{subName}</option>;
                            })}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">সার্চ</label>
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="নাম, ফোন, ঠিকানা..."
                            className="w-full text-gray-900 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-all"
                        />
                    </div>
                </div>
            </div>

            {/* Entries Table */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                <div className="p-6 bg-gradient-to-r from-[#0F3A47] to-[#1a5c6f] text-white flex justify-between items-center">
                    <h2 className="text-2xl font-bold">সকল এন্ট্রি</h2>
                    <span className="bg-white text-[#0F3A47] px-4 py-2 rounded-full text-sm font-bold">
                        মোট: {filteredEntries.length}
                    </span>
                </div>

                {loading ? (
                    <div className="text-center py-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0F3A47] mx-auto"></div>
                    </div>
                ) : filteredEntries.length === 0 ? (
                    <div className="text-center py-20 text-gray-500">
                        <p className="text-xl">কোন এন্ট্রি পাওয়া যায়নি</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">নাম</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ডেটা টাইপ</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ক্যাটাগরি</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">সাবক্যাটাগরি</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ফোন</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ঠিকানা</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">স্ট্যাটাস</th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">অ্যাকশন</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {filteredEntries.map((entry) => (
                                    <tr key={entry._id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                {entry.image && (
                                                    <img src={entry.image} alt={entry.name} className="h-10 w-10 rounded-full mr-3 object-cover" />
                                                )}
                                                <div>
                                                    <div className="text-sm font-medium text-gray-900">{formatDisplayVal(entry.name, 'নাম নেই')}</div>
                                                    {entry.designation && <div className="text-sm text-gray-500">{formatDisplayVal(entry.designation, '')}</div>}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-semibold rounded-full">
                                                {formatDisplayVal(entry.dataType)}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900">{formatDisplayVal(entry.categoryName)}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900">{formatDisplayVal(entry.subcategoryName)}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900">{formatDisplayVal(entry.phone)}</div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-sm text-gray-900 max-w-xs truncate">{formatDisplayVal(entry.address || entry.location)}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                                entry.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                            }`}>
                                                {entry.status === 'active' ? 'একটিভ' : 'সাসপেন্ড'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <button
                                                onClick={() => handleEditEntry(entry)}
                                                className="text-blue-600 hover:text-blue-900 mr-4"
                                            >
                                                ✏️ এডিট
                                            </button>
                                            <button
                                                onClick={() => handleDeleteEntry(entry._id, entry.name, entry.apiEndpoint)}
                                                className="text-red-600 hover:text-red-900"
                                            >
                                                🗑️ ডিলিট
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Edit Modal */}
            {showEditModal && editingEntry && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto">
                    <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full my-8 max-h-[90vh] overflow-y-auto">
                        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 rounded-t-3xl flex items-center justify-between z-10">
                            <h2 className="text-2xl font-bold">এন্ট্রি আপডেট করুন</h2>
                            <button
                                onClick={() => {
                                    setShowEditModal(false);
                                    setEditingEntry(null);
                                }}
                                className="text-white hover:bg-white/20 p-2 rounded-full transition-all"
                            >
                                ✕
                            </button>
                        </div>

                        <form onSubmit={handleUpdateEntry} className="p-8 space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">নাম *</label>
                                    <input
                                        type="text"
                                        value={editingEntry.name}
                                        onChange={(e) => setEditingEntry({ ...editingEntry, name: e.target.value })}
                                        className="w-full text-gray-900 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">পেশা/উপাধি</label>
                                    <input
                                        type="text"
                                        value={editingEntry.designation || ''}
                                        onChange={(e) => setEditingEntry({ ...editingEntry, designation: e.target.value })}
                                        className="w-full text-gray-900 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">যোগ্যতা</label>
                                    <input
                                        type="text"
                                        value={editingEntry.qualification || ''}
                                        onChange={(e) => setEditingEntry({ ...editingEntry, qualification: e.target.value })}
                                        className="w-full text-gray-900 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">ফোন নম্বর</label>
                                    <input
                                        type="text"
                                        value={editingEntry.phone || ''}
                                        onChange={(e) => setEditingEntry({ ...editingEntry, phone: e.target.value })}
                                        className="w-full text-gray-900 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">ইমেইল</label>
                                    <input
                                        type="email"
                                        value={editingEntry.email || ''}
                                        onChange={(e) => setEditingEntry({ ...editingEntry, email: e.target.value })}
                                        className="w-full text-gray-900 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">ঠিকানা</label>
                                    <input
                                        type="text"
                                        value={editingEntry.address || editingEntry.location || ''}
                                        onChange={(e) => setEditingEntry({ ...editingEntry, address: e.target.value })}
                                        className="w-full text-gray-900 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">বিবরণ</label>
                                <textarea
                                    value={editingEntry.description || ''}
                                    onChange={(e) => setEditingEntry({ ...editingEntry, description: e.target.value })}
                                    className="w-full text-gray-900 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 resize-none"
                                    rows="3"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">স্ট্যাটাস</label>
                                <select
                                    value={editingEntry.status}
                                    onChange={(e) => setEditingEntry({ ...editingEntry, status: e.target.value })}
                                    className="w-full text-gray-900 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="active">একটিভ</option>
                                    <option value="inactive">সাসপেন্ড</option>
                                </select>
                            </div>

                            <div className="flex gap-3 pt-4">
                                <button
                                    type="submit"
                                    className="flex-1 bg-[#0F3A47] text-white px-8 py-3.5 rounded-xl hover:bg-[#0D3140] transition-all font-semibold shadow-lg"
                                >
                                    ✓ আপডেট করুন
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowEditModal(false);
                                        setEditingEntry(null);
                                    }}
                                    className="flex-1 bg-gray-100 text-gray-700 px-8 py-3.5 rounded-xl hover:bg-gray-200 transition-all font-semibold"
                                >
                                    ✕ বাতিল করুন
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AllEntriesPage;
