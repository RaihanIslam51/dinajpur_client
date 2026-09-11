'use client';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Swal from 'sweetalert2';

const ProfilePage = () => {
    const [user, setUser] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        gender: '',
        occupation: '',
        profilePic: null
    });
    const [previewImage, setPreviewImage] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isUploadingImage, setIsUploadingImage] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            const userData = JSON.parse(storedUser);
            setUser(userData);
            setFormData({
                name: userData.name || '',
                phone: userData.phone || '',
                gender: userData.gender || '',
                occupation: userData.occupation || '',
                profilePic: null
            });
            if (userData.profilePic) {
                setPreviewImage(userData.profilePic);
            }
        } else {
            router.push('/auth/login');
        }
    }, [router]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (file) {
            setIsUploadingImage(true);
            setFormData(prev => ({
                ...prev,
                profilePic: file
            }));

            // Upload to ImageBB
            const formDataImg = new FormData();
            formDataImg.append('image', file);
            formDataImg.append('key', 'd62bb6fc6a1368232fc9efdb9d473807');

            try {
                const response = await fetch('https://api.imgbb.com/1/upload', {
                    method: 'POST',
                    body: formDataImg,
                });
                const result = await response.json();
                if (result.success) {
                    setPreviewImage(result.data.display_url);
                    setFormData(prev => ({
                        ...prev,
                        profilePic: result.data.display_url
                    }));
                } else {
                    console.error('Image upload failed');
                    Swal.fire({
                        icon: 'error',
                        title: 'ত্রুটি!',
                        text: 'ছবি আপলোড ব্যর্থ হয়েছে।',
                        confirmButtonText: 'ঠিক আছে'
                    });
                }
            } catch (error) {
                console.error('Error uploading image:', error);
                Swal.fire({
                    icon: 'error',
                    title: 'ত্রুটি!',
                    text: 'ছবি আপলোডে ত্রুটি ঘটেছে।',
                    confirmButtonText: 'ঠিক আছে'
                });
            } finally {
                setIsUploadingImage(false);
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/posts/${user._id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: formData.name,
                    phone: formData.phone,
                    gender: formData.gender,
                    occupation: formData.occupation,
                    profilePic: formData.profilePic,
                    updatedAt: new Date(),
                }),
            });

            if (response.ok) {
                const result = await response.json();
                localStorage.setItem('user', JSON.stringify({ ...user, ...formData, profilePic: previewImage }));
                Swal.fire({
                    icon: 'success',
                    title: 'সফল!',
                    text: 'প্রোফাইল আপডেট হয়েছে।',
                    confirmButtonText: 'ঠিক আছে'
                });
            } else {
                Swal.fire({
                    icon: 'error',
                    title: 'ত্রুটি!',
                    text: 'প্রোফাইল আপডেট ব্যর্থ।',
                    confirmButtonText: 'ঠিক আছে'
                });
            }
        } catch (error) {
            Swal.fire({
                icon: 'error',
                title: 'ত্রুটি!',
                text: 'একটি ত্রুটি ঘটেছে।',
                confirmButtonText: 'ঠিক আছে'
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleLogout = async () => {
        const result = await Swal.fire({
            title: 'আপনি কি লগ আউট করতে চান?',
            text: 'আপনাকে লগইন পেজে নিয়ে যাওয়া হবে।',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'হ্যাঁ, লগ আউট করুন',
            cancelButtonText: 'বাতিল'
        });

        if (result.isConfirmed) {
            localStorage.removeItem('user');
            window.location.href = '/';
        }
    };

    const removeProfilePic = () => {
        setFormData(prev => ({
            ...prev,
            profilePic: null
        }));
        setPreviewImage(null);
    };

    if (!user) {
        return <div>Loading...</div>;
    }

    const occupations = [
        'ছাত্র',
        'চাকরিজীবী',
        'কৃষক',
        'ব্যবসায়ী',
        'শিক্ষক',
        'ডাক্তার',
        'ইঞ্জিনিয়ার',
        'অন্যান্য'
    ];

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
                    <h1 className="text-2xl font-bold text-gray-900 mb-6 text-center">প্রোফাইল</h1>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Profile Picture */}
                        <div className="flex flex-col items-center space-y-4">
                            <div className="relative">
                                <div className="w-24 h-24 rounded-full bg-gray-100 border-4 border-white shadow-lg overflow-hidden">
                                    {previewImage ? (
                                        <Image
                                            src={previewImage}
                                            alt="Profile Preview"
                                            width={96}
                                            height={96}
                                            className="w-full h-full object-cover"
                                            unoptimized={true}
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center">
                                            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                                            </svg>
                                        </div>
                                    )}
                                </div>
                                {previewImage && (
                                    <button
                                        type="button"
                                        onClick={removeProfilePic}
                                        className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
                                    >
                                        ×
                                    </button>
                                )}
                            </div>

                            <div className="relative">
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                    id="profile-pic"
                                />
                                <label
                                    htmlFor="profile-pic"
                                    className="inline-flex items-center space-x-2 px-4 py-2 bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors"
                                >
                                    {isUploadingImage ? (
                                        <svg className="animate-spin h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                    ) : (
                                        <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path>
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                        </svg>
                                    )}
                                    <span className="text-sm font-medium">
                                        {isUploadingImage ? 'আপলোড হচ্ছে...' : (previewImage ? 'ছবি পরিবর্তন করুন' : 'প্রোফাইল ছবি যোগ করুন')}
                                    </span>
                                </label>
                            </div>
                        </div>

                        {/* Name Field */}
                        <div className="space-y-2">
                            <label htmlFor="name" className="block text-sm font-semibold text-gray-700">
                                পুরো নাম *
                            </label>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                required
                                value={formData.name}
                                onChange={handleInputChange}
                                className="block w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-colors text-black"
                                placeholder="আপনার পুরো নাম"
                            />
                        </div>

                        {/* Phone Number Field */}
                        <div className="space-y-2">
                            <label htmlFor="phone" className="block text-sm font-semibold text-gray-700">
                                ফোন নম্বর *
                            </label>
                            <input
                                id="phone"
                                name="phone"
                                type="tel"
                                required
                                value={formData.phone}
                                onChange={handleInputChange}
                                className="block w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-colors text-black"
                                placeholder="+880 1XX XXX XXXX"
                            />
                        </div>

                        {/* Gender Selection */}
                        <div className="space-y-3">
                            <label className="block text-sm font-semibold text-gray-700">
                                লিঙ্গ *
                            </label>
                            <div className="flex space-x-6">
                                <label className="flex items-center space-x-2 cursor-pointer">
                                    <input
                                        type="radio"
                                        name="gender"
                                        value="male"
                                        checked={formData.gender === 'male'}
                                        onChange={handleInputChange}
                                        className="w-4 h-4 text-[#0F3A47] focus:ring-[#0F3A47] border-gray-300"
                                    />
                                    <span className="text-gray-700 font-medium">পুরুষ</span>
                                </label>
                                <label className="flex items-center space-x-2 cursor-pointer">
                                    <input
                                        type="radio"
                                        name="gender"
                                        value="female"
                                        checked={formData.gender === 'female'}
                                        onChange={handleInputChange}
                                        className="w-4 h-4 text-[#0F3A47] focus:ring-[#0F3A47] border-gray-300"
                                    />
                                    <span className="text-gray-700 font-medium">মহিলা</span>
                                </label>
                            </div>
                        </div>

                        {/* Occupation Selection */}
                        <div className="space-y-2">
                            <label htmlFor="occupation" className="block text-sm font-semibold text-gray-700">
                                পেশা *
                            </label>
                            <select
                                id="occupation"
                                name="occupation"
                                required
                                value={formData.occupation}
                                onChange={handleInputChange}
                                className="block w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-colors text-black bg-white"
                            >
                                <option value="">আপনার পেশা নির্বাচন করুন</option>
                                {occupations.map((occupation) => (
                                    <option key={occupation} value={occupation.toLowerCase()}>
                                        {occupation}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-[#0F3A47] hover:bg-[#0D3440] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0F3A47] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            {isSubmitting ? (
                                <div className="flex items-center space-x-2">
                                    <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    <span>আপডেট হচ্ছে...</span>
                                </div>
                            ) : (
                                'প্রোফাইল আপডেট করুন'
                            )}
                        </button>
                    </form>

                    {/* Logout Button */}
                    <div className="mt-6 pt-6 border-t border-gray-200">
                        <button
                            onClick={handleLogout}
                            className="w-full flex justify-center py-3 px-4 border border-red-300 rounded-lg shadow-sm text-sm font-semibold text-red-700 bg-white hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors"
                        >
                            লগ আউট
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;