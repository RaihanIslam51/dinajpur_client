'use client';
import React, { useState } from 'react';
import Button from '../../../components/common/Button';
import Input from '../../../components/common/Input';

export const HospitalFormModal = ({ isOpen, onClose, onSubmitSuccess }) => {
    const [activeTab, setActiveTab] = useState('basic');

    const [formData, setFormData] = useState({
        name: '',
        hospitalType: 'বেসরকারি হাসপাতাল (Private Hospital)',
        description: '',
        logo: '',
        coverImage: '',
        imagesStr: '', // Comma-separated URLs
        address: 'সুইহারী, দিনাজপুর',
        area: 'দিনাজপুর সদর',
        phone: '',
        emergencyPhone: '',
        email: '',
        website: '',
        openingTime: '২৪ ঘণ্টা',
        closingTime: '২৪ ঘণ্টা',
        emergencyAvailable: true,
        icuAvailable: false,
        ccuAvailable: false,
        ambulanceAvailable: true,
        bedCount: '50',
        departmentsStr: 'মেডিসিন, সার্জারি, গাইনি ও প্রসূতি, শিশু বিভাগ', // Comma-separated
        facilitiesStr: '২৪/৭ জরুরি বিভাগ, আইসিইউ, সেন্ট্রাল অক্সিজেন, ব্লাড ব্যাংক', // Comma-separated
        doctorsStr: 'অধ্যাপক ডা. এনামুল হক, ডা. ফারহানা ইয়াসমিন', // Comma-separated
        location: 'দিনাজপুর সদর',
        isVerified: true,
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
            setErrorMsg('অনুগ্রহ করে হাসপাতালের নাম, ফোন নম্বর এবং পূর্ণাঙ্গ ঠিকানা প্রদান করুন।');
            return;
        }

        setLoading(true);

        const imagesArr = formData.imagesStr
            .split(',')
            .map(s => s.trim())
            .filter(Boolean);

        const departmentsArr = formData.departmentsStr
            .split(',')
            .map(s => s.trim())
            .filter(Boolean);

        const facilitiesArr = formData.facilitiesStr
            .split(',')
            .map(s => s.trim())
            .filter(Boolean);

        const doctorsArr = formData.doctorsStr
            .split(',')
            .map(s => s.trim())
            .filter(Boolean);

        const payload = {
            name: formData.name,
            hospitalType: formData.hospitalType,
            description: formData.description,
            logo: formData.logo,
            coverImage: formData.coverImage,
            images: imagesArr,
            address: formData.address,
            area: formData.area,
            phone: formData.phone,
            emergencyPhone: formData.emergencyPhone || formData.phone,
            email: formData.email,
            website: formData.website,
            openingTime: formData.openingTime,
            closingTime: formData.closingTime,
            emergencyAvailable: formData.emergencyAvailable,
            icuAvailable: formData.icuAvailable,
            ccuAvailable: formData.ccuAvailable,
            ambulanceAvailable: formData.ambulanceAvailable,
            bedCount: Number(formData.bedCount) || 0,
            departments: departmentsArr,
            facilities: facilitiesArr,
            doctors: doctorsArr,
            location: formData.location || formData.area,
            isVerified: formData.isVerified,
            status: formData.status
        };

        try {
            const res = await fetch('http://localhost:5000/api/hospitals', {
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
            <div className="bg-white border border-brand-border rounded-xl w-full max-w-4xl p-6 sm:p-8 shadow-xl my-8 animate-slideUp">
                {/* Modal Header */}
                <div className="flex items-center justify-between border-b border-brand-border pb-4 mb-4">
                    <div>
                        <h3 className="text-xl font-bold text-brand-black">হাসপাতাল যুক্তকরণ ফর্ম</h3>
                        <p className="text-xs text-brand-muted">দিনাজপুরের হাসপাতাল, শয্যা সংখ্যা, চিকিৎসা বিভাগ ও জরুরি তথ্য সংরক্ষণ করুন</p>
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
                        onClick={() => setActiveTab('contact')}
                        className={`py-2 px-4 text-xs font-semibold border-b-2 whitespace-nowrap transition-colors ${
                            activeTab === 'contact'
                                ? 'border-brand-teal text-brand-teal'
                                : 'border-transparent text-brand-muted hover:text-brand-black'
                        }`}
                    >
                        ২. যোগাযোগ ও অবস্থান
                    </button>

                    <button
                        type="button"
                        onClick={() => setActiveTab('facilities')}
                        className={`py-2 px-4 text-xs font-semibold border-b-2 whitespace-nowrap transition-colors ${
                            activeTab === 'facilities'
                                ? 'border-brand-teal text-brand-teal'
                                : 'border-transparent text-brand-muted hover:text-brand-black'
                        }`}
                    >
                        ৩. জরুরি সুবিধা ও শয্যা
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('depts')}
                        className={`py-2 px-4 text-xs font-semibold border-b-2 whitespace-nowrap transition-colors ${
                            activeTab === 'depts'
                                ? 'border-brand-teal text-brand-teal'
                                : 'border-transparent text-brand-muted hover:text-brand-black'
                        }`}
                    >
                        ৪. বিভাগ ও চিকিৎসকবৃন্দ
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
                                    label="হাসপাতালের নাম (name) *"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="e.g. এম আব্দুর রহিম মেডিকেল কলেজ হাসপাতাল"
                                    required
                                />
                                <div className="flex flex-col gap-1.5 mb-4">
                                    <label className="text-sm font-semibold text-brand-black">হাসপাতালের ধরণ (hospitalType) *</label>
                                    <select
                                        name="hospitalType"
                                        value={formData.hospitalType}
                                        onChange={handleChange}
                                        className="px-3.5 py-2.5 rounded-md border border-brand-border bg-white text-brand-black text-sm outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal"
                                    >
                                        <option value="সরকারি হাসপাতাল (Govt Hospital)">সরকারি হাসপাতাল (Govt Hospital)</option>
                                        <option value="বেসরকারি হাসপাতাল (Private Hospital)">বেসরকারি হাসপাতাল (Private Hospital)</option>
                                        <option value="বিশেষায়িত হাসপাতাল (Specialized Hospital)">বিশেষায়িত হাসপাতাল (Specialized Hospital)</option>
                                        <option value="জেনারেল ক্লিনিক (General Clinic)">জেনারেল ক্লিনিক (General Clinic)</option>
                                        <option value="অন্যান্য">অন্যান্য</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <Input
                                    label="লোগো চিত্র URL (logo)"
                                    name="logo"
                                    value={formData.logo}
                                    onChange={handleChange}
                                    placeholder="https://images.unsplash.com/..."
                                />
                                <Input
                                    label="কভার চিত্র URL (coverImage)"
                                    name="coverImage"
                                    value={formData.coverImage}
                                    onChange={handleChange}
                                    placeholder="https://images.unsplash.com/..."
                                />
                            </div>

                            <Input
                                label="গ্যালারি চিত্রসমূহ (images - কমা দিয়ে লিঙ্ক দিন)"
                                name="imagesStr"
                                value={formData.imagesStr}
                                onChange={handleChange}
                                placeholder="URL1, URL2, URL3"
                            />

                            <div className="flex flex-col gap-1.5 mb-4">
                                <label className="text-sm font-semibold text-brand-black">হাসপাতাল বিবরণ (description)</label>
                                <textarea
                                    name="description"
                                    rows={3}
                                    value={formData.description}
                                    onChange={handleChange}
                                    placeholder="হাসপাতালের ইতিহাস, বিশেষ সেবাসমূহ এবং সামগ্রিক বিবরণ..."
                                    className="px-3.5 py-2.5 rounded-md border border-brand-border bg-white text-brand-black text-sm placeholder:text-brand-muted outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal resize-none"
                                />
                            </div>
                        </div>
                    )}

                    {/* TAB 2: CONTACT & LOCATION */}
                    {activeTab === 'contact' && (
                        <div className="space-y-4 animate-fadeIn">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <Input
                                    label="ফোন নম্বর (phone) *"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="02589922001 / 01711-000000"
                                    required
                                />
                                <Input
                                    label="জরুরি হটলাইন (emergencyPhone)"
                                    name="emergencyPhone"
                                    value={formData.emergencyPhone}
                                    onChange={handleChange}
                                    placeholder="01711-123456"
                                />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <Input
                                    label="ইমেইল (email)"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="info@hospital.com"
                                />
                                <Input
                                    label="ওয়েবসাইট URL (website)"
                                    name="website"
                                    value={formData.website}
                                    onChange={handleChange}
                                    placeholder="https://hospital.com"
                                />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <Input
                                    label="ঠিকানা (address) *"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    placeholder="সুইহারী, দিনাজপুর"
                                    required
                                />
                                <Input
                                    label="এলাকা/থানা (area)"
                                    name="area"
                                    value={formData.area}
                                    onChange={handleChange}
                                    placeholder="দিনাজপুর সদর"
                                />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <Input
                                    label="খোলার সময় (openingTime)"
                                    name="openingTime"
                                    value={formData.openingTime}
                                    onChange={handleChange}
                                    placeholder="08:00 AM / ২৪ ঘণ্টা"
                                />
                                <Input
                                    label="বন্ধের সময় (closingTime)"
                                    name="closingTime"
                                    value={formData.closingTime}
                                    onChange={handleChange}
                                    placeholder="10:00 PM / ২৪ ঘণ্টা"
                                />
                                <Input
                                    label="মানচিত্রের অবস্থান (location)"
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    placeholder="সুইহারী মোড়"
                                />
                            </div>
                        </div>
                    )}

                    {/* TAB 3: FACILITIES & SPECS */}
                    {activeTab === 'facilities' && (
                        <div className="space-y-4 animate-fadeIn">
                            <Input
                                label="মোট বেড/শয্যা সংখ্যা (bedCount)"
                                type="number"
                                name="bedCount"
                                value={formData.bedCount}
                                onChange={handleChange}
                                placeholder="50"
                            />

                            <div className="bg-gray-50 border border-brand-border p-4 rounded-lg space-y-3">
                                <span className="text-xs font-bold text-brand-black block border-b pb-2">জরুরি সেবা ও আইসিইউ চেকবক্সসমূহ:</span>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                                    <label className="flex items-center gap-2 cursor-pointer font-semibold text-brand-black">
                                        <input
                                            type="checkbox"
                                            name="emergencyAvailable"
                                            checked={formData.emergencyAvailable}
                                            onChange={handleChange}
                                            className="w-4 h-4 text-brand-teal rounded border-brand-border focus:ring-brand-teal"
                                        />
                                        🚑 ২৪/৭ জরুরি বিভাগ (emergencyAvailable)
                                    </label>
                                    <label className="flex items-center gap-2 cursor-pointer font-semibold text-brand-black">
                                        <input
                                            type="checkbox"
                                            name="icuAvailable"
                                            checked={formData.icuAvailable}
                                            onChange={handleChange}
                                            className="w-4 h-4 text-brand-teal rounded border-brand-border focus:ring-brand-teal"
                                        />
                                        🏥 আইসিইউ সুবিধা (icuAvailable)
                                    </label>
                                    <label className="flex items-center gap-2 cursor-pointer font-semibold text-brand-black">
                                        <input
                                            type="checkbox"
                                            name="ccuAvailable"
                                            checked={formData.ccuAvailable}
                                            onChange={handleChange}
                                            className="w-4 h-4 text-brand-teal rounded border-brand-border focus:ring-brand-teal"
                                        />
                                        🫀 সিসিইউ সুবিধা (ccuAvailable)
                                    </label>
                                    <label className="flex items-center gap-2 cursor-pointer font-semibold text-brand-black">
                                        <input
                                            type="checkbox"
                                            name="ambulanceAvailable"
                                            checked={formData.ambulanceAvailable}
                                            onChange={handleChange}
                                            className="w-4 h-4 text-brand-teal rounded border-brand-border focus:ring-brand-teal"
                                        />
                                        🚐 অ্যাম্বুলেন্স সেবা (ambulanceAvailable)
                                    </label>
                                </div>
                            </div>

                            <Input
                                label="সুযোগ-সুবিধাসমূহ (facilities - কমা দিয়ে লিখুন)"
                                name="facilitiesStr"
                                value={formData.facilitiesStr}
                                onChange={handleChange}
                                placeholder="২৪/৭ জরুরি বিভাগ, সেন্ট্রাল অক্সিজেন, ব্লাড ব্যাংক, সিটি স্ক্যান"
                            />
                        </div>
                    )}

                    {/* TAB 4: DEPTS & DOCTORS */}
                    {activeTab === 'depts' && (
                        <div className="space-y-4 animate-fadeIn">
                            <Input
                                label="চিকিৎসা বিভাগসমূহ (departments - কমা দিয়ে লিখুন)"
                                name="departmentsStr"
                                value={formData.departmentsStr}
                                onChange={handleChange}
                                placeholder="মেডিসিন, সার্জারি, গাইনি ও প্রসূতি, কার্ডিওলোজি, চক্ষু"
                            />

                            <Input
                                label="ডাক্তারদের নাম / তালিকা (doctors - কমা দিয়ে লিখুন)"
                                name="doctorsStr"
                                value={formData.doctorsStr}
                                onChange={handleChange}
                                placeholder="অধ্যাপক ডা. এনামুল হক, ডা. ফারহানা ইয়াসমিন"
                            />

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-brand-border pt-4">
                                <div className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        name="isVerified"
                                        checked={formData.isVerified}
                                        onChange={handleChange}
                                        className="w-4 h-4 text-brand-teal rounded border-brand-border focus:ring-brand-teal"
                                    />
                                    <label className="text-xs font-semibold text-brand-black cursor-pointer">
                                        স্মার্ট সিটি যাচাইকৃত হাসপাতাল (isVerified)
                                    </label>
                                </div>

                                <div className="flex flex-col gap-1">
                                    <label className="text-xs font-semibold text-brand-black">স্ট্যাটাস (status)</label>
                                    <select
                                        name="status"
                                        value={formData.status}
                                        onChange={handleChange}
                                        className="px-3 py-1.5 rounded-md border border-brand-border bg-white text-brand-black text-xs outline-none focus:border-brand-teal"
                                    >
                                        <option value="active">Active (সক্রিয়)</option>
                                        <option value="pending">Pending (অপেক্ষমান)</option>
                                        <option value="archived">Archived (আর্কাইভ)</option>
                                    </select>
                                </div>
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
                                        if (activeTab === 'contact') setActiveTab('basic');
                                        if (activeTab === 'facilities') setActiveTab('contact');
                                        if (activeTab === 'depts') setActiveTab('facilities');
                                    }}
                                >
                                    ← পূর্ববর্তী
                                </Button>
                            )}
                            {activeTab !== 'depts' && (
                                <Button
                                    variant="outline"
                                    type="button"
                                    onClick={() => {
                                        if (activeTab === 'basic') setActiveTab('contact');
                                        if (activeTab === 'contact') setActiveTab('facilities');
                                        if (activeTab === 'facilities') setActiveTab('depts');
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

export default HospitalFormModal;
