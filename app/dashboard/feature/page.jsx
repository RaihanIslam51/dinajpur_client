'use client';
import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';

const FeaturedPage = () => {
    const [featured, setFeatured] = useState([]);
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [editingFeatured, setEditingFeatured] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
        subtitle: '',
        description: '',
        link: '',
        image: null
    });
    const [imagePreview, setImagePreview] = useState(null);

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://saidpur1server.vercel.app';

    const fetchFeatured = async () => {
        try {
            setLoading(true);
            console.log('Fetching featured from:', apiBaseUrl);
            const response = await fetch(apiBaseUrl + '/api/featured');
            if (response.ok) {
                const data = await response.json();
                if (data.success) {
                    setFeatured(data.data || []);
                }
            }
        } catch (error) {
            console.error('Error fetching featured:', error);
            Swal.fire('ত্রুটি!', 'ফিচার লোড করতে সমস্যা হয়েছে!', 'error');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchFeatured();
    }, []);

    const handleImageChange = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                Swal.fire('ত্রুটি!', 'ছবির সাইজ ৫MB এর বেশি হতে পারবে না!', 'error');
                return;
            }
            setFormData({ ...formData, image: file });
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const uploadImageToImageBB = async (imageFile) => {
        const formData = new FormData();
        formData.append('image', imageFile);

        try {
            const response = await fetch(
                'https://api.imgbb.com/1/upload?key=d62bb6fc6a1368232fc9efdb9d473807',
                {
                    method: 'POST',
                    body: formData,
                }
            );
            const data = await response.json();
            if (data.success) {
                return data.data.url;
            } else {
                throw new Error('Image upload failed');
            }
        } catch (error) {
            console.error('Error uploading image:', error);
            throw error;
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!formData.title.trim()) {
            Swal.fire('ত্রুটি!', 'শিরোনাম আবশ্যক!', 'error');
            return;
        }

        if (!editingFeatured && !formData.image) {
            Swal.fire('ত্রুটি!', 'ছবি আবশ্যক!', 'error');
            return;
        }

        setUploading(true);
        try {
            let imageUrl = editingFeatured?.imageUrl;

            if (formData.image) {
                imageUrl = await uploadImageToImageBB(formData.image);
            }

            const featuredData = {
                title: formData.title,
                subtitle: formData.subtitle,
                description: formData.description,
                link: formData.link,
                imageUrl: imageUrl,
                status: editingFeatured?.status || 'active'
            };

            let response;
            if (editingFeatured) {
                response = await fetch(apiBaseUrl + '/api/featured/' + editingFeatured._id, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(featuredData),
                });
            } else {
                response = await fetch(apiBaseUrl + '/api/featured', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(featuredData),
                });
            }

            if (response.ok) {
                Swal.fire('সফল!', editingFeatured ? 'ফিচার আপডেট করা হয়েছে!' : 'ফিচার যোগ করা হয়েছে!', 'success');
                setFormData({ title: '', subtitle: '', description: '', link: '', image: null });
                setImagePreview(null);
                setEditingFeatured(null);
                fetchFeatured();
            } else {
                Swal.fire('ব্যর্থ!', 'ফিচার সেভ করতে ব্যর্থ হয়েছে!', 'error');
            }
        } catch (error) {
            console.error('Error saving featured:', error);
            Swal.fire('ব্যর্থ!', 'ফিচার সেভ করতে ব্যর্থ হয়েছে!', 'error');
        } finally {
            setUploading(false);
        }
    };

    const handleEdit = (item) => {
        setEditingFeatured(item);
        setFormData({
            title: item.title,
            subtitle: item.subtitle || '',
            description: item.description || '',
            link: item.link || '',
            image: null
        });
        setImagePreview(item.imageUrl);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleCancelEdit = () => {
        setEditingFeatured(null);
        setFormData({ title: '', subtitle: '', description: '', link: '', image: null });
        setImagePreview(null);
    };

    const handleToggleStatus = async (itemId, currentStatus) => {
        const newStatus = currentStatus === 'active' ? 'suspended' : 'active';
        const actionText = newStatus === 'active' ? 'একটিভ' : 'সাসপেন্ড';

        const result = await Swal.fire({
            title: actionText + ' করবেন?',
            text: 'আপনি কি এই ফিচারটি ' + actionText + ' করতে চান?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'হ্যাঁ, ' + actionText + ' করুন',
            cancelButtonText: 'বাতিল'
        });

        if (result.isConfirmed) {
            try {
                const response = await fetch(apiBaseUrl + '/api/featured/' + itemId, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ status: newStatus }),
                });
                
                if (response.ok) {
                    Swal.fire('সফল!', 'ফিচার ' + actionText + ' করা হয়েছে!', 'success');
                    fetchFeatured();
                } else {
                    Swal.fire('ব্যর্থ!', actionText + ' করতে ব্যর্থ হয়েছে!', 'error');
                }
            } catch (error) {
                console.error('Error toggling status:', error);
                Swal.fire('ব্যর্থ!', actionText + ' করতে ব্যর্থ হয়েছে!', 'error');
            }
        }
    };

    const handleDelete = async (itemId) => {
        const result = await Swal.fire({
            title: 'ডিলিট করবেন?',
            text: 'আপনি কি এই ফিচারটি ডিলিট করতে চান?',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'হ্যাঁ, ডিলিট করুন',
            cancelButtonText: 'বাতিল'
        });

        if (result.isConfirmed) {
            try {
                const response = await fetch(apiBaseUrl + '/api/featured/' + itemId, {
                    method: 'DELETE',
                });
                if (response.ok) {
                    Swal.fire('ডিলিট!', 'ফিচার ডিলিট করা হয়েছে!', 'success');
                    fetchFeatured();
                } else {
                    Swal.fire('ব্যর্থ!', 'ডিলিট করতে ব্যর্থ হয়েছে!', 'error');
                }
            } catch (error) {
                console.error('Error deleting featured:', error);
                Swal.fire('ব্যর্থ!', 'ডিলিট করতে ব্যর্থ হয়েছে!', 'error');
            }
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 sm:p-6 lg:p-8">
            {/* Page Header */}
            <div className="mb-8">
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">ফিচার ম্যানেজমেন্ট</h1>
                <p className="text-gray-600">ফিচার যোগ, সম্পাদনা এবং পরিচালনা করুন</p>
            </div>

            {/* Add/Edit Form */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sm:p-8 mb-8">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-[#0F3A47] rounded-lg flex items-center justify-center">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"></path>
                        </svg>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">
                        {editingFeatured ? 'ফিচার আপডেট করুন' : 'নতুন ফিচার যোগ করুন'}
                    </h2>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="block text-sm font-semibold text-gray-700">
                                শিরোনাম <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                className="w-full text-gray-900 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-all"
                                placeholder="ফিচারের শিরোনাম লিখুন"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="block text-sm font-semibold text-gray-700">সাবটাইটেল</label>
                            <input
                                type="text"
                                value={formData.subtitle}
                                onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                                className="w-full text-gray-900 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-all"
                                placeholder="সাবটাইটেল লিখুন (ঐচ্ছিক)"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="block text-sm font-semibold text-gray-700">বিবরণ</label>
                            <textarea
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                className="w-full text-gray-900 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-all resize-none"
                                placeholder="বিস্তারিত বিবরণ লিখুন (ঐচ্ছিক)"
                                rows="3"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="block text-sm font-semibold text-gray-700">লিঙ্ক</label>
                            <input
                                type="url"
                                value={formData.link}
                                onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                                className="w-full text-gray-900 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-all"
                                placeholder="লিঙ্ক যোগ করুন (ঐচ্ছিক)"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">
                            ফিচার ছবি {!editingFeatured && <span className="text-red-500">*</span>}
                            <span className="text-xs text-gray-500 font-normal ml-2">(সর্বোচ্চ ৫MB)</span>
                        </label>
                        <div className="relative">
                            <input
                                id="imageUpload"
                                type="file"
                                accept="image/*"
                                onChange={handleImageChange}
                                className="hidden"
                            />
                            <label
                                htmlFor="imageUpload"
                                className="flex items-center justify-center gap-3 w-full px-4 py-8 border-2 border-dashed border-gray-300 rounded-xl hover:border-[#0F3A47] hover:bg-gray-50 transition-all cursor-pointer group"
                            >
                                <div className="text-center">
                                    <div className="w-16 h-16 mx-auto mb-3 bg-gradient-to-br from-[#0F3A47] to-[#1a5a6b] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
                                        </svg>
                                    </div>
                                    <p className="text-gray-700 font-semibold mb-1">ছবি আপলোড করুন</p>
                                    <p className="text-gray-500 text-sm">ক্লিক করুন অথবা ড্র্যাগ করুন</p>
                                </div>
                            </label>
                        </div>
                        {imagePreview && (
                            <div className="mt-4 p-4 bg-gray-50 rounded-xl border border-gray-200">
                                <p className="text-sm font-semibold text-gray-700 mb-3">ইমেজ প্রিভিউ:</p>
                                <div className="relative rounded-lg overflow-hidden shadow-md">
                                    <img 
                                        src={imagePreview} 
                                        alt="Preview" 
                                        className="w-full h-64 object-cover" 
                                    />
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 pt-4">
                        <button
                            type="submit"
                            disabled={uploading}
                            className="flex-1 bg-[#0F3A47] text-white px-8 py-3.5 rounded-xl hover:bg-[#0D3140] transition-all disabled:opacity-50 disabled:cursor-not-allowed font-semibold shadow-lg hover:shadow-xl"
                        >
                            {uploading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    প্রসেসিং...
                                </span>
                            ) : editingFeatured ? '✓ আপডেট করুন' : '+ ফিচার যোগ করুন'}
                        </button>
                        {editingFeatured && (
                            <button
                                type="button"
                                onClick={handleCancelEdit}
                                className="flex-1 bg-gray-100 text-gray-700 px-8 py-3.5 rounded-xl hover:bg-gray-200 transition-all font-semibold"
                            >
                                ✕ বাতিল করুন
                            </button>
                        )}
                    </div>
                </form>
            </div>

            {/* Featured List */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-[#0F3A47] to-[#1a5a6b] rounded-lg flex items-center justify-center">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"></path>
                            </svg>
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900">সকল ফিচার</h2>
                    </div>
                    <div className="flex items-center gap-2 bg-gradient-to-r from-[#0F3A47] to-[#1a5a6b] text-white px-5 py-2 rounded-full shadow-md">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"></path>
                        </svg>
                        <span className="text-sm font-semibold">মোট: {featured.length}</span>
                    </div>
                </div>

                {loading ? (
                    <div className="flex items-center justify-center py-20">
                        <div className="text-center">
                            <div className="relative w-16 h-16 mx-auto mb-6">
                                <div className="absolute top-0 left-0 w-full h-full border-4 border-gray-200 rounded-full"></div>
                                <div className="absolute top-0 left-0 w-full h-full border-4 border-[#0F3A47] rounded-full animate-spin border-t-transparent"></div>
                            </div>
                            <p className="text-gray-600 font-medium">লোড হচ্ছে...</p>
                        </div>
                    </div>
                ) : featured.length === 0 ? (
                    <div className="text-center py-20">
                        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"></path>
                            </svg>
                        </div>
                        <p className="text-gray-700 text-xl font-semibold mb-2">কোন ফিচার পাওয়া যায়নি</p>
                        <p className="text-gray-500">উপরের ফর্ম থেকে নতুন ফিচার যোগ করুন</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                        {featured.map((item) => (
                            <div key={item._id} className="group bg-white border-2 border-gray-100 rounded-2xl overflow-hidden hover:shadow-xl hover:border-[#0F3A47] transition-all duration-300">
                                <div className="relative h-52 bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
                                    <img 
                                        src={item.imageUrl} 
                                        alt={item.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                    <div className="absolute top-3 right-3">
                                        <span className={'px-3 py-1.5 rounded-full text-xs font-bold shadow-lg ' + (
                                            item.status === 'active' 
                                                ? 'bg-green-500 text-white' 
                                                : 'bg-red-500 text-white'
                                        )}>
                                            {item.status === 'active' ? '✓ একটিভ' : '✕ সাসপেন্ড'}
                                        </span>
                                    </div>
                                </div>
                                <div className="p-5">
                                    <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#0F3A47] transition-colors">{item.title}</h3>
                                    {item.subtitle && (
                                        <p className="text-sm text-gray-600 mb-2 line-clamp-1">{item.subtitle}</p>
                                    )}
                                    {item.description && (
                                        <p className="text-sm text-gray-500 mb-4 line-clamp-2">{item.description}</p>
                                    )}
                                    <div className="flex items-center gap-2 text-xs text-gray-500 mb-5 pb-4 border-b border-gray-100">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                                        </svg>
                                        <span>{new Date(item.createdAt).toLocaleDateString('bn-BD')}</span>
                                    </div>
                                    <div className="space-y-2">
                                        <button
                                            onClick={() => handleEdit(item)}
                                            className="w-full bg-blue-500 text-white px-4 py-2.5 rounded-xl hover:bg-blue-600 transition-colors font-semibold text-sm shadow-md hover:shadow-lg"
                                        >
                                            ✏️ আপডেট করুন
                                        </button>
                                        <button
                                            onClick={() => handleToggleStatus(item._id, item.status)}
                                            className={'w-full px-4 py-2.5 rounded-xl transition-all font-semibold text-sm shadow-md hover:shadow-lg ' + (
                                                item.status === 'active'
                                                    ? 'bg-orange-500 text-white hover:bg-orange-600'
                                                    : 'bg-green-500 text-white hover:bg-green-600'
                                            )}
                                        >
                                            {item.status === 'active' ? '⏸ সাসপেন্ড করুন' : '▶ একটিভ করুন'}
                                        </button>
                                        <button
                                            onClick={() => handleDelete(item._id)}
                                            className="w-full bg-red-500 text-white px-4 py-2.5 rounded-xl hover:bg-red-600 transition-colors font-semibold text-sm shadow-md hover:shadow-lg"
                                        >
                                            🗑️ ডিলিট করুন
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default FeaturedPage;