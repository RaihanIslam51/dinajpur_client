'use client';
import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';

const CategoriesPage = () => {
    const [categories, setCategories] = useState([]);
    const [entries, setEntries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [activeTab, setActiveTab] = useState('categories');
    const [editingCategory, setEditingCategory] = useState(null);
    const [editingEntry, setEditingEntry] = useState(null);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [selectedSubcategory, setSelectedSubcategory] = useState('');
    
    const [categoryForm, setCategoryForm] = useState({
        name: '',
        icon: '',
        subcategories: [],
        displayIn: 'allcategory',
        status: 'active'
    });

    const [entryForm, setEntryForm] = useState({
        categoryId: '',
        categoryName: '',
        subcategoryName: '',
        name: '',
        image: null,
        designation: '',
        qualification: '',
        address: '',
        phone: '',
        email: '',
        description: '',
        status: 'active'
    });

    const [imagePreview, setImagePreview] = useState(null);
    const [categoryIconPreview, setCategoryIconPreview] = useState(null);
    const [categoryIconFile, setCategoryIconFile] = useState(null);
    const [newSubcategory, setNewSubcategory] = useState('');
    const [subcategoryIconFile, setSubcategoryIconFile] = useState(null);
    const [subcategoryIconPreview, setSubcategoryIconPreview] = useState(null);
    const [editingSubcategoryIndex, setEditingSubcategoryIndex] = useState(null);

    // Predefined categories with subcategories
    const predefinedCategories = [
        {
            name: 'ডাক্তার',
            subcategories: ['হৃদযন্ত্র বিষয়ক', 'সার্জারি বিষয়ক', 'ডেন্টিস্ট্রি', 'চর্ম ও যৌন রোগ বিষয়ক', 'ডায়াবেটিস ও হরমোন', 'নাক, কান ও গলা বিষয়ক', 'চক্ষু বিষয়ক', 'লিভার বিষয়ক', 'ইউরোলজি', 'গর্ভধারণ বিষয়ক', 'ঔষধ/খাবার', 'ল্যাপারো সার্জারি', 'কার্ডিওনিক বিষয়ক', 'কিডনি রোগ বিষয়ক', 'নিউরোলজি বিষয়ক', 'স্নায়ু রোগ বিষয়ক', 'পুষ্টি বিষয়ক', 'ক্যান্সার বিষয়ক', 'অর্থোপেডিক', 'ব্যথা বিষয়ক', 'শিশু রোগ বিষয়ক', 'ফিজিক্যাল মেডিসিন', 'ফিজিওথেরাপি', 'প্লাস্টিক সার্জারি', 'আচরণ, রক্তচাপ ইত্যাদি বিষয়ক', 'অ্যানেস্থেসিওলজি', 'পশু চিকিৎসক']
        },
        { name: 'হাসপাতাল', subcategories: [] },
        { name: 'বাস সেবা', subcategories: [] },
        {
            name: 'গাড়ি ভাড়া',
            subcategories: ['অ্যাম্বুলেন্স', 'প্রাইভেট কার', 'আন্তঃজেলা বাস', 'পিকআপ', 'ট্রাক', 'বাইসাইকেল/মোটরসাইকেল', 'স্থান ভাড়া']
        },
        { name: 'আজকের বাজার দর', subcategories: [] },
        { name: 'দর্শনীয় স্থান', subcategories: [] },
        { name: 'বাসা ভাড়া', subcategories: [] },
        {
            name: 'কেনাকাটা',
            subcategories: ['নতুন পণ্য', 'পুরাতন পণ্য']
        },
        { name: 'ফায়ার সার্ভিস', subcategories: [] },
        { name: 'রক্ত সেবা', subcategories: [] },
        {
            name: 'মিস্ত্রি সেবা',
            subcategories: ['রাজ মিস্ত্রি', 'কার্পেন্টার মিস্ত্রি', 'রং মিস্ত্রি', 'প্লাম্বিং/নলকূপ মিস্ত্রি', 'স্যানিটারি মিস্ত্রি', 'টাইলস মিস্ত্রি', 'গ্রিল মিস্ত্রি', 'পর্দা মিস্ত্রি', 'গাড়ী সার্ভিসিং', 'বাইকের মিস্ত্রি', 'WiFi টেকনিশিয়ান', 'এসি সার্ভিসিং', 'ফ্রিজ সার্ভিসিং', 'ইলেকট্রিকের মিস্ত্রি', 'ইলেকট্রিশিয়ান', 'মোবাইল সার্ভিসিং', 'কম্পিউটার সার্ভিসিং', 'CCTV সার্ভিসিং', 'টিভি সার্ভিসিং', 'অন্যান্য সার্ভিস']
        },
        {
            name: 'বিবাহ সেবা',
            subcategories: ['ক্যাটারিং সার্ভিস', 'বাবুর্চি', 'ফটোগ্রাফার', 'ইভেন্ট ম্যানেজমেন্ট', 'কমিউনিটি সেন্টার', 'ডেকোরেটর', 'লাইট, সাউন্ড', 'আলপনা শিল্পী', 'পার্লার', 'মেহদি আর্টিস্ট', 'ব্যান্ড পার্টি']
        },
        { name: 'থানা পুলিশ', subcategories: [] },
        { name: 'হোটেল', subcategories: [] },
        { name: 'রেস্টুরেন্ট', subcategories: [] },
        { name: 'পৌরসেবা', subcategories: [] },
        {
            name: 'শিক্ষা প্রতিষ্ঠান',
            subcategories: ['স্কুল', 'কলেজ', 'মাদ্রাসা', 'কোচিং সেন্টার', 'প্রশিক্ষণ কেন্দ্র']
        },
        { name: 'শিক্ষক তালিকা', subcategories: [] },
        { name: 'ডায়াগনস্টিক সেন্টার', subcategories: [] },
        { name: 'কুরিয়ার সেবা', subcategories: [] },
        { name: 'ট্রেন সেবা', subcategories: [] },
        { name: 'বিদ্যুৎ অফিস', subcategories: [] },
        { name: 'জরুরি সেবা', subcategories: [] },
        { name: 'চাকরি তথ্য', subcategories: [] },
        { name: 'উদ্যোক্তা কর্নার', subcategories: [] },
        { name: 'ফ্ল্যাট ও জমি', subcategories: [] }
    ];

    useEffect(() => {
        fetchCategories();
        fetchEntries();
    }, []);

    const fetchCategories = async () => {
        try {
            setLoading(true);
            const response = await fetch(process.env.NEXT_PUBLIC_API_BASE_URL + '/api/categories');
            if (response.ok) {
                const data = await response.json();
                if (data.success) {
                    setCategories(data.data || []);
                }
            }
        } catch (error) {
            console.error('Error fetching categories:', error);
        } finally {
            setLoading(false);
        }
    };

    const fetchEntries = async () => {
        try {
            const response = await fetch(process.env.NEXT_PUBLIC_API_BASE_URL + '/api/categories/entries/all');
            if (response.ok) {
                const data = await response.json();
                if (data.success) {
                    setEntries(data.data || []);
                }
            }
        } catch (error) {
            console.error('Error fetching entries:', error);
        }
    };

    const initializePredefinedCategories = async () => {
        const result = await Swal.fire({
            title: 'নিশ্চিত করুন',
            text: 'আপনি কি সকল পূর্ব-নির্ধারিত ক্যাটাগরি যুক্ত করতে চান?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'হ্যাঁ',
            cancelButtonText: 'না'
        });

        if (result.isConfirmed) {
            try {
                for (const cat of predefinedCategories) {
                    await fetch(process.env.NEXT_PUBLIC_API_BASE_URL + '/api/categories', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            name: cat.name,
                            icon: '',
                            subcategories: cat.subcategories,
                            displayIn: 'allcategory',
                            status: 'active'
                        }),
                    });
                }
                Swal.fire('সফল!', 'সকল ক্যাটাগরি যুক্ত করা হয়েছে!', 'success');
                fetchCategories();
            } catch (error) {
                Swal.fire('ব্যর্থ!', 'ক্যাটাগরি যুক্ত করতে ব্যর্থ হয়েছে!', 'error');
            }
        }
    };

    const handleImageChange = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                Swal.fire('ত্রুটি!', 'ছবির সাইজ ৫MB এর বেশি হতে পারবে না!', 'error');
                return;
            }
            setEntryForm({ ...entryForm, image: file });
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleCategoryIconChange = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                Swal.fire('ত্রুটি!', 'ছবির সাইজ ৫MB এর বেশি হতে পারবে না!', 'error');
                return;
            }
            setCategoryIconFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setCategoryIconPreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubcategoryIconChange = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                Swal.fire('ত্রুটি!', 'ছবির সাইজ ৫MB এর বেশি হতে পারবে না!', 'error');
                return;
            }
            setSubcategoryIconFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setSubcategoryIconPreview(reader.result);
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

    const handleCategorySubmit = async (e) => {
        e.preventDefault();

        if (!categoryForm.name.trim()) {
            Swal.fire('ত্রুটি!', 'ক্যাটাগরি নাম আবশ্যক!', 'error');
            return;
        }

        try {
            setUploading(true);
            let iconUrl = categoryForm.icon;

            // Upload icon to ImgBB if new icon selected
            if (categoryIconFile) {
                try {
                    iconUrl = await uploadImageToImageBB(categoryIconFile);
                } catch (error) {
                    Swal.fire('ত্রুটি!', 'আইকন আপলোড করতে ব্যর্থ হয়েছে!', 'error');
                    setUploading(false);
                    return;
                }
            }

            const categoryData = {
                ...categoryForm,
                icon: iconUrl
            };

            let response;
            if (editingCategory) {
                response = await fetch(process.env.NEXT_PUBLIC_API_BASE_URL + '/api/categories/' + editingCategory._id, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(categoryData),
                });
            } else {
                response = await fetch(process.env.NEXT_PUBLIC_API_BASE_URL + '/api/categories', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(categoryData),
                });
            }

            if (response.ok) {
                Swal.fire('সফল!', editingCategory ? 'ক্যাটাগরি আপডেট হয়েছে!' : 'ক্যাটাগরি যুক্ত হয়েছে!', 'success');
                setCategoryForm({ name: '', icon: '', subcategories: [], status: 'active' });
                setCategoryIconFile(null);
                setCategoryIconPreview(null);
                setEditingCategory(null);
                fetchCategories();
            } else {
                const errorData = await response.json();
                Swal.fire('ব্যর্থ!', errorData.message || 'সেভ করতে ব্যর্থ হয়েছে!', 'error');
            }
        } catch (error) {
            console.error('Error saving category:', error);
            Swal.fire('ব্যর্থ!', 'সেভ করতে ব্যর্থ হয়েছে!', 'error');
        } finally {
            setUploading(false);
        }
    };

    const handleEntrySubmit = async (e) => {
        e.preventDefault();

        if (!entryForm.categoryId) {
            Swal.fire('ত্রুটি!', 'ক্যাটাগরি নির্বাচন করুন!', 'error');
            return;
        }

        const selectedCat = categories.find(c => c._id === entryForm.categoryId);
        if (selectedCat?.subcategories?.length > 0 && !entryForm.subcategoryName) {
            Swal.fire('ত্রুটি!', 'সাবক্যাটাগরি নির্বাচন করুন!', 'error');
            return;
        }

        if (!entryForm.name.trim()) {
            Swal.fire('ত্রুটি!', 'নাম আবশ্যক!', 'error');
            return;
        }

        setUploading(true);
        try {
            let imageUrl = editingEntry?.image || '';

            if (entryForm.image) {
                imageUrl = await uploadImageToImageBB(entryForm.image);
            }

            const entryData = {
                categoryId: entryForm.categoryId,
                categoryName: entryForm.categoryName,
                subcategoryName: entryForm.subcategoryName || '',
                name: entryForm.name,
                image: imageUrl,
                designation: entryForm.designation || '',
                qualification: entryForm.qualification || '',
                address: entryForm.address || '',
                phone: entryForm.phone || '',
                email: entryForm.email || '',
                description: entryForm.description || '',
                status: entryForm.status || 'active'
            };

            let response;
            if (editingEntry) {
                response = await fetch(process.env.NEXT_PUBLIC_API_BASE_URL + '/api/categories/entries/' + editingEntry._id, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(entryData),
                });
            } else {
                response = await fetch(process.env.NEXT_PUBLIC_API_BASE_URL + '/api/categories/entries', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(entryData),
                });
            }

            if (response.ok) {
                Swal.fire('সফল!', editingEntry ? 'এন্ট্রি আপডেট হয়েছে!' : 'এন্ট্রি যুক্ত হয়েছে!', 'success');
                setEntryForm({
                    categoryId: '',
                    categoryName: '',
                    subcategoryName: '',
                    name: '',
                    image: null,
                    designation: '',
                    qualification: '',
                    address: '',
                    phone: '',
                    email: '',
                    description: '',
                    status: 'active'
                });
                setImagePreview(null);
                setEditingEntry(null);
                fetchEntries();
            } else {
                const errorData = await response.json();
                Swal.fire('ব্যর্থ!', errorData.message || 'সেভ করতে ব্যর্থ হয়েছে!', 'error');
            }
        } catch (error) {
            console.error('Error saving entry:', error);
            Swal.fire('ব্যর্থ!', 'সেভ করতে ব্যর্থ হয়েছে!', 'error');
        } finally {
            setUploading(false);
        }
    };

    const handleDeleteCategory = async (id) => {
        const result = await Swal.fire({
            title: 'ডিলিট করবেন?',
            text: 'এই ক্যাটাগরিটি ডিলিট করতে চান?',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'হ্যাঁ, ডিলিট করুন',
            cancelButtonText: 'বাতিল'
        });

        if (result.isConfirmed) {
            try {
                const response = await fetch(process.env.NEXT_PUBLIC_API_BASE_URL + '/api/categories/' + id, {
                    method: 'DELETE',
                });
                if (response.ok) {
                    Swal.fire('ডিলিট!', 'ক্যাটাগরি ডিলিট হয়েছে!', 'success');
                    fetchCategories();
                }
            } catch (error) {
                Swal.fire('ব্যর্থ!', 'ডিলিট করতে ব্যর্থ হয়েছে!', 'error');
            }
        }
    };

    const handleDeleteEntry = async (id) => {
        const result = await Swal.fire({
            title: 'ডিলিট করবেন?',
            text: 'এই এন্ট্রিটি ডিলিট করতে চান?',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'হ্যাঁ, ডিলিট করুন',
            cancelButtonText: 'বাতিল'
        });

        if (result.isConfirmed) {
            try {
                const response = await fetch(process.env.NEXT_PUBLIC_API_BASE_URL + '/api/categories/entries/' + id, {
                    method: 'DELETE',
                });
                if (response.ok) {
                    Swal.fire('ডিলিট!', 'এন্ট্রি ডিলিট হয়েছে!', 'success');
                    fetchEntries();
                }
            } catch (error) {
                Swal.fire('ব্যর্থ!', 'ডিলিট করতে ব্যর্থ হয়েছে!', 'error');
            }
        }
    };

    const addSubcategory = async () => {
        if (!newSubcategory.trim()) {
            Swal.fire('ত্রুটি!', 'সাবক্যাটাগরি নাম আবশ্যক!', 'error');
            return;
        }

        // Check for duplicate only when adding new (not editing)
        if (editingSubcategoryIndex === null) {
            const existingSubcat = categoryForm.subcategories.find(
                sub => (typeof sub === 'string' ? sub : sub.name) === newSubcategory.trim()
            );
            if (existingSubcat) {
                Swal.fire('ত্রুটি!', 'এই সাবক্যাটাগরি ইতিমধ্যে যুক্ত আছে!', 'error');
                return;
            }
        }

        try {
            let iconUrl = '';
            
            // If editing, keep existing icon if no new file selected
            if (editingSubcategoryIndex !== null) {
                const existingSub = categoryForm.subcategories[editingSubcategoryIndex];
                iconUrl = typeof existingSub === 'string' ? '' : existingSub.icon || '';
            }

            if (subcategoryIconFile) {
                Swal.fire({
                    title: 'আপলোড হচ্ছে...',
                    text: 'সাবক্যাটাগরি আইকন আপলোড হচ্ছে',
                    allowOutsideClick: false,
                    didOpen: () => {
                        Swal.showLoading();
                    }
                });
                iconUrl = await uploadImageToImageBB(subcategoryIconFile);
                Swal.close();
            }

            const subcategoryObj = {
                name: newSubcategory.trim(),
                icon: iconUrl
            };

            if (editingSubcategoryIndex !== null) {
                // Update existing subcategory
                const updatedSubcategories = [...categoryForm.subcategories];
                updatedSubcategories[editingSubcategoryIndex] = subcategoryObj;
                setCategoryForm({
                    ...categoryForm,
                    subcategories: updatedSubcategories
                });
                Swal.fire('সফল!', 'সাবক্যাটাগরি আপডেট হয়েছে!', 'success');
                setEditingSubcategoryIndex(null);
            } else {
                // Add new subcategory
                setCategoryForm({
                    ...categoryForm,
                    subcategories: [...categoryForm.subcategories, subcategoryObj]
                });
                Swal.fire('সফল!', 'সাবক্যাটাগরি যুক্ত হয়েছে!', 'success');
            }
            
            setNewSubcategory('');
            setSubcategoryIconFile(null);
            setSubcategoryIconPreview(null);
        } catch (error) {
            Swal.fire('ত্রুটি!', 'আইকন আপলোড করতে ব্যর্থ হয়েছে!', 'error');
        }
    };

    const editSubcategory = (index) => {
        const sub = categoryForm.subcategories[index];
        const subName = typeof sub === 'string' ? sub : sub.name;
        const subIcon = typeof sub === 'string' ? '' : sub.icon;
        
        setNewSubcategory(subName);
        setEditingSubcategoryIndex(index);
        
        if (subIcon) {
            setSubcategoryIconPreview(subIcon);
        }
    };

    const cancelSubcategoryEdit = () => {
        setNewSubcategory('');
        setEditingSubcategoryIndex(null);
        setSubcategoryIconFile(null);
        setSubcategoryIconPreview(null);
    };

    const removeSubcategory = (index) => {
        setCategoryForm({
            ...categoryForm,
            subcategories: categoryForm.subcategories.filter((_, i) => i !== index)
        });
    };

    const filteredEntries = entries.filter(entry => {
        if (!selectedCategory && !selectedSubcategory) return true;
        if (selectedCategory && entry.categoryId !== selectedCategory) return false;
        if (selectedSubcategory && entry.subcategoryName !== selectedSubcategory) return false;
        return true;
    });

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 sm:p-6 lg:p-8">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">ক্যাটাগরি ম্যানেজমেন্ট</h1>
                <p className="text-gray-600">ক্যাটাগরি এবং সাবক্যাটাগরি ম্যানেজ করুন</p>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-2 mb-8">
                <div className="flex gap-2">
                    <button
                        onClick={() => setActiveTab('categories')}
                        className={'flex-1 px-6 py-3 rounded-xl font-semibold transition-all ' + (
                            activeTab === 'categories'
                                ? 'bg-[#0F3A47] text-white shadow-md'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        )}
                    >
                        📂 ক্যাটাগরি
                    </button>
                    <button
                        onClick={() => setActiveTab('entries')}
                        className={'flex-1 px-6 py-3 rounded-xl font-semibold transition-all ' + (
                            activeTab === 'entries'
                                ? 'bg-[#0F3A47] text-white shadow-md'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        )}
                    >
                        📝 এন্ট্রি
                    </button>
                </div>
            </div>

            {/* Categories Tab */}
            {activeTab === 'categories' && (
                <>
                    {/* Initialize Button */}
                    {categories.length === 0 && (
                        <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-6 mb-8">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="text-lg font-bold text-blue-900 mb-2">দ্রুত শুরু করুন</h3>
                                    <p className="text-blue-700">পূর্ব-নির্ধারিত সকল ক্যাটাগরি এক ক্লিকে যুক্ত করুন</p>
                                </div>
                                <button
                                    onClick={initializePredefinedCategories}
                                    className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-all font-semibold shadow-lg"
                                >
                                    ⚡ ক্যাটাগরি ইনিশিয়ালাইজ করুন
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Category Form */}
                    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sm:p-8 mb-8">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">
                            {editingCategory ? '✏️ ক্যাটাগরি আপডেট করুন' : '➕ নতুন ক্যাটাগরি যুক্ত করুন'}
                        </h2>
                        <form onSubmit={handleCategorySubmit} className="space-y-6">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        ক্যাটাগরি নাম <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        value={categoryForm.name}
                                        onChange={(e) => setCategoryForm({ ...categoryForm, name: e.target.value })}
                                        className="w-full text-gray-900 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-all"
                                        placeholder="ক্যাটাগরির নাম লিখুন"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        আইকন/ছবি আপলোড করুন
                                    </label>
                                    
                                    {/* Professional Upload Design */}
                                    {!(categoryIconPreview || categoryForm.icon) ? (
                                        <div className="relative">
                                            <input
                                                id="categoryIconUpload"
                                                type="file"
                                                accept="image/*"
                                                onChange={handleCategoryIconChange}
                                                className="hidden"
                                            />
                                            <label
                                                htmlFor="categoryIconUpload"
                                                className="flex flex-col items-center justify-center w-full h-32 px-4 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-[#0F3A47] hover:bg-gray-50 transition-all group"
                                            >
                                                <div className="flex flex-col items-center justify-center">
                                                    <div className="w-12 h-12 mb-2 bg-gradient-to-br from-[#0F3A47] to-[#1a5a6b] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                                                        </svg>
                                                    </div>
                                                    <p className="text-sm font-semibold text-gray-700 mb-1">ক্লিক করে ছবি আপলোড করুন</p>
                                                    <p className="text-xs text-gray-500">PNG, JPG, WebP (সর্বোচ্চ 5MB)</p>
                                                </div>
                                            </label>
                                        </div>
                                    ) : (
                                        <div className="relative group">
                                            <div className="flex items-center gap-4 p-4 bg-gray-50 border-2 border-gray-200 rounded-xl">
                                                <div className="relative flex-shrink-0">
                                                    <img 
                                                        src={categoryIconPreview || categoryForm.icon} 
                                                        alt="Icon Preview" 
                                                        className="w-20 h-20 object-contain rounded-lg border-2 border-white shadow-sm"
                                                    />
                                                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 rounded-lg transition-all"></div>
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-sm font-semibold text-gray-700 truncate">ক্যাটাগরি আইকন</p>
                                                    <p className="text-xs text-gray-500 mt-1">আপলোড সম্পন্ন হয়েছে ✓</p>
                                                </div>
                                                <div className="flex gap-2">
                                                    <label
                                                        htmlFor="categoryIconUpload"
                                                        className="px-3 py-2 bg-blue-500 text-white text-sm font-medium rounded-lg hover:bg-blue-600 transition-all cursor-pointer"
                                                    >
                                                        পরিবর্তন
                                                    </label>
                                                    <input
                                                        id="categoryIconUpload"
                                                        type="file"
                                                        accept="image/*"
                                                        onChange={handleCategoryIconChange}
                                                        className="hidden"
                                                    />
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            setCategoryIconPreview(null);
                                                            setCategoryIconFile(null);
                                                            setCategoryForm({ ...categoryForm, icon: '' });
                                                        }}
                                                        className="px-3 py-2 bg-red-500 text-white text-sm font-medium rounded-lg hover:bg-red-600 transition-all"
                                                    >
                                                        মুছুন
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Display Location */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    প্রদর্শন স্থান <span className="text-red-500">*</span>
                                </label>
                                <select
                                    value={categoryForm.displayIn}
                                    onChange={(e) => setCategoryForm({ ...categoryForm, displayIn: e.target.value })}
                                    className="w-full text-gray-900 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-all"
                                    required
                                >
                                    <option value="topcategory">📌 টপ ক্যাটাগরি (প্রথম ৮টি)</option>
                                    <option value="allcategory">📂 সকল ক্যাটাগরি</option>
                                    <option value="both">🔄 উভয় স্থানে</option>
                                </select>
                                <p className="text-xs text-gray-500 mt-2">
                                    💡 টপ ক্যাটাগরি: হোম পেজের উপরে ২ সারিতে দেখাবে | সকল ক্যাটাগরি: নিচের গ্রিডে দেখাবে
                                </p>
                            </div>

                            {/* Subcategories */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    সাবক্যাটাগরি
                                    {editingSubcategoryIndex !== null && (
                                        <span className="ml-2 text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">✏️ আপডেট মোডে</span>
                                    )}
                                </label>
                                <div className="space-y-3">
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            value={newSubcategory}
                                            onChange={(e) => setNewSubcategory(e.target.value)}
                                            onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSubcategory())}
                                            className="flex-1 text-gray-900 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-all"
                                            placeholder="সাবক্যাটাগরি নাম লিখুন"
                                        />
                                        <button
                                            type="button"
                                            onClick={addSubcategory}
                                            className={"text-white px-6 py-3 rounded-xl transition-all font-semibold whitespace-nowrap " + (editingSubcategoryIndex !== null ? "bg-blue-500 hover:bg-blue-600" : "bg-green-500 hover:bg-green-600")}
                                        >
                                            {editingSubcategoryIndex !== null ? '✓ আপডেট করুন' : '➕ যুক্ত করুন'}
                                        </button>
                                        {editingSubcategoryIndex !== null && (
                                            <button
                                                type="button"
                                                onClick={cancelSubcategoryEdit}
                                                className="bg-gray-500 text-white px-6 py-3 rounded-xl hover:bg-gray-600 transition-all font-semibold whitespace-nowrap"
                                            >
                                                ✕ বাতিল
                                            </button>
                                        )}
                                    </div>
                                    <div>
                                        <label className="block text-xs text-gray-600 mb-2">সাবক্যাটাগরি আইকন (ঐচ্ছিক)</label>
                                        
                                        {/* Professional Subcategory Upload Design */}
                                        {!subcategoryIconPreview ? (
                                            <div className="relative">
                                                <input
                                                    id="subcategoryIconUpload"
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={handleSubcategoryIconChange}
                                                    className="hidden"
                                                />
                                                <label
                                                    htmlFor="subcategoryIconUpload"
                                                    className="flex items-center justify-center gap-3 w-full px-4 py-3 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-[#0F3A47] hover:bg-gray-50 transition-all group"
                                                >
                                                    <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                                                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path>
                                                        </svg>
                                                    </div>
                                                    <div className="text-left">
                                                        <p className="text-sm font-medium text-gray-700">আইকন যুক্ত করুন</p>
                                                        <p className="text-xs text-gray-500">PNG, JPG (5MB পর্যন্ত)</p>
                                                    </div>
                                                </label>
                                            </div>
                                        ) : (
                                            <div className="flex items-center gap-3 p-3 bg-green-50 border-2 border-green-200 rounded-xl">
                                                <img 
                                                    src={subcategoryIconPreview} 
                                                    alt="Subcategory Icon Preview" 
                                                    className="w-12 h-12 object-contain rounded-lg border-2 border-white shadow-sm flex-shrink-0"
                                                />
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-xs font-semibold text-gray-700">আইকন প্রস্তুত</p>
                                                    <p className="text-xs text-gray-500">আপলোড হবে সেভ করার পর</p>
                                                </div>
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setSubcategoryIconPreview(null);
                                                        setSubcategoryIconFile(null);
                                                    }}
                                                    className="px-2 py-1 bg-red-500 text-white text-xs font-medium rounded-lg hover:bg-red-600 transition-all flex-shrink-0"
                                                >
                                                    ✕ মুছুন
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <div className="flex flex-wrap gap-2 mt-4">
                                    {categoryForm.subcategories.map((sub, index) => {
                                        const subName = typeof sub === 'string' ? sub : sub.name;
                                        const subIcon = typeof sub === 'string' ? null : sub.icon;
                                        const isEditing = editingSubcategoryIndex === index;
                                        return (
                                            <div key={index} className={"border-2 text-blue-800 px-3 py-2 rounded-lg flex items-center gap-2 " + (isEditing ? "bg-yellow-50 border-yellow-400" : "bg-blue-50 border-blue-200")}>
                                                {subIcon && (
                                                    <img src={subIcon} alt={subName} className="w-6 h-6 object-contain" />
                                                )}
                                                <span className="font-medium">{subName}</span>
                                                <button
                                                    type="button"
                                                    onClick={() => editSubcategory(index)}
                                                    className="text-blue-600 hover:text-blue-800 font-bold ml-1"
                                                    title="এডিট করুন"
                                                >
                                                    ✏️
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => removeSubcategory(index)}
                                                    className="text-red-600 hover:text-red-800 font-bold"
                                                    title="ডিলিট করুন"
                                                >
                                                    ✕
                                                </button>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            <div className="flex gap-3 pt-4">
                                <button
                                    type="submit"
                                    disabled={uploading}
                                    className="flex-1 bg-[#0F3A47] text-white px-8 py-3.5 rounded-xl hover:bg-[#0D3140] transition-all font-semibold shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {uploading ? '⏳ আপলোড হচ্ছে...' : (editingCategory ? '✓ আপডেট করুন' : '+ ক্যাটাগরি যুক্ত করুন')}
                                </button>
                                {editingCategory && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setEditingCategory(null);
                                            setCategoryForm({ name: '', icon: '', subcategories: [], displayIn: 'allcategory', status: 'active' });
                                            setCategoryIconFile(null);
                                            setCategoryIconPreview(null);
                                        }}
                                        className="flex-1 bg-gray-100 text-gray-700 px-8 py-3.5 rounded-xl hover:bg-gray-200 transition-all font-semibold"
                                    >
                                        ✕ বাতিল করুন
                                    </button>
                                )}
                            </div>
                        </form>
                    </div>

                    {/* Categories List */}
                    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sm:p-8">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">📋 সকল ক্যাটাগরি</h2>
                        {loading ? (
                            <div className="text-center py-20">
                                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0F3A47] mx-auto"></div>
                            </div>
                        ) : categories.length === 0 ? (
                            <div className="text-center py-20 text-gray-500">কোন ক্যাটাগরি পাওয়া যায়নি</div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {categories.map((category) => (
                                    <div key={category._id} className="border-2 border-gray-100 rounded-xl p-5 hover:shadow-lg transition-all">
                                        <div className="flex items-start justify-between mb-3">
                                            <div className="flex items-center gap-3">
                                                {category.icon && (
                                                    <img 
                                                        src={category.icon} 
                                                        alt={category.name} 
                                                        className="w-10 h-10 object-contain"
                                                    />
                                                )}
                                                <div>
                                                    <h3 className="text-lg font-bold text-gray-900">{category.name}</h3>
                                                    <div className="flex gap-2 mt-1">
                                                        {category.displayIn === 'topcategory' && (
                                                            <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full font-medium">📌 টপ</span>
                                                        )}
                                                        {category.displayIn === 'allcategory' && (
                                                            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-medium">📂 সকল</span>
                                                        )}
                                                        {category.displayIn === 'both' && (
                                                            <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full font-medium">🔄 উভয়</span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                            <span className={'px-3 py-1 rounded-full text-xs font-bold ' + (
                                                category.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                            )}>
                                                {category.status === 'active' ? '✓ একটিভ' : '✕ সাসপেন্ড'}
                                            </span>
                                        </div>
                                        {category.subcategories && category.subcategories.length > 0 && (
                                            <div className="mb-4">
                                                <p className="text-xs text-gray-500 mb-2">সাবক্যাটাগরি: {category.subcategories.length}টি</p>
                                                <div className="flex flex-wrap gap-1">
                                                    {category.subcategories.slice(0, 3).map((sub, idx) => {
                                                        const subName = typeof sub === 'string' ? sub : sub.name;
                                                        const subIcon = typeof sub === 'string' ? null : sub.icon;
                                                        return (
                                                            <span key={idx} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded flex items-center gap-1">
                                                                {subIcon && <img src={subIcon} alt={subName} className="w-4 h-4 object-contain" />}
                                                                {subName}
                                                            </span>
                                                        );
                                                    })}
                                                    {category.subcategories.length > 3 && (
                                                        <span className="text-xs text-gray-500">+{category.subcategories.length - 3} আরও</span>
                                                    )}
                                                </div>
                                            </div>
                                        )}
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => {
                                                    setEditingCategory(category);
                                                    setCategoryForm({
                                                        name: category.name,
                                                        icon: category.icon || '',
                                                        subcategories: category.subcategories || [],
                                                        displayIn: category.displayIn || 'allcategory',
                                                        status: category.status
                                                    });
                                                    window.scrollTo({ top: 0, behavior: 'smooth' });
                                                }}
                                                className="flex-1 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-all text-sm font-semibold"
                                            >
                                                ✏️ এডিট
                                            </button>
                                            <button
                                                onClick={() => handleDeleteCategory(category._id)}
                                                className="flex-1 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-all text-sm font-semibold"
                                            >
                                                🗑️ ডিলিট
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </>
            )}

            {/* Entries Tab */}
            {activeTab === 'entries' && (
                <>
                    {/* Entry Form */}
                    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sm:p-8 mb-8">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">
                            {editingEntry ? '✏️ এন্ট্রি আপডেট করুন' : '➕ নতুন এন্ট্রি যুক্ত করুন'}
                        </h2>
                        <form onSubmit={handleEntrySubmit} className="space-y-6">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        ক্যাটাগরি <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        value={entryForm.categoryId}
                                        onChange={(e) => {
                                            const selectedCat = categories.find(c => c._id === e.target.value);
                                            setEntryForm({
                                                ...entryForm,
                                                categoryId: e.target.value,
                                                categoryName: selectedCat?.name || '',
                                                subcategoryName: ''
                                            });
                                        }}
                                        className="w-full text-gray-900 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-all"
                                    >
                                        <option value="">ক্যাটাগরি নির্বাচন করুন</option>
                                        {categories.filter(c => c.status === 'active').map(cat => (
                                            <option key={cat._id} value={cat._id}>{cat.name}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        সাবক্যাটাগরি {entryForm.categoryId && categories.find(c => c._id === entryForm.categoryId)?.subcategories?.length > 0 && <span className="text-red-500">*</span>}
                                    </label>
                                    {!entryForm.categoryId ? (
                                        <div className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl bg-gray-50 text-gray-500 flex items-center">
                                            প্রথমে ক্যাটাগরি নির্বাচন করুন
                                        </div>
                                    ) : categories.find(c => c._id === entryForm.categoryId)?.subcategories?.length === 0 ? (
                                        <div className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl bg-gray-50 text-gray-500 flex items-center">
                                            এই ক্যাটাগরিতে কোন সাবক্যাটাগরি নেই
                                        </div>
                                    ) : (
                                        <select
                                            value={entryForm.subcategoryName}
                                            onChange={(e) => setEntryForm({ ...entryForm, subcategoryName: e.target.value })}
                                            className="w-full text-gray-900 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-all"
                                        >
                                            <option value="">সাবক্যাটাগরি নির্বাচন করুন</option>
                                            {categories.find(c => c._id === entryForm.categoryId)?.subcategories?.map((sub, idx) => {
                                                const subName = typeof sub === 'string' ? sub : sub.name;
                                                return (
                                                    <option key={idx} value={subName}>{subName}</option>
                                                );
                                            })}
                                        </select>
                                    )}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        নাম <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        value={entryForm.name}
                                        onChange={(e) => setEntryForm({ ...entryForm, name: e.target.value })}
                                        className="w-full text-gray-900 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-all"
                                        placeholder="নাম লিখুন"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">পদবী/উপাধি</label>
                                    <input
                                        type="text"
                                        value={entryForm.designation}
                                        onChange={(e) => setEntryForm({ ...entryForm, designation: e.target.value })}
                                        className="w-full text-gray-900 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-all"
                                        placeholder="পদবী লিখুন"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">যোগ্যতা</label>
                                    <input
                                        type="text"
                                        value={entryForm.qualification}
                                        onChange={(e) => setEntryForm({ ...entryForm, qualification: e.target.value })}
                                        className="w-full text-gray-900 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-all"
                                        placeholder="যোগ্যতা লিখুন"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">ফোন নম্বর</label>
                                    <input
                                        type="tel"
                                        value={entryForm.phone}
                                        onChange={(e) => setEntryForm({ ...entryForm, phone: e.target.value })}
                                        className="w-full text-gray-900 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-all"
                                        placeholder="ফোন নম্বর"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">ইমেইল</label>
                                    <input
                                        type="email"
                                        value={entryForm.email}
                                        onChange={(e) => setEntryForm({ ...entryForm, email: e.target.value })}
                                        className="w-full text-gray-900 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-all"
                                        placeholder="ইমেইল"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">ঠিকানা</label>
                                    <input
                                        type="text"
                                        value={entryForm.address}
                                        onChange={(e) => setEntryForm({ ...entryForm, address: e.target.value })}
                                        className="w-full text-gray-900 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-all"
                                        placeholder="ঠিকানা"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">বিবরণ</label>
                                <textarea
                                    value={entryForm.description}
                                    onChange={(e) => setEntryForm({ ...entryForm, description: e.target.value })}
                                    className="w-full text-gray-900 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-all resize-none"
                                    placeholder="বিস্তারিত বিবরণ"
                                    rows="3"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">ছবি</label>
                                <input
                                    id="entryImageUpload"
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    className="hidden"
                                />
                                <label
                                    htmlFor="entryImageUpload"
                                    className="flex items-center justify-center gap-3 w-full px-4 py-8 border-2 border-dashed border-gray-300 rounded-xl hover:border-[#0F3A47] hover:bg-gray-50 transition-all cursor-pointer group"
                                >
                                    <div className="text-center">
                                        <div className="w-16 h-16 mx-auto mb-3 bg-gradient-to-br from-[#0F3A47] to-[#1a5a6b] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
                                            </svg>
                                        </div>
                                        <p className="text-gray-700 font-semibold mb-1">ছবি আপলোড করুন</p>
                                        <p className="text-gray-500 text-sm">ক্লিক করুন (সর্বোচ্চ ৫MB)</p>
                                    </div>
                                </label>
                                {imagePreview && (
                                    <div className="mt-4 p-4 bg-gray-50 rounded-xl border border-gray-200">
                                        <p className="text-sm font-semibold text-gray-700 mb-3">ইমেজ প্রিভিউ:</p>
                                        <img src={imagePreview} alt="Preview" className="w-full h-64 object-cover rounded-lg" />
                                    </div>
                                )}
                            </div>

                            <div className="flex gap-3 pt-4">
                                <button
                                    type="submit"
                                    disabled={uploading}
                                    className="flex-1 bg-[#0F3A47] text-white px-8 py-3.5 rounded-xl hover:bg-[#0D3140] transition-all disabled:opacity-50 font-semibold shadow-lg"
                                >
                                    {uploading ? 'প্রসেসিং...' : editingEntry ? '✓ আপডেট করুন' : '+ এন্ট্রি যুক্ত করুন'}
                                </button>
                                {editingEntry && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setEditingEntry(null);
                                            setEntryForm({
                                                categoryId: '',
                                                categoryName: '',
                                                subcategoryName: '',
                                                name: '',
                                                image: null,
                                                designation: '',
                                                qualification: '',
                                                address: '',
                                                phone: '',
                                                email: '',
                                                description: '',
                                                status: 'active'
                                            });
                                            setImagePreview(null);
                                        }}
                                        className="flex-1 bg-gray-100 text-gray-700 px-8 py-3.5 rounded-xl hover:bg-gray-200 transition-all font-semibold"
                                    >
                                        ✕ বাতিল করুন
                                    </button>
                                )}
                            </div>
                        </form>
                    </div>

                    {/* Filters */}
                    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 mb-8">
                        <h3 className="text-lg font-bold text-gray-900 mb-4">🔍 ফিল্টার</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <select
                                value={selectedCategory || ''}
                                onChange={(e) => {
                                    setSelectedCategory(e.target.value);
                                    setSelectedSubcategory('');
                                }}
                                className="w-full text-gray-900 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-all"
                            >
                                <option value="">সকল ক্যাটাগরি</option>
                                {categories.map(cat => (
                                    <option key={cat._id} value={cat._id}>{cat.name}</option>
                                ))}
                            </select>
                            <select
                                value={selectedSubcategory}
                                onChange={(e) => setSelectedSubcategory(e.target.value)}
                                className="w-full text-gray-900 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-all"
                                disabled={!selectedCategory}
                            >
                                <option value="">সকল সাবক্যাটাগরি</option>
                                {selectedCategory && categories.find(c => c._id === selectedCategory)?.subcategories?.map((sub, idx) => {
                                    const subName = typeof sub === 'string' ? sub : sub.name;
                                    return (
                                        <option key={idx} value={subName}>{subName}</option>
                                    );
                                })}
                            </select>
                        </div>
                    </div>

                    {/* Entries List */}
                    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sm:p-8">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold text-gray-900">📝 সকল এন্ট্রি</h2>
                            <span className="bg-[#0F3A47] text-white px-4 py-2 rounded-full text-sm font-bold">
                                মোট: {filteredEntries.length}
                            </span>
                        </div>
                        {filteredEntries.length === 0 ? (
                            <div className="text-center py-20 text-gray-500">কোন এন্ট্রি পাওয়া যায়নি</div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                                {filteredEntries.map((entry) => (
                                    <div key={entry._id} className="border-2 border-gray-100 rounded-xl overflow-hidden hover:shadow-xl transition-all">
                                        {entry.image && (
                                            <div className="h-48 bg-gray-200">
                                                <img src={entry.image} alt={entry.name} className="w-full h-full object-cover" />
                                            </div>
                                        )}
                                        <div className="p-5">
                                            <div className="flex items-start justify-between mb-3">
                                                <div>
                                                    <h3 className="text-lg font-bold text-gray-900">{entry.name}</h3>
                                                    {entry.designation && (
                                                        <p className="text-sm text-gray-600">{entry.designation}</p>
                                                    )}
                                                </div>
                                                <span className={'px-3 py-1 rounded-full text-xs font-bold ' + (
                                                    entry.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                                )}>
                                                    {entry.status === 'active' ? '✓' : '✕'}
                                                </span>
                                            </div>
                                            <div className="space-y-1 mb-4 text-sm">
                                                <p className="text-gray-600">
                                                    <span className="font-semibold">ক্যাটাগরি:</span> {entry.categoryName}
                                                </p>
                                                <p className="text-gray-600">
                                                    <span className="font-semibold">সাবক্যাটাগরি:</span> {entry.subcategoryName}
                                                </p>
                                                {entry.qualification && (
                                                    <p className="text-gray-600">
                                                        <span className="font-semibold">যোগ্যতা:</span> {entry.qualification}
                                                    </p>
                                                )}
                                                {entry.phone && (
                                                    <p className="text-gray-600">
                                                        <span className="font-semibold">ফোন:</span> {entry.phone}
                                                    </p>
                                                )}
                                                {entry.address && (
                                                    <p className="text-gray-600 line-clamp-2">
                                                        <span className="font-semibold">ঠিকানা:</span> {entry.address}
                                                    </p>
                                                )}
                                            </div>
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => {
                                                        setEditingEntry(entry);
                                                        setEntryForm({
                                                            categoryId: entry.categoryId,
                                                            categoryName: entry.categoryName,
                                                            subcategoryName: entry.subcategoryName,
                                                            name: entry.name,
                                                            image: null,
                                                            designation: entry.designation || '',
                                                            qualification: entry.qualification || '',
                                                            address: entry.address || '',
                                                            phone: entry.phone || '',
                                                            email: entry.email || '',
                                                            description: entry.description || '',
                                                            status: entry.status
                                                        });
                                                        setImagePreview(entry.image);
                                                        window.scrollTo({ top: 0, behavior: 'smooth' });
                                                    }}
                                                    className="flex-1 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-all text-sm font-semibold"
                                                >
                                                    ✏️ এডিট
                                                </button>
                                                <button
                                                    onClick={() => handleDeleteEntry(entry._id)}
                                                    className="flex-1 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-all text-sm font-semibold"
                                                >
                                                    🗑️ ডিলিট
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </>
            )}
        </div>
    );
};

export default CategoriesPage;