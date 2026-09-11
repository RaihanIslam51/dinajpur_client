'use client';
import React, { useState } from 'react';
import Button from '../../../components/common/Button';
import Input from '../../../components/common/Input';

export const TouristPlaceFormModal = ({ isOpen, onClose, onSubmitSuccess }) => {
    const [formData, setFormData] = useState({
        name: '',
        category: 'ঐতিহাসিক ও প্রত্নতাত্ত্বিক',
        description: '',
        shortDescription: '',
        imagesStr: '',          // Comma-separated image URLs
        coverImage: '',
        address: '',
        area: 'দিনাজপুর সদর',
        location: '',           // Lat, Lng or Google Map link
        openingTime: '09:00 AM',
        closingTime: '05:00 PM',
        entryFee: '',
        contactNumber: '',
        facilitiesStr: 'পার্কিং ব্যবস্থা, পিকনিক স্পট, প্রসাধনাগার', // Comma-separated facilities
        bestTimeToVisit: 'অক্টোবর থেকে মার্চ (শীতকাল)',
        howToGo: '',
        nearbyPlacesStr: '',    // Comma-separated nearby places
        isFeatured: false,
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
        if (!formData.name || !formData.category || !formData.address || !formData.area) {
            setErrorMsg('অনুগ্রহ করে নাম, ক্যাটাগরি, ঠিকানা এবং এলাকা সঠিকভাবে পূরণ করুন।');
            return;
        }

        setLoading(true);

        const imagesArr = formData.imagesStr
            .split(',')
            .map(s => s.trim())
            .filter(Boolean);

        const facilitiesArr = formData.facilitiesStr
            .split(',')
            .map(s => s.trim())
            .filter(Boolean);

        const nearbyArr = formData.nearbyPlacesStr
            .split(',')
            .map(s => s.trim())
            .filter(Boolean);

        const payload = {
            name: formData.name,
            category: formData.category,
            description: formData.description,
            shortDescription: formData.shortDescription,
            images: imagesArr.length > 0 ? imagesArr : (formData.coverImage ? [formData.coverImage] : []),
            coverImage: formData.coverImage || imagesArr[0] || 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800',
            address: formData.address,
            area: formData.area,
            location: formData.location,
            openingTime: formData.openingTime,
            closingTime: formData.closingTime,
            entryFee: Number(formData.entryFee) || 0,
            contactNumber: formData.contactNumber,
            facilities: facilitiesArr,
            bestTimeToVisit: formData.bestTimeToVisit,
            howToGo: formData.howToGo,
            nearbyPlaces: nearbyArr,
            isFeatured: formData.isFeatured,
            isVerified: formData.isVerified,
            status: formData.status
        };

        try {
            const res = await fetch('http://localhost:5000/api/tourist-places', {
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
                        <h3 className="text-xl font-bold text-brand-black">নতুন দর্শনীয় স্থান এন্ট্রি ফর্ম</h3>
                        <p className="text-xs text-brand-muted">দিনাজপুরের পর্যটন স্পটের বিস্তারিত তথ্য যুক্ত করুন</p>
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
                    {/* Row 1: name & category */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input
                            label="দর্শনীয় স্থানের নাম (name)"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="e.g. রামসাগর জাতীয় উদ্যান"
                            required
                        />
                        <div className="flex flex-col gap-1.5 mb-4">
                            <label className="text-sm font-semibold text-brand-black">ক্যাটাগরি (category) *</label>
                            <select
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                className="px-3.5 py-2.5 rounded-md border border-brand-border bg-white text-brand-black text-sm outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal"
                            >
                                <option value="ঐতিহাসিক ও প্রত্নতাত্ত্বিক">ঐতিহাসিক ও প্রত্নতাত্ত্বিক</option>
                                <option value="প্রাকৃতিক সৌন্দর্য ও দিঘি">প্রাকৃতিক সৌন্দর্য ও দিঘি</option>
                                <option value="বিনোদন পার্ক">বিনোদন পার্ক</option>
                                <option value="ধর্মীয় স্থান">ধর্মীয় স্থান</option>
                                <option value="বনায়ন ও অভয়ারণ্য">বনায়ন ও অভয়ারণ্য</option>
                                <option value="অন্যান্য">অন্যান্য</option>
                            </select>
                        </div>
                    </div>

                    {/* Row 2: shortDescription */}
                    <Input
                        label="সংক্ষিপ্ত বিবরণ (shortDescription)"
                        name="shortDescription"
                        value={formData.shortDescription}
                        onChange={handleChange}
                        placeholder="এক লাইনে আকর্ষণীয় মূল বক্তব্য..."
                    />

                    {/* Row 3: description */}
                    <div className="flex flex-col gap-1.5 mb-4">
                        <label className="text-sm font-semibold text-brand-black">বিস্তারিত বিবরণ (description)</label>
                        <textarea
                            name="description"
                            rows={3}
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="স্থানটির ইতিহাস, সৌন্দর্য ও দর্শনার্থীদের জন্য পরামর্শ..."
                            className="px-3.5 py-2.5 rounded-md border border-brand-border bg-white text-brand-black text-sm placeholder:text-brand-muted outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal resize-none"
                        />
                    </div>

                    {/* Row 4: coverImage & imagesStr */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input
                            label="কভার ছবি URL (coverImage)"
                            name="coverImage"
                            value={formData.coverImage}
                            onChange={handleChange}
                            placeholder="https://images.unsplash.com/..."
                        />
                        <Input
                            label="গ্যালারি ছবিসমূহ (images - কমা দিয়ে লিখুন)"
                            name="imagesStr"
                            value={formData.imagesStr}
                            onChange={handleChange}
                            placeholder="https://img1.jpg, https://img2.jpg"
                        />
                    </div>

                    {/* Row 5: address, area & location */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <Input
                            label="ঠিকানা (address)"
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            placeholder="e.g. কান্তনগর, কাহারোল"
                            required
                        />
                        <div className="flex flex-col gap-1.5 mb-4">
                            <label className="text-sm font-semibold text-brand-black">উপজেলা / এলাকা (area) *</label>
                            <select
                                name="area"
                                value={formData.area}
                                onChange={handleChange}
                                className="px-3.5 py-2.5 rounded-md border border-brand-border bg-white text-brand-black text-sm outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal"
                            >
                                <option value="দিনাজপুর সদর">দিনাজপুর সদর</option>
                                <option value="কাহারোল">কাহারোল</option>
                                <option value="নবাবগঞ্জ">নবাবগঞ্জ</option>
                                <option value="বীরগঞ্জ">বীরগঞ্জ</option>
                                <option value="ফুলবাড়ী">ফুলবাড়ী</option>
                                <option value="পার্বতীপুর">পার্বতীপুর</option>
                                <option value="বিরামপুর">বিরামপুর</option>
                                <option value="বোদা / অন্যান্য">অন্যান্য</option>
                            </select>
                        </div>
                        <Input
                            label="ম্যাপ অবস্থান / কোঅর্ডিনেট (location)"
                            name="location"
                            value={formData.location}
                            onChange={handleChange}
                            placeholder="e.g. 25.5492, 88.6291"
                        />
                    </div>

                    {/* Row 6: openingTime, closingTime, entryFee */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <Input
                            label="খোলা হওয়ার সময় (openingTime)"
                            name="openingTime"
                            value={formData.openingTime}
                            onChange={handleChange}
                            placeholder="09:00 AM"
                        />
                        <Input
                            label="বন্ধ হওয়ার সময় (closingTime)"
                            name="closingTime"
                            value={formData.closingTime}
                            onChange={handleChange}
                            placeholder="06:00 PM"
                        />
                        <Input
                            label="প্রবেশ ফি (entryFee - ৳)"
                            type="number"
                            name="entryFee"
                            value={formData.entryFee}
                            onChange={handleChange}
                            placeholder="30 (ফ্রি হলে 0)"
                        />
                    </div>

                    {/* Row 7: contactNumber & bestTimeToVisit */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input
                            label="যোগাযোগ নম্বর (contactNumber)"
                            name="contactNumber"
                            value={formData.contactNumber}
                            onChange={handleChange}
                            placeholder="01700-000000"
                        />
                        <Input
                            label="উপযুক্ত সময় (bestTimeToVisit)"
                            name="bestTimeToVisit"
                            value={formData.bestTimeToVisit}
                            onChange={handleChange}
                            placeholder="e.g. অক্টোবর থেকে মার্চ"
                        />
                    </div>

                    {/* Row 8: facilitiesStr & nearbyPlacesStr */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input
                            label="সুযোগ-সুবিধা (facilities - কমা দিয়ে)"
                            name="facilitiesStr"
                            value={formData.facilitiesStr}
                            onChange={handleChange}
                            placeholder="পার্কিং, রেস্টুরেন্ট, টয়লেট"
                        />
                        <Input
                            label="আশেপাশের স্থান (nearbyPlaces - কমা দিয়ে)"
                            name="nearbyPlacesStr"
                            value={formData.nearbyPlacesStr}
                            onChange={handleChange}
                            placeholder="কান্তজীর মন্দির, নয়াবাদ মসজিদ"
                        />
                    </div>

                    {/* Row 9: howToGo */}
                    <div className="flex flex-col gap-1.5 mb-4">
                        <label className="text-sm font-semibold text-brand-black">যাতায়াত মাধ্যম (howToGo)</label>
                        <textarea
                            name="howToGo"
                            rows={2}
                            value={formData.howToGo}
                            onChange={handleChange}
                            placeholder="দিনাজপুর শহর থেকে যানবাহন বা রুট নির্দেশিকা..."
                            className="px-3.5 py-2.5 rounded-md border border-brand-border bg-white text-brand-black text-sm placeholder:text-brand-muted outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal resize-none"
                        />
                    </div>

                    {/* Row 10: Checkboxes & Status */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center bg-gray-50 p-4 border border-brand-border rounded-lg">
                        <label className="flex items-center gap-2 text-sm font-semibold text-brand-black cursor-pointer">
                            <input
                                type="checkbox"
                                name="isFeatured"
                                checked={formData.isFeatured}
                                onChange={handleChange}
                                className="w-4 h-4 text-brand-teal rounded"
                            />
                            ⭐ ফিচার্ড স্পট (Featured)
                        </label>

                        <label className="flex items-center gap-2 text-sm font-semibold text-brand-black cursor-pointer">
                            <input
                                type="checkbox"
                                name="isVerified"
                                checked={formData.isVerified}
                                onChange={handleChange}
                                className="w-4 h-4 text-brand-teal rounded"
                            />
                            ✅ যাচাইকৃত স্থান (Verified)
                        </label>

                        <div className="flex items-center gap-2">
                            <label className="text-xs font-semibold text-brand-black">স্ট্যাটাস:</label>
                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                className="px-2.5 py-1.5 rounded-md border border-brand-border bg-white text-brand-black text-xs outline-none"
                            >
                                <option value="active">Active</option>
                                <option value="pending">Pending</option>
                                <option value="archived">Archived</option>
                            </select>
                        </div>
                    </div>

                    {/* Submit Actions */}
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

export default TouristPlaceFormModal;
