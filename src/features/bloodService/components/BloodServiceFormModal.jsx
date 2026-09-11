'use client';
import React, { useState } from 'react';
import Button from '../../../components/common/Button';
import Input from '../../../components/common/Input';

const bloodGroupOptions = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
const serviceTypeOptions = [
    'স্বেচ্ছাসেবক রক্তদাতা (Volunteer Donor)',
    'অফিসিয়াল ব্লাড ব্যাংক (Official Blood Bank)',
    'রক্তদান সংস্থা / ক্লাব (Voluntary Blood Club)'
];

export const BloodServiceFormModal = ({ isOpen, onClose, onSubmitSuccess }) => {
    const [formData, setFormData] = useState({
        name: '',
        serviceType: 'স্বেচ্ছাসেবক রক্তদাতা (Volunteer Donor)',
        bloodGroup: 'O+',
        contactNumber: '',
        alternativePhone: '',
        address: 'সুইহারী, দিনাজপুর',
        area: 'দিনাজপুর সদর',
        availability: 'জরুরি প্রয়োজনে যেকোনো সময় প্রস্তুত',
        lastDonationDate: '',
        availableForEmergency: true,
        hospital: 'দিনাজপুর এম আব্দুর রহিম মেডিকেল কলেজ হাসপাতাল',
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
        if (!formData.name || !formData.contactNumber || !formData.bloodGroup) {
            setErrorMsg('অনুগ্রহ করে রক্তদাতা/সংস্থার নাম, রক্তের গ্রুপ এবং ফোন নম্বর প্রদান করুন।');
            return;
        }

        setLoading(true);

        const payload = {
            name: formData.name,
            serviceType: formData.serviceType,
            bloodGroup: formData.bloodGroup,
            contactNumber: formData.contactNumber,
            alternativePhone: formData.alternativePhone || formData.contactNumber,
            address: formData.address,
            area: formData.area,
            availability: formData.availability,
            lastDonationDate: formData.lastDonationDate || '৩ মাস অতিক্রান্ত',
            availableForEmergency: formData.availableForEmergency,
            hospital: formData.hospital,
            location: formData.location || formData.area,
            isVerified: formData.isVerified,
            status: formData.status
        };

        try {
            const res = await fetch('http://localhost:5000/api/blood-services', {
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
                <div className="flex items-center justify-between border-b border-brand-border pb-4 mb-6">
                    <div>
                        <h3 className="text-xl font-bold text-brand-black">রক্তদাতা ও ব্লাড ব্যাংক এন্ট্রি ফর্ম</h3>
                        <p className="text-xs text-brand-muted">রক্তের গ্রুপ, যোগাযোগের নম্বর, শেষ রক্তদানের তারিখ ও জরুরি তথ্য প্রদান করুন</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-brand-muted hover:text-brand-black text-2xl font-bold px-2"
                    >
                        ✕
                    </button>
                </div>

                {errorMsg && (
                    <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-md">
                        {errorMsg}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Row 1: name, bloodGroup, serviceType */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <Input
                            label="ডোনার / ব্লাড ব্যাংকের নাম (name) *"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="e.g. মো: আরিফুল ইসলাম / রেড ক্রিসেন্ট"
                            required
                        />
                        <div className="flex flex-col gap-1.5 mb-4">
                            <label className="text-sm font-semibold text-brand-black">রক্তের গ্রুপ (bloodGroup) *</label>
                            <select
                                name="bloodGroup"
                                value={formData.bloodGroup}
                                onChange={handleChange}
                                className="px-3.5 py-2.5 rounded-md border border-brand-border bg-white text-brand-black text-sm font-bold outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal"
                            >
                                {bloodGroupOptions.map(bg => (
                                    <option key={bg} value={bg}>{bg}</option>
                                ))}
                            </select>
                        </div>
                        <div className="flex flex-col gap-1.5 mb-4">
                            <label className="text-sm font-semibold text-brand-black">সার্ভিস টাইপ (serviceType)</label>
                            <select
                                name="serviceType"
                                value={formData.serviceType}
                                onChange={handleChange}
                                className="px-3.5 py-2.5 rounded-md border border-brand-border bg-white text-brand-black text-sm outline-none focus:border-brand-teal"
                            >
                                {serviceTypeOptions.map(opt => (
                                    <option key={opt} value={opt}>{opt}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Row 2: contactNumber & alternativePhone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input
                            label="ফোন নম্বর (contactNumber) *"
                            name="contactNumber"
                            value={formData.contactNumber}
                            onChange={handleChange}
                            placeholder="01711-000000"
                            required
                        />
                        <Input
                            label="বিকল্প ফোন নম্বর (alternativePhone)"
                            name="alternativePhone"
                            value={formData.alternativePhone}
                            onChange={handleChange}
                            placeholder="01811-000000 (ঐচ্ছিক)"
                        />
                    </div>

                    {/* Row 3: address, area, location */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <Input
                            label="ঠিকানা (address)"
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            placeholder="সুইহারী মোড়, দিনাজপুর"
                        />
                        <Input
                            label="এলাকা/থানা (area)"
                            name="area"
                            value={formData.area}
                            onChange={handleChange}
                            placeholder="দিনাজপুর সদর"
                        />
                        <Input
                            label="ম্যাপ/অবস্থান (location)"
                            name="location"
                            value={formData.location}
                            onChange={handleChange}
                            placeholder="সুইহারী, দিনাজপুর"
                        />
                    </div>

                    {/* Row 4: lastDonationDate, hospital, availability */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <Input
                            label="সর্বশেষ রক্তদানের তারিখ (lastDonationDate)"
                            type="date"
                            name="lastDonationDate"
                            value={formData.lastDonationDate}
                            onChange={handleChange}
                        />
                        <Input
                            label="পছন্দনীয়/নিকটস্থ হাসপাতাল (hospital)"
                            name="hospital"
                            value={formData.hospital}
                            onChange={handleChange}
                            placeholder="এম আব্দুর রহিম মেডিকেল কলেজ"
                        />
                        <Input
                            label="উপলব্ধতা (availability)"
                            name="availability"
                            value={formData.availability}
                            onChange={handleChange}
                            placeholder="যেকোনো সময় / ৩ মাস পার হয়েছে"
                        />
                    </div>

                    {/* Emergency & Verification checkboxes */}
                    <div className="bg-gray-50 border border-brand-border p-4 rounded-lg space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                            <label className="flex items-center gap-2 cursor-pointer font-semibold text-brand-black">
                                <input
                                    type="checkbox"
                                    name="availableForEmergency"
                                    checked={formData.availableForEmergency}
                                    onChange={handleChange}
                                    className="w-4 h-4 text-brand-teal rounded border-brand-border focus:ring-brand-teal"
                                />
                                🩸 জরুরি প্রয়োজনে ২৪/৭ প্রস্তুত (availableForEmergency)
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer font-semibold text-brand-black">
                                <input
                                    type="checkbox"
                                    name="isVerified"
                                    checked={formData.isVerified}
                                    onChange={handleChange}
                                    className="w-4 h-4 text-brand-teal rounded border-brand-border focus:ring-brand-teal"
                                />
                                ✓ স্মার্ট সিটি ভেরিফায়েড রক্তদাতা (isVerified)
                            </label>
                        </div>
                    </div>

                    {/* Form Footer Actions */}
                    <div className="flex justify-end gap-3 border-t border-brand-border pt-4 mt-6">
                        <Button variant="secondary" onClick={onClose} type="button">
                            বাতিল করুন
                        </Button>
                        <Button variant="primary" type="submit" disabled={loading}>
                            {loading ? 'সংরক্ষণ হচ্ছে...' : 'সংরক্ষণ করুন'}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default BloodServiceFormModal;
