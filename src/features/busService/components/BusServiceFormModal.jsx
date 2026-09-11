'use client';
import React, { useState } from 'react';
import Button from '../../../components/common/Button';
import Input from '../../../components/common/Input';

export const BusServiceFormModal = ({ isOpen, onClose, onSubmitSuccess }) => {
    const [formData, setFormData] = useState({
        name: '',
        serviceType: 'এসি স্কা নিয়ে (AC Scania / Hyundai)',
        description: '',
        phone: '',
        address: 'কেন্দ্রীয় বাস টার্মিনাল, দিনাজপুর',
        route: 'দিনাজপুর ⇄ ঢাকা',
        startPoint: 'দিনাজপুর বাস টার্মিনাল',
        endPoint: 'গাবতলী / মহাখালী, ঢাকা',
        stopsStr: 'ফুলবাড়ী, বিরামপুর, গোবیندগঞ্জ, বগুড়া', // Comma-separated
        fare: '',
        rent: '',
        scheduleStr: '07:30 AM, 10:00 AM, 09:30 PM, 10:45 PM', // Comma-separated
        vehicleType: 'Hyundai Universe AC Coach',
        availability: 'প্রতিদিন সচল',
        location: 'দিনাজপুর টার্মিনাল',
        status: 'active'
    });

    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');

    if (!isOpen) return null;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMsg('');
        if (!formData.name || !formData.route || !formData.phone || !formData.fare) {
            setErrorMsg('অনুগ্রহ করে বাসের নাম, রুটের বিবরণ, ফোন নম্বর এবং ভাড়া লিখুন।');
            return;
        }

        setLoading(true);

        const stopsArr = formData.stopsStr
            .split(',')
            .map(s => s.trim())
            .filter(Boolean);

        const scheduleArr = formData.scheduleStr
            .split(',')
            .map(s => s.trim())
            .filter(Boolean);

        const payload = {
            name: formData.name,
            serviceType: formData.serviceType,
            description: formData.description,
            phone: formData.phone,
            address: formData.address,
            route: formData.route,
            startPoint: formData.startPoint,
            endPoint: formData.endPoint,
            stops: stopsArr,
            fare: Number(formData.fare) || 0,
            rent: Number(formData.rent) || 0,
            schedule: scheduleArr,
            vehicleType: formData.vehicleType,
            availability: formData.availability,
            location: formData.location,
            status: formData.status
        };

        try {
            const res = await fetch('http://localhost:5000/api/bus-services', {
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
                        <h3 className="text-xl font-bold text-brand-black">বাস সেবা এন্ট্রি ফর্ম</h3>
                        <p className="text-xs text-brand-muted">বাস কোম্পানি, রুট ও সময়সূচীর তথ্য যুক্ত করুন</p>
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
                    {/* Row 1: name & serviceType */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input
                            label="বাস কোম্পানি / সার্ভিস নাম (name)"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="e.g. এস আর ট্রাভেলস (SR Travels)"
                            required
                        />
                        <div className="flex flex-col gap-1.5 mb-4">
                            <label className="text-sm font-semibold text-brand-black">সার্ভিস টাইপ (serviceType) *</label>
                            <select
                                name="serviceType"
                                value={formData.serviceType}
                                onChange={handleChange}
                                className="px-3.5 py-2.5 rounded-md border border-brand-border bg-white text-brand-black text-sm outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal"
                            >
                                <option value="এসি স্কা নিয়ে (AC Scania / Hyundai)">এসি স্কা নিয়ে (AC Scania / Hyundai)</option>
                                <option value="নন-এসি চেয়ার কোচ (Non-AC Deluxe)">নন-এসি চেয়ার কোচ (Non-AC Deluxe)</option>
                                <option value="এসি ও নন-এসি বোথ">এসি ও নন-এসি বোথ</option>
                                <option value="লোকাল ডাইরেক্ট গেইটলক">লোকাল ডাইরেক্ট গেইটলক</option>
                                <option value="অন্যান্য">অন্যান্য</option>
                            </select>
                        </div>
                    </div>

                    {/* Row 2: route, startPoint, endPoint */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <Input
                            label="রুটের নাম (route)"
                            name="route"
                            value={formData.route}
                            onChange={handleChange}
                            placeholder="e.g. দিনাজপুর ⇄ ঢাকা"
                            required
                        />
                        <Input
                            label="যাত্রার স্থান (startPoint)"
                            name="startPoint"
                            value={formData.startPoint}
                            onChange={handleChange}
                            placeholder="দিনাজপুর টার্মিনাল"
                            required
                        />
                        <Input
                            label="গন্তব্য স্থান (endPoint)"
                            name="endPoint"
                            value={formData.endPoint}
                            onChange={handleChange}
                            placeholder="মহাখালী / গাবতলী"
                            required
                        />
                    </div>

                    {/* Row 3: fare, rent, vehicleType */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <Input
                            label="টিকিটের ভাড়া (fare - ৳)"
                            type="number"
                            name="fare"
                            value={formData.fare}
                            onChange={handleChange}
                            placeholder="1200"
                            required
                        />
                        <Input
                            label="রিজার্ভ ভাড়া (rent - ৳)"
                            type="number"
                            name="rent"
                            value={formData.rent}
                            onChange={handleChange}
                            placeholder="25000 (ঐচ্ছিক)"
                        />
                        <Input
                            label="যানবাহনের ধরন (vehicleType)"
                            name="vehicleType"
                            value={formData.vehicleType}
                            onChange={handleChange}
                            placeholder="Hyundai Universe AC"
                        />
                    </div>

                    {/* Row 4: phone, address, location */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <Input
                            label="কাউন্টার ফোন (phone)"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="01711-000000"
                            required
                        />
                        <Input
                            label="কাউন্টার ঠিকানা (address)"
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            placeholder="বাস টার্মিনাল কাউন্টার, দিনাজপুর"
                        />
                        <Input
                            label="টার্মিনাল লোকেশন (location)"
                            name="location"
                            value={formData.location}
                            onChange={handleChange}
                            placeholder="দিনাজপুর সেন্ট্রাল টার্মিনাল"
                        />
                    </div>

                    {/* Row 5: scheduleStr & stopsStr */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input
                            label="সময়সূচী (schedule - কমা দিয়ে)"
                            name="scheduleStr"
                            value={formData.scheduleStr}
                            onChange={handleChange}
                            placeholder="07:30 AM, 10:00 AM, 09:30 PM"
                        />
                        <Input
                            label="মধ্যবর্তী স্টপেজসমূহ (stops - কমা দিয়ে)"
                            name="stopsStr"
                            value={formData.stopsStr}
                            onChange={handleChange}
                            placeholder="ফুলবাড়ী, বিরামপুর, বগুড়া"
                        />
                    </div>

                    {/* Row 6: availability, status, description */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input
                            label="উপলব্ধতা (availability)"
                            name="availability"
                            value={formData.availability}
                            onChange={handleChange}
                            placeholder="প্রতিদিন সচল / শুক্রবার বাদে"
                        />
                        <div className="flex flex-col gap-1.5 mb-4">
                            <label className="text-sm font-semibold text-brand-black">স্ট্যাটাস (status)</label>
                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                className="px-3.5 py-2.5 rounded-md border border-brand-border bg-white text-brand-black text-sm outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal"
                            >
                                <option value="active">Active (সক্রিয়)</option>
                                <option value="pending">Pending (অপেক্ষমান)</option>
                                <option value="archived">Archived (আর্কাইভ)</option>
                            </select>
                        </div>
                    </div>

                    {/* Row 7: description */}
                    <div className="flex flex-col gap-1.5 mb-4">
                        <label className="text-sm font-semibold text-brand-black">বিবরণ (description)</label>
                        <textarea
                            name="description"
                            rows={3}
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="বাসের আসন ব্যবস্থা, অনলাইন বুকিং বা অতিরিক্ত তথ্যাদি..."
                            className="px-3.5 py-2.5 rounded-md border border-brand-border bg-white text-brand-black text-sm placeholder:text-brand-muted outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal resize-none"
                        />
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

export default BusServiceFormModal;
