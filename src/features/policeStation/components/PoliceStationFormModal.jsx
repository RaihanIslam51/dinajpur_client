'use client';
import React, { useState } from 'react';
import Button from '../../../components/common/Button';
import Input from '../../../components/common/Input';

const stationTypeOptions = [
    'মডেল থানা (Model Police Station)',
    'উপজেলা থানা (Upazila Police Station)',
    'পুলিশ ফাঁড়ি (Police Outpost)',
    'হাইওয়ে পুলিশ (Highway Police)',
    'রেলওয়ে পুলিশ (Railway Police)',
    'অন্যান্য'
];

export const PoliceStationFormModal = ({ isOpen, onClose, onSubmitSuccess }) => {
    const [activeTab, setActiveTab] = useState('basic');

    const [formData, setFormData] = useState({
        name: '',
        policeStationType: 'মডেল থানা (Model Police Station)',
        description: '',
        address: 'কালীতলা, দিনাজপুর সদর',
        area: 'দিনাজপুর সদর',
        phone: '02589921100',
        emergencyNumber: '01713-373800',
        ocName: '',
        ocPhone: '',
        email: '',
        website: 'https://dinajpur.police.gov.bd',
        serviceAreasStr: 'দিনাজপুর পৌরসভা, সুইহারী, উপশহর, বালুবাড়ী', // Comma-separated
        complaintMethodsStr: 'সরাসরি থানায় ডিউটি অফিসার, অনলাইন জিডি (Online GD), জরুরি ৯৯৯ কল', // Comma-separated
        onlineGD: true,
        location: 'দিনাজপুর সদর',
        officeHours: '২৪ ঘণ্টা খোলা',
        status: 'active'
    });

    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');

    if (!isOpen) return null;

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMsg('');
        if (!formData.name || !formData.phone || !formData.address) {
            setErrorMsg('অনুগ্রহ করে থানার নাম, কন্ট্রোল রুম ফোন নম্বর এবং ঠিকানা প্রদান করুন।');
            return;
        }

        setLoading(true);

        const serviceAreasArr = formData.serviceAreasStr.split(',').map(s => s.trim()).filter(Boolean);
        const complaintMethodsArr = formData.complaintMethodsStr.split(',').map(s => s.trim()).filter(Boolean);

        const payload = {
            name: formData.name,
            policeStationType: formData.policeStationType,
            description: formData.description,
            address: formData.address,
            area: formData.area,
            phone: formData.phone,
            emergencyNumber: formData.emergencyNumber || '999',
            ocName: formData.ocName,
            ocPhone: formData.ocPhone,
            email: formData.email,
            website: formData.website,
            serviceAreas: serviceAreasArr,
            complaintMethods: complaintMethodsArr,
            onlineGD: formData.onlineGD,
            location: formData.location || formData.area,
            officeHours: formData.officeHours,
            status: formData.status
        };

        try {
            const res = await fetch('http://localhost:5000/api/police-stations', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            const result = await res.json();
            if (result.success) {
                if (onSubmitSuccess) onSubmitSuccess(result.data);
                onClose();
            } else {
                setErrorMsg(result.message || 'সংরক্ষণ করতে সমস্যা হয়েছে');
            }
        } catch (err) {
            setErrorMsg('সার্ভারের সাথে যোগাযোগ করতে ব্যর্থ হয়েছে');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-black/40 backdrop-blur-xs animate-fadeIn overflow-y-auto">
            <div className="bg-white border border-brand-border rounded-xl w-full max-w-3xl p-6 sm:p-8 shadow-xl my-8 animate-slideUp">
                {/* Modal Header */}
                <div className="flex items-center justify-between border-b border-brand-border pb-4 mb-4">
                    <div>
                        <h3 className="text-xl font-bold text-brand-black">থানা পুলিশ এন্ট্রি ফর্ম</h3>
                        <p className="text-xs text-brand-muted">থানার কন্ট্রোল রুম নম্বর, ওসি স্যারের ফোন, সেবা এলাকা ও জিডি তথ্য যুক্ত করুন</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-brand-muted hover:text-brand-black text-2xl font-bold px-2"
                    >
                        ✕
                    </button>
                </div>

                {/* Form Tabs */}
                <div className="flex border-b border-brand-border mb-6 gap-2 overflow-x-auto scrollbar-none">
                    <button
                        type="button"
                        onClick={() => setActiveTab('basic')}
                        className={`py-2 px-4 text-xs font-semibold border-b-2 whitespace-nowrap transition-colors ${
                            activeTab === 'basic'
                                ? 'border-brand-teal text-brand-teal'
                                : 'border-transparent text-brand-muted hover:text-brand-black'
                        }`}
                    >
                        ১. মৌলিক তথ্য ও ধরণ
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('officers')}
                        className={`py-2 px-4 text-xs font-semibold border-b-2 whitespace-nowrap transition-colors ${
                            activeTab === 'officers'
                                ? 'border-brand-teal text-brand-teal'
                                : 'border-transparent text-brand-muted hover:text-brand-black'
                        }`}
                    >
                        ২. অফিসার ও কন্ট্রোল রুম নম্বর
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('jurisdiction')}
                        className={`py-2 px-4 text-xs font-semibold border-b-2 whitespace-nowrap transition-colors ${
                            activeTab === 'jurisdiction'
                                ? 'border-brand-teal text-brand-teal'
                                : 'border-transparent text-brand-muted hover:text-brand-black'
                        }`}
                    >
                        ৩. সেবার এলাকা, জিডি ও মাধ্যম
                    </button>
                </div>

                {errorMsg && (
                    <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-md">
                        {errorMsg}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* TAB 1: BASIC INFO */}
                    {activeTab === 'basic' && (
                        <div className="space-y-4 animate-fadeIn">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <Input
                                    label="থানা/ফাঁড়ির নাম (name) *"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="e.g. দিনাজপুর কোতোয়ালী মডেল থানা"
                                    required
                                />
                                <div className="flex flex-col gap-1.5 mb-4">
                                    <label className="text-sm font-semibold text-brand-black">থানার ধরণ (policeStationType) *</label>
                                    <select
                                        name="policeStationType"
                                        value={formData.policeStationType}
                                        onChange={handleChange}
                                        className="px-3.5 py-2.5 rounded-md border border-brand-border bg-white text-brand-black text-sm outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal"
                                    >
                                        {stationTypeOptions.map(opt => (
                                            <option key={opt} value={opt}>{opt}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <Input
                                    label="ঠিকানা (address) *"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    placeholder="কালীতলা, দিনাজপুর সদর"
                                    required
                                />
                                <Input
                                    label="এলাকা/উপজেলা (area)"
                                    name="area"
                                    value={formData.area}
                                    onChange={handleChange}
                                    placeholder="দিনাজপুর সদর"
                                />
                                <Input
                                    label="অফিস সময়সূচী (officeHours)"
                                    name="officeHours"
                                    value={formData.officeHours}
                                    onChange={handleChange}
                                    placeholder="২৪ ঘণ্টা খোলা"
                                />
                            </div>

                            <div className="flex flex-col gap-1.5 mb-4">
                                <label className="text-sm font-semibold text-brand-black">বিবরণ (description)</label>
                                <textarea
                                    name="description"
                                    rows={3}
                                    value={formData.description}
                                    onChange={handleChange}
                                    placeholder="থানার দায়িত্ব ও জরুরি সার্ভিস সম্পর্কিত বিবরণ..."
                                    className="px-3.5 py-2.5 rounded-md border border-brand-border bg-white text-brand-black text-sm placeholder:text-brand-muted outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal resize-none"
                                />
                            </div>
                        </div>
                    )}

                    {/* TAB 2: OFFICERS & HOTLINES */}
                    {activeTab === 'officers' && (
                        <div className="space-y-4 animate-fadeIn">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <Input
                                    label="কন্ট্রোল রুম / ডিউটি ফোন (phone) *"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="02589921100"
                                    required
                                />
                                <Input
                                    label="জরুরি ৯৯৯ / থানা হটলাইন (emergencyNumber)"
                                    name="emergencyNumber"
                                    value={formData.emergencyNumber}
                                    onChange={handleChange}
                                    placeholder="01713-373800 / 999"
                                />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <Input
                                    label="ভারপ্রাপ্ত কর্মকর্তা (ওসি) নাম (ocName)"
                                    name="ocName"
                                    value={formData.ocName}
                                    onChange={handleChange}
                                    placeholder="মো: ফরিদ হোসেন (ওসি)"
                                />
                                <Input
                                    label="ওসি স্যারের মোবাইল নম্বর (ocPhone)"
                                    name="ocPhone"
                                    value={formData.ocPhone}
                                    onChange={handleChange}
                                    placeholder="01713-373801"
                                />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <Input
                                    label="ইমেইল ঠিকানা (email)"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="oc.kotwali@police.gov.bd"
                                />
                                <Input
                                    label="ওয়েবসাইট URL (website)"
                                    name="website"
                                    value={formData.website}
                                    onChange={handleChange}
                                    placeholder="https://dinajpur.police.gov.bd"
                                />
                            </div>
                        </div>
                    )}

                    {/* TAB 3: JURISDICTION & ONLINE GD */}
                    {activeTab === 'jurisdiction' && (
                        <div className="space-y-4 animate-fadeIn">
                            <Input
                                label="আওতাধীন সেবার এলাকা/ইউনিয়নসমূহ (serviceAreas - কমা দিয়ে লিখুন)"
                                name="serviceAreasStr"
                                value={formData.serviceAreasStr}
                                onChange={handleChange}
                                placeholder="দিনাজপুর পৌরসভা, সুইহারী, উপশহর, বালুবাড়ী"
                            />

                            <Input
                                label="অভিযোগের উপায়সমূহ (complaintMethods - কমা দিয়ে লিখুন)"
                                name="complaintMethodsStr"
                                value={formData.complaintMethodsStr}
                                onChange={handleChange}
                                placeholder="সরাসরি থানায় ডিউটি অফিসার, অনলাইন জিডি, জরুরি ৯৯৯ কল"
                            />

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <Input
                                    label="মানচিত্রের অবস্থান (location)"
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    placeholder="কালীতলা, দিনাজপুর সদর"
                                />
                                <div className="flex flex-col gap-1">
                                    <label className="text-xs font-semibold text-brand-black">স্ট্যাটাস (status)</label>
                                    <select
                                        name="status"
                                        value={formData.status}
                                        onChange={handleChange}
                                        className="px-3 py-2 rounded-md border border-brand-border bg-white text-brand-black text-xs outline-none focus:border-brand-teal"
                                    >
                                        <option value="active">Active (সক্রিয়)</option>
                                        <option value="pending">Pending (অপেক্ষমান)</option>
                                        <option value="archived">Archived (আর্কাইভ)</option>
                                    </select>
                                </div>
                            </div>

                            <div className="bg-gray-50 border border-brand-border p-4 rounded-lg">
                                <label className="flex items-center gap-2 cursor-pointer font-semibold text-xs text-brand-black">
                                    <input
                                        type="checkbox"
                                        name="onlineGD"
                                        checked={formData.onlineGD}
                                        onChange={handleChange}
                                        className="w-4 h-4 text-brand-teal rounded border-brand-border focus:ring-brand-teal"
                                    />
                                    💻 অনলাইন জিডি (Online GD) সেবা সক্রিয় আছে (onlineGD)
                                </label>
                            </div>
                        </div>
                    )}

                    {/* Form Footer Actions */}
                    <div className="flex justify-between items-center border-t border-brand-border pt-4 mt-6">
                        <div className="flex gap-2">
                            {activeTab !== 'basic' && (
                                <Button
                                    variant="outline"
                                    type="button"
                                    onClick={() => {
                                        if (activeTab === 'officers') setActiveTab('basic');
                                        if (activeTab === 'jurisdiction') setActiveTab('officers');
                                    }}
                                >
                                    ← পূর্ববর্তী
                                </Button>
                            )}
                            {activeTab !== 'jurisdiction' && (
                                <Button
                                    variant="outline"
                                    type="button"
                                    onClick={() => {
                                        if (activeTab === 'basic') setActiveTab('officers');
                                        if (activeTab === 'officers') setActiveTab('jurisdiction');
                                    }}
                                >
                                    পরবর্তী →
                                </Button>
                            )}
                        </div>

                        <div className="flex gap-3">
                            <Button variant="secondary" onClick={onClose} type="button">
                                বাতিল করুন
                            </Button>
                            <Button variant="primary" type="submit" disabled={loading}>
                                {loading ? 'সংরক্ষণ হচ্ছে...' : 'সংরক্ষণ করুন'}
                            </Button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default PoliceStationFormModal;
