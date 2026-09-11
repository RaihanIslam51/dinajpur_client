'use client';
import React, { useState } from 'react';
import Button from '../../../components/common/Button';
import Input from '../../../components/common/Input';

export const HouseRentalFormModal = ({ isOpen, onClose, onSubmitSuccess }) => {
    const [formData, setFormData] = useState({
        title: '',
        propertyType: 'ফ্ল্যাট / এপার্টমেন্ট',
        description: '',
        imagesStr: '',              // Comma-separated image URLs
        address: '',
        area: 'উপশহর',
        location: '',
        bedrooms: '2',
        bathrooms: '2',
        balcony: '1',
        floor: '৩য় তলা',
        totalFloors: '৫ তলা ভবন',
        size: '1100',
        rent: '',
        serviceCharge: '1000',
        advanceAmount: '',
        availableFrom: 'আগামী মাস থেকে',
        furnished: 'Unfurnished',
        parking: 'বাইক ও গাড়ি পার্কিং আছে',
        gas: 'সিলিন্ডার গ্যাস',
        water: '২৪ ঘণ্টা ডিপ টিউবওয়েল পানি',
        electricity: 'ডেসকো প্রি-পেইড পৃথক মিটার',
        contactName: '',
        contactPhone: '',
        ownerId: 'usr_owner_01',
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
        if (!formData.title || !formData.address || !formData.rent || !formData.contactPhone) {
            setErrorMsg('অনুগ্রহ করে শিরোনাম, ঠিকানা, মাসিক ভাড়া এবং যোগাযোগ নম্বর পূরণ করুন।');
            return;
        }

        setLoading(true);

        const imagesArr = formData.imagesStr
            .split(',')
            .map(s => s.trim())
            .filter(Boolean);

        const payload = {
            title: formData.title,
            propertyType: formData.propertyType,
            description: formData.description,
            images: imagesArr.length > 0 ? imagesArr : ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800'],
            address: formData.address,
            area: formData.area,
            location: formData.location,
            bedrooms: Number(formData.bedrooms) || 2,
            bathrooms: Number(formData.bathrooms) || 1,
            balcony: Number(formData.balcony) || 1,
            floor: formData.floor,
            totalFloors: formData.totalFloors,
            size: Number(formData.size) || 1000,
            rent: Number(formData.rent) || 0,
            serviceCharge: Number(formData.serviceCharge) || 0,
            advanceAmount: Number(formData.advanceAmount) || 0,
            availableFrom: formData.availableFrom,
            furnished: formData.furnished,
            parking: formData.parking,
            gas: formData.gas,
            water: formData.water,
            electricity: formData.electricity,
            contactName: formData.contactName,
            contactPhone: formData.contactPhone,
            ownerId: formData.ownerId,
            status: formData.status
        };

        try {
            const res = await fetch('http://localhost:5000/api/house-rentals', {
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
                        <h3 className="text-xl font-bold text-brand-black">বাসা ভাড়ার পোস্ট এন্ট্রি ফর্ম</h3>
                        <p className="text-xs text-brand-muted">দিনাজপুর শহরের বাসা ভাড়ার বিস্তারিত তথ্য প্রদান করুন</p>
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
                    {/* Row 1: title & propertyType */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input
                            label="বাসা ভাড়ার শিরোনাম (title)"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="e.g. ৩ বেডরুমের আলো-বাতাসপূর্ণ ফ্ল্যাট ভাড়া"
                            required
                        />
                        <div className="flex flex-col gap-1.5 mb-4">
                            <label className="text-sm font-semibold text-brand-black">প্রপার্টি টাইপ (propertyType) *</label>
                            <select
                                name="propertyType"
                                value={formData.propertyType}
                                onChange={handleChange}
                                className="px-3.5 py-2.5 rounded-md border border-brand-border bg-white text-brand-black text-sm outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal"
                            >
                                <option value="ফ্ল্যাট / এপার্টমেন্ট">ফ্ল্যাট / এপার্টমেন্ট</option>
                                <option value="সাবলেট">সাবলেট (Sublet)</option>
                                <option value="মেস / সিট">মেস / সিট (Mess)</option>
                                <option value="সম্পূর্ণ বাড়ি">সম্পূর্ণ বাড়ি (Full House)</option>
                                <option value="কমার্শিয়াল স্পেস">কমার্শিয়াল স্পেস (Office/Shop)</option>
                            </select>
                        </div>
                    </div>

                    {/* Row 2: rent, serviceCharge, advanceAmount */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <Input
                            label="মাসিক ভাড়া (rent - ৳)"
                            type="number"
                            name="rent"
                            value={formData.rent}
                            onChange={handleChange}
                            placeholder="12000"
                            required
                        />
                        <Input
                            label="সার্ভিস চার্জ (serviceCharge - ৳)"
                            type="number"
                            name="serviceCharge"
                            value={formData.serviceCharge}
                            onChange={handleChange}
                            placeholder="1000"
                        />
                        <Input
                            label="অগ্রিম জামানত (advanceAmount - ৳)"
                            type="number"
                            name="advanceAmount"
                            value={formData.advanceAmount}
                            onChange={handleChange}
                            placeholder="24000"
                        />
                    </div>

                    {/* Row 3: bedrooms, bathrooms, balcony, size */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        <Input
                            label="বেডরুম (bedrooms)"
                            type="number"
                            name="bedrooms"
                            value={formData.bedrooms}
                            onChange={handleChange}
                            placeholder="3"
                        />
                        <Input
                            label="বাথরুম (bathrooms)"
                            type="number"
                            name="bathrooms"
                            value={formData.bathrooms}
                            onChange={handleChange}
                            placeholder="2"
                        />
                        <Input
                            label="বারান্দা (balcony)"
                            type="number"
                            name="balcony"
                            value={formData.balcony}
                            onChange={handleChange}
                            placeholder="2"
                        />
                        <Input
                            label="আয়তন (size - sqft)"
                            type="number"
                            name="size"
                            value={formData.size}
                            onChange={handleChange}
                            placeholder="1200"
                        />
                    </div>

                    {/* Row 4: floor, totalFloors, availableFrom, furnished */}
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                        <Input
                            label="কত তলা (floor)"
                            name="floor"
                            value={formData.floor}
                            onChange={handleChange}
                            placeholder="৩য় তলা"
                        />
                        <Input
                            label="মোট তলা (totalFloors)"
                            name="totalFloors"
                            value={formData.totalFloors}
                            onChange={handleChange}
                            placeholder="৫ তলা ভবন"
                        />
                        <Input
                            label="খালি হবে (availableFrom)"
                            name="availableFrom"
                            value={formData.availableFrom}
                            onChange={handleChange}
                            placeholder="১লা অক্টোবর"
                        />
                        <div className="flex flex-col gap-1.5 mb-4">
                            <label className="text-sm font-semibold text-brand-black">ফার্নিচার (furnished)</label>
                            <select
                                name="furnished"
                                value={formData.furnished}
                                onChange={handleChange}
                                className="px-3.5 py-2.5 rounded-md border border-brand-border bg-white text-brand-black text-sm outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal"
                            >
                                <option value="Unfurnished">Unfurnished (আসবাবপত্র ছাড়া)</option>
                                <option value="Semi-Furnished">Semi-Furnished (আংশিক)</option>
                                <option value="Full-Furnished">Full-Furnished (সম্পূর্ণ)</option>
                            </select>
                        </div>
                    </div>

                    {/* Row 5: address, area & location */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <Input
                            label="ঠিকানা (address)"
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            placeholder="e.g. রাজবাড়ী মোড়, প্রধান সড়ক"
                            required
                        />
                        <div className="flex flex-col gap-1.5 mb-4">
                            <label className="text-sm font-semibold text-brand-black">এলাকা (area) *</label>
                            <select
                                name="area"
                                value={formData.area}
                                onChange={handleChange}
                                className="px-3.5 py-2.5 rounded-md border border-brand-border bg-white text-brand-black text-sm outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal"
                            >
                                <option value="উপশহর">উপশহর</option>
                                <option value="দিনাজপুর সদর">দিনাজপুর সদর</option>
                                <option value="সুইহারী">সুইহারী</option>
                                <option value="পুলহাট">পুলহাট</option>
                                <option value="বাহাদুর বাজার সংলগ্ন">বাহাদুর বাজার সংলগ্ন</option>
                                <option value="অন্যান্য এলাকা">অন্যান্য এলাকা</option>
                            </select>
                        </div>
                        <Input
                            label="ম্যাপ কোঅর্ডিনেট (location)"
                            name="location"
                            value={formData.location}
                            onChange={handleChange}
                            placeholder="e.g. 25.6411, 88.6388"
                        />
                    </div>

                    {/* Row 6: Utility specs (parking, gas, water, electricity) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input
                            label="পার্কিং সুবিধা (parking)"
                            name="parking"
                            value={formData.parking}
                            onChange={handleChange}
                            placeholder="গাড়ি ও মোটরসাইকেল পার্কিং আছে"
                        />
                        <Input
                            label="গ্যাস সুবিধা (gas)"
                            name="gas"
                            value={formData.gas}
                            onChange={handleChange}
                            placeholder="সিলিন্ডার / লাইন গ্যাস"
                        />
                        <Input
                            label="পানি সুবিধা (water)"
                            name="water"
                            value={formData.water}
                            onChange={handleChange}
                            placeholder="২৪ ঘণ্টা ডিপ ওয়াটার"
                        />
                        <Input
                            label="বিদ্যুৎ সুবিধা (electricity)"
                            name="electricity"
                            value={formData.electricity}
                            onChange={handleChange}
                            placeholder="ডেসকো প্রি-পেইড পৃথক মিটার"
                        />
                    </div>

                    {/* Row 7: contactName, contactPhone, imagesStr */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <Input
                            label="যোগাযোগকারীর নাম (contactName)"
                            name="contactName"
                            value={formData.contactName}
                            onChange={handleChange}
                            placeholder="বাড়িওয়ালার নাম / কেয়ারটেকার"
                            required
                        />
                        <Input
                            label="যোগাযোগ নম্বর (contactPhone)"
                            name="contactPhone"
                            value={formData.contactPhone}
                            onChange={handleChange}
                            placeholder="01700-000000"
                            required
                        />
                        <Input
                            label="ছবি লিংকসমূহ (images - কমা দিয়ে)"
                            name="imagesStr"
                            value={formData.imagesStr}
                            onChange={handleChange}
                            placeholder="https://img1.jpg, https://img2.jpg"
                        />
                    </div>

                    {/* Row 8: description */}
                    <div className="flex flex-col gap-1.5 mb-4">
                        <label className="text-sm font-semibold text-brand-black">বিস্তারিত বিবরণ (description)</label>
                        <textarea
                            name="description"
                            rows={3}
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="বাসা সংক্রান্ত অন্যান্য বৈশিষ্ট্য, নিয়মকানুন বা সুবিধা..."
                            className="px-3.5 py-2.5 rounded-md border border-brand-border bg-white text-brand-black text-sm placeholder:text-brand-muted outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal resize-none"
                        />
                    </div>

                    {/* Submit Actions */}
                    <div className="flex justify-end gap-3 border-t border-brand-border pt-4 mt-6">
                        <Button variant="secondary" onClick={onClose} type="button">
                            বাতিল করুন
                        </Button>
                        <Button variant="primary" type="submit" disabled={loading}>
                            {loading ? 'সংরক্ষণ হচ্ছে...' : 'পোস্ট করুন'}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default HouseRentalFormModal;
