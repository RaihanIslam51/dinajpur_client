'use client';
import React, { useState, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Swal from 'sweetalert2';

// Icon Components
const UserIcon = () => (
    <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
    </svg>
);

const PhoneIcon = () => (
    <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
    </svg>
);

const WorkIcon = () => (
    <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m8 0V8a2 2 0 01-2 2H8a2 2 0 01-2-2V6m8 0H8m0 0V4"></path>
    </svg>
);

const CameraIcon = () => (
    <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path>
    </svg>
);

const ArrowLeftIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
    </svg>
);

const SigninPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        gender: '',
        occupation: '',
        profilePic: null
    });

    const [previewImage, setPreviewImage] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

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

    const handleInputChange = useCallback((e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    }, []);

    const handleFileChange = useCallback(async (e) => {
        const file = e.target.files[0];
        if (file) {
            setFormData(prev => ({
                ...prev,
                profilePic: file
            }));

            // Upload to ImageBB
            const formDataImg = new FormData();
            formDataImg.append('image', file);

            try {
                const response = await fetch('https://api.imgbb.com/1/upload?key=d62bb6fc6a1368232fc9efdb9d473807', {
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
                }
            } catch (error) {
                console.error('Error uploading image:', error);
            }
        }
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            // Validate form data before sending
            if (!formData.name || !formData.phone) {
                Swal.fire({
                    icon: 'warning',
                    title: 'সতর্কতা!',
                    text: 'নাম এবং ফোন নম্বর প্রয়োজন।',
                    confirmButtonText: 'ঠিক আছে'
                });
                setIsSubmitting(false);
                return;
            }

            if (!formData.gender) {
                Swal.fire({
                    icon: 'warning',
                    title: 'সতর্কতা!',
                    text: 'লিঙ্গ নির্বাচন করুন।',
                    confirmButtonText: 'ঠিক আছে'
                });
                setIsSubmitting(false);
                return;
            }

            if (!formData.occupation) {
                Swal.fire({
                    icon: 'warning',
                    title: 'সতর্কতা!',
                    text: 'পেশা নির্বাচন করুন।',
                    confirmButtonText: 'ঠিক আছে'
                });
                setIsSubmitting(false);
                return;
            }

            const requestData = {
                name: formData.name,
                phone: formData.phone,
                gender: formData.gender,
                occupation: formData.occupation,
                profilePic: formData.profilePic,
                role: 'user',
                status: 'active',
            };

            console.log('Sending registration data:', requestData);

            const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
            const apiUrl = `${apiBaseUrl}/api/users`;
            console.log('API URL:', apiUrl);
            
            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(requestData),
            });

            console.log('Response status:', response.status);
            const result = await response.json();
            console.log('Server response:', result);

            if (response.ok && result.success) {
                // Store user data in localStorage
                const userData = {
                    name: formData.name,
                    phone: formData.phone,
                    gender: formData.gender,
                    occupation: formData.occupation,
                    profilePic: formData.profilePic,
                    role: 'user',
                    status: 'active',
                    _id: result.data.insertedId
                };
                localStorage.setItem('user', JSON.stringify(userData));
                
                console.log('User created successfully. Data saved to database.');
                Swal.fire({
                    icon: 'success',
                    title: 'সফল!',
                    text: 'আপনার অ্যাকাউন্ট সফলভাবে তৈরি হয়েছে।',
                    confirmButtonText: 'ঠিক আছে'
                }).then(() => {
                    window.location.href = '/';
                });
            } else {
                console.error('Registration failed:', result);
                
                // Translate common error messages to Bengali
                let errorMessage = result.message || 'অ্যাকাউন্ট তৈরি করতে ব্যর্থ হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।';
                
                if (result.message && result.message.includes('already exists')) {
                    errorMessage = 'এই নাম এবং ফোন নম্বর দিয়ে একটি অ্যাকাউন্ট ইতিমধ্যে রয়েছে। অনুগ্রহ করে লগইন করুন বা ভিন্ন তথ্য ব্যবহার করুন।';
                } else if (result.message && result.message.includes('required')) {
                    errorMessage = 'সকল প্রয়োজনীয় তথ্য পূরণ করুন।';
                }
                
                Swal.fire({
                    icon: 'error',
                    title: 'ত্রুটি!',
                    text: errorMessage,
                    confirmButtonText: 'ঠিক আছে'
                });
            }
        } catch (error) {
            console.error('Error during registration:', error);
            Swal.fire({
                icon: 'error',
                title: 'ত্রুটি!',
                text: `একটি ত্রুটি ঘটেছে: ${error.message}। অনুগ্রহ করে আবার চেষ্টা করুন।`,
                confirmButtonText: 'ঠিক আছে'
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    const removeProfilePic = () => {
        setFormData(prev => ({
            ...prev,
            profilePic: null
        }));
        setPreviewImage(null);
    };

    return (
        <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100">
            {/* Navbar */}
            <nav className="bg-white shadow-sm border-b border-gray-200">
                <div className=" mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                      

                        {/* Sign In Button */}
                        <Link
                            href="/auth/login"
                            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-[#0F3A47] hover:bg-[#0F3A47] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0F3A47] transition-colors duration-200"
                        >
                            সাইন ইন
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <div className="flex items-center justify-center py-4 px-4 sm:px-6 lg:px-8">
                <div className="max-w-md w-full space-y-2">
              

                {/* Form */}
                <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-8 space-y-6">
                    {/* Profile Picture Upload */}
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
                                        <UserIcon />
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
                                <CameraIcon />
                                <span className="text-sm font-medium">
                                    {previewImage ? 'ছবি পরিবর্তন করুন' : 'প্রোফাইল ছবি যোগ করুন'}
                                </span>
                            </label>
                        </div>
                        <p className="text-xs text-gray-500 text-center">ঐচ্ছিক - একটি প্রোফাইল ছবি আপলোড করুন</p>
                    </div>

                    {/* Name Field */}
                    <div className="space-y-2">
                        <label htmlFor="name" className="block text-sm font-semibold text-black">
                            পুরো নাম *
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <UserIcon />
                            </div>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                required
                                value={formData.name}
                                onChange={handleInputChange}
                                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-colors text-black placeholder-gray-500"
                                placeholder="আপনার পুরো নাম লিখুন"
                            />
                        </div>
                    </div>

                    {/* Phone Number Field */}
                    <div className="space-y-2">
                        <label htmlFor="phone" className="block text-sm font-semibold text-black">
                            ফোন নম্বর *
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <PhoneIcon />
                            </div>
                            <input
                                id="phone"
                                name="phone"
                                type="tel"
                                required
                                value={formData.phone}
                                onChange={handleInputChange}
                                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-colors text-black placeholder-gray-500"
                                placeholder="+880 1XX XXX XXXX"
                            />
                        </div>
                    </div>

                    {/* Gender Selection */}
                    <div className="space-y-3">
                        <label className="block text-sm font-semibold text-black">
                            লিঙ্গ *
                        </label>
                        <div className="flex space-x-6">
                            <label className="flex items-center space-x-2 cursor-pointer">
                                <input
                                    type="radio"
                                    name="gender"
                                    value="male"
                                    required
                                    checked={formData.gender === 'male'}
                                    onChange={handleInputChange}
                                    className="w-4 h-4 text-[#0F3A47] focus:ring-[#0F3A47] border-gray-300"
                                />
                                <span className="text-black font-medium">পুরুষ</span>
                            </label>
                            <label className="flex items-center space-x-2 cursor-pointer">
                                <input
                                    type="radio"
                                    name="gender"
                                    value="female"
                                    required
                                    checked={formData.gender === 'female'}
                                    onChange={handleInputChange}
                                    className="w-4 h-4 text-[#0F3A47] focus:ring-[#0F3A47] border-gray-300"
                                />
                                <span className="text-black font-medium">মহিলা</span>
                            </label>
                        </div>
                    </div>

                    {/* Occupation Selection */}
                    <div className="space-y-2">
                        <label htmlFor="occupation" className="block text-sm font-semibold text-black">
                            পেশা *
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <WorkIcon />
                            </div>
                            <select
                                id="occupation"
                                name="occupation"
                                required
                                value={formData.occupation}
                                onChange={handleInputChange}
                                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-colors text-black bg-white"
                            >
                                <option value="">আপনার পেশা নির্বাচন করুন</option>
                                {occupations.map((occupation) => (
                                    <option key={occupation} value={occupation}>
                                        {occupation}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-[#0F3A47] hover:bg-[#0F3A47] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0F3A47] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        {isSubmitting ? (
                            <div className="flex items-center space-x-2">
                                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                <span>অ্যাকাউন্ট তৈরি হচ্ছে...</span>
                            </div>
                        ) : (
                            'অ্যাকাউন্ট তৈরি করুন'
                        )}
                    </button>

                    {/* Sign In Link */}
                    <div className="text-center">
                        <p className="text-sm text-gray-600">
                            ইতিমধ্যে একটি অ্যাকাউন্ট আছে?{' '}
                            <Link href="/auth/login" className="font-semibold text-[#0F3A47] hover:text-[#0F3A47] transition-colors">
                                এখানে লগইন করুন
                            </Link>
                        </p>
                    </div>
                </form>

                {/* Back to Home */}
                <div className="text-center">
                    <Link href="/" className="inline-flex items-center space-x-2 text-gray-600 hover:text-[#0F3A47] transition-colors">
                        <ArrowLeftIcon />
                        <span>হোমে ফিরে যান</span>
                    </Link>
                </div>
            </div>
        </div>
    </div>
);
};

export default SigninPage;

