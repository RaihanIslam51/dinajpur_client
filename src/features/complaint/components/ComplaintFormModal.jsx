'use client';
import React, { useState } from 'react';
import { FiShield, FiLock, FiX, FiCheckCircle, FiSend, FiAlertCircle } from 'react-icons/fi';

const ComplaintFormModal = ({ isOpen, onClose, onSuccess }) => {
    const [isAnonymous, setIsAnonymous] = useState(true);
    const [formData, setFormData] = useState({
        title: '',
        category: 'দুর্নীতি / ঘুষ',
        description: '',
        location: '',
        complainantName: '',
        complainantPhone: ''
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [successData, setSuccessData] = useState(null);

    if (!isOpen) return null;

    const categories = [
        'দুর্নীতি / ঘুষ',
        'চাঁদাবাজি',
        'মাদক',
        'সাধারণ'
    ];

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage('');

        if (!formData.title.trim()) {
            setErrorMessage('অভিযোগের বিষয় দেওয়া আবশ্যক');
            return;
        }
        if (!formData.description.trim()) {
            setErrorMessage('অভিযোগের বিস্তারিত বিবরণ লিখুন');
            return;
        }
        if (!formData.location.trim()) {
            setErrorMessage('এলাকা বা ওয়ার্ড নম্বর দিন');
            return;
        }
        if (!isAnonymous) {
            if (!formData.complainantName.trim()) {
                setErrorMessage('আপনার নাম লিখুন');
                return;
            }
            if (!formData.complainantPhone.trim()) {
                setErrorMessage('যোগাযোগের মোবাইল নম্বর দিন');
                return;
            }
        }

        setIsSubmitting(true);
        try {
            const payload = {
                ...formData,
                isAnonymous,
                complainantName: isAnonymous ? 'বেনামী' : formData.complainantName,
                complainantPhone: isAnonymous ? '' : formData.complainantPhone
            };

            const res = await fetch('http://localhost:5000/api/complaints', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            const data = await res.json();
            if (!res.ok) {
                throw new Error(data.message || 'অভিযোগ জমা দেওয়া সম্ভব হয়নি।');
            }

            setSuccessData(data.data);
            if (onSuccess) onSuccess(data.data);
        } catch (err) {
            setErrorMessage(err.message || 'নেটওয়ার্ক ত্রুটি, অনুগ্রহ করে আবার চেষ্টা করুন।');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleCloseModal = () => {
        setSuccessData(null);
        setErrorMessage('');
        setFormData({
            title: '',
            category: 'বিদ্যুৎ ও স্ট্রিট লাইট',
            description: '',
            location: '',
            complainantName: '',
            complainantPhone: ''
        });
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs transition-opacity animate-fade-in overflow-y-auto">
            <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden my-8 border border-[#E5E7EB]">
                {/* Modal Header */}
                <div className="bg-[#0E7C7B] text-white px-6 py-5 flex items-center justify-between">
                    <div>
                        <div className="flex items-center space-x-2">
                            <span className="p-1.5 rounded-lg bg-white/20">
                                <FiSend className="w-5 h-5 text-white" />
                            </span>
                            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">অভিযোগ জমা দিন</h2>
                        </div>
                        <p className="text-xs sm:text-sm text-teal-100 mt-1">
                            আপনার অভিযোগ সরাসরি সংশ্লিষ্ট কর্তৃপক্ষের কাছে পাঠানো হবে।
                        </p>
                    </div>
                    <button
                        onClick={handleCloseModal}
                        className="p-2 rounded-xl text-teal-100 hover:text-white hover:bg-white/10 transition-colors"
                        aria-label="Close modal"
                    >
                        <FiX className="w-6 h-6" />
                    </button>
                </div>

                {/* Modal Body */}
                <div className="p-6 max-h-[80vh] overflow-y-auto">
                    {successData ? (
                        /* Success View */
                        <div className="text-center py-8 px-4 space-y-4">
                            <div className="w-16 h-16 bg-teal-50 text-[#0E7C7B] rounded-full flex items-center justify-center mx-auto text-3xl shadow-xs">
                                <FiCheckCircle />
                            </div>
                            <h3 className="text-2xl font-bold text-[#111111]">অভিযোগ সফলভাবে জমা হয়েছে!</h3>
                            <p className="text-sm text-gray-600 max-w-md mx-auto">
                                আপনার অভিযোগটি সফলভাবে ডাটাবেজে সংরক্ষণ করা হয়েছে। আপনার ট্র্যাকিং কোডটি সংরক্ষণ করুন:
                            </p>
                            <div className="inline-block bg-gray-50 border-2 border-dashed border-[#0E7C7B] px-6 py-3 rounded-xl">
                                <span className="text-xs text-gray-500 block uppercase font-medium">ট্র্যাকিং কোড</span>
                                <span className="text-xl font-extrabold text-[#0E7C7B] tracking-wider">{successData.trackingCode}</span>
                            </div>
                            {successData.isAnonymous && (
                                <div className="flex items-center justify-center space-x-2 text-xs font-semibold text-[#0E7C7B] bg-teal-50/60 p-3 rounded-xl border border-[#0E7C7B]/20 max-w-md mx-auto">
                                    <FiLock className="w-4 h-4 flex-shrink-0" />
                                    <span>আপনার পরিচয় সম্পূর্ণ গোপন রাখা হয়েছে।</span>
                                </div>
                            )}
                            <div className="pt-4">
                                <button
                                    onClick={handleCloseModal}
                                    className="px-8 py-3 rounded-xl bg-[#0E7C7B] text-white font-bold hover:opacity-90 transition-all shadow-md"
                                >
                                    সম্পন্ন করুন
                                </button>
                            </div>
                        </div>
                    ) : (
                        /* Form View */
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {errorMessage && (
                                <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-semibold flex items-center space-x-2">
                                    <FiAlertCircle className="w-5 h-5 flex-shrink-0 text-red-500" />
                                    <span>{errorMessage}</span>
                                </div>
                            )}

                            {/* ANONYMOUS TOGGLE (MOST IMPORTANT - TOP VISIBLE SECTION) */}
                            <div className="bg-gradient-to-r from-teal-50 to-emerald-50/50 border-2 border-[#0E7C7B]/30 p-4 sm:p-5 rounded-2xl shadow-xs space-y-3">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-3">
                                        <div className="p-2.5 rounded-xl bg-[#0E7C7B] text-white shadow-xs">
                                            {isAnonymous ? <FiLock className="w-5 h-5" /> : <FiShield className="w-5 h-5" />}
                                        </div>
                                        <div>
                                            <span className="block text-base sm:text-lg font-bold text-[#111111]">
                                                নাম গোপন রেখে অভিযোগ করতে চান?
                                            </span>
                                            <span className="text-xs text-gray-600">
                                                {isAnonymous ? 'আপনার পরিচয় পুরোপুরি গোপন থাকবে' : 'আপনার নাম ও ফোন নম্বর সংযুক্ত থাকবে'}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Toggle Switch */}
                                    <button
                                        type="button"
                                        onClick={() => setIsAnonymous(!isAnonymous)}
                                        className={`relative inline-flex h-7 w-14 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-300 ease-in-out focus:outline-none ${
                                            isAnonymous ? 'bg-[#0E7C7B]' : 'bg-gray-300'
                                        }`}
                                        role="switch"
                                        aria-checked={isAnonymous}
                                    >
                                        <span
                                            className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-md ring-0 transition duration-300 ease-in-out ${
                                                isAnonymous ? 'translate-x-7' : 'translate-x-0'
                                            }`}
                                        />
                                    </button>
                                </div>

                                {isAnonymous && (
                                    <div className="flex items-center space-x-2 p-3 bg-white/80 rounded-xl border border-[#0E7C7B]/20 text-xs sm:text-sm font-semibold text-[#0E7C7B]">
                                        <FiShield className="w-4 h-4 flex-shrink-0" />
                                        <span>আপনার পরিচয় সম্পূর্ণ গোপন রাখা হবে। কর্তৃপক্ষ কেবল বিবরণ দেখতে পাবে।</span>
                                    </div>
                                )}
                            </div>

                            {/* NON-ANONYMOUS USER FIELDS */}
                            {!isAnonymous && (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-xl border border-[#E5E7EB]">
                                    <div>
                                        <label className="block text-sm font-bold text-[#111111] mb-1.5">
                                            আপনার নাম <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            name="complainantName"
                                            value={formData.complainantName}
                                            onChange={handleChange}
                                            placeholder="আপনার নাম লিখুন"
                                            className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E7C7B] focus:border-transparent text-sm"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-[#111111] mb-1.5">
                                            মোবাইল নম্বর <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            name="complainantPhone"
                                            value={formData.complainantPhone}
                                            onChange={handleChange}
                                            placeholder="017xxxxxxxx"
                                            className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E7C7B] focus:border-transparent text-sm"
                                        />
                                    </div>
                                </div>
                            )}

                            {/* COMPLAINT CATEGORY & LOCATION */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-bold text-[#111111] mb-1.5">
                                        অভিযোগের বিভাগ / ক্যাটাগরি <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        name="category"
                                        value={formData.category}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E7C7B] focus:border-transparent text-sm bg-white font-medium text-[#111111]"
                                    >
                                        {categories.map((cat, idx) => (
                                            <option key={idx} value={cat}>{cat}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-[#111111] mb-1.5">
                                        এলাকা / ওয়ার্ড নম্বর <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="location"
                                        value={formData.location}
                                        onChange={handleChange}
                                        placeholder="যেমন: ওয়ার্ড নং ৪, নিমতলা"
                                        className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E7C7B] focus:border-transparent text-sm"
                                    />
                                </div>
                            </div>

                            {/* TITLE & DESCRIPTION */}
                            <div>
                                <label className="block text-sm font-bold text-[#111111] mb-1.5">
                                    অভিযোগের বিষয় (শিরোনাম) <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    placeholder="সংক্ষেপে অভিযোগের প্রধান বিষয় লিখুন"
                                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E7C7B] focus:border-transparent text-sm"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-[#111111] mb-1.5">
                                    অভিযোগের বিস্তারিত বিবরণ <span className="text-red-500">*</span>
                                </label>
                                <textarea
                                    name="description"
                                    rows={4}
                                    value={formData.description}
                                    onChange={handleChange}
                                    placeholder="সমস্যার বিস্তারিত বর্ণনা ও প্রয়োজনীয় তথ্য প্রদান করুন..."
                                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E7C7B] focus:border-transparent text-sm resize-none"
                                />
                            </div>

                            {/* SUBMIT BUTTON */}
                            <div className="flex justify-end space-x-3 pt-2">
                                <button
                                    type="button"
                                    onClick={handleCloseModal}
                                    className="px-6 py-2.5 rounded-xl border border-gray-300 text-gray-700 text-sm font-semibold hover:bg-gray-50 transition-colors"
                                >
                                    বাতিল
                                </button>
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="flex items-center space-x-2 px-7 py-2.5 rounded-xl bg-[#0E7C7B] text-white text-sm font-bold hover:opacity-90 transition-all disabled:opacity-50 shadow-md"
                                >
                                    {isSubmitting ? (
                                        <span>জমা হচ্ছে...</span>
                                    ) : (
                                        <>
                                            <FiSend className="w-4 h-4" />
                                            <span>অভিযোগ পাঠাল করুন</span>
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ComplaintFormModal;
