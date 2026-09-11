'use client';
import React, { useState } from 'react';
import Button from '../../../components/common/Button';
import Input from '../../../components/common/Input';

export const MarketRateFormModal = ({ isOpen, onClose, onSubmitSuccess }) => {
    const [formData, setFormData] = useState({
        productName: '',
        category: 'চাল ও শস্য',
        unit: 'কেজি',
        price: '',
        previousPrice: '',
        minimumPrice: '',
        maximumPrice: '',
        marketName: 'বাহাদুর বাজার',
        marketLocation: 'দিনাজপুর সদর',
        priceDate: new Date().toISOString().split('T')[0],
        source: 'দিনাজপুর বাজার মনিটরিং সেল',
        image: '',
        description: '',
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
        if (!formData.productName || !formData.price || !formData.marketName) {
            setErrorMsg('অনুগ্রহ করে পণ্যের নাম, দাম এবং বাজারের নাম লিখুন।');
            return;
        }

        setLoading(true);
        try {
            const res = await fetch('http://localhost:5000/api/market-rates', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    price: Number(formData.price),
                    previousPrice: Number(formData.previousPrice) || Number(formData.price),
                    minimumPrice: Number(formData.minimumPrice) || Number(formData.price),
                    maximumPrice: Number(formData.maximumPrice) || Number(formData.price)
                })
            });

            const result = await res.json();
            if (result.success) {
                setFormData({
                    productName: '',
                    category: 'চাল ও শস্য',
                    unit: 'কেজি',
                    price: '',
                    previousPrice: '',
                    minimumPrice: '',
                    maximumPrice: '',
                    marketName: 'বাহাদুর বাজার',
                    marketLocation: 'দিনাজপুর সদর',
                    priceDate: new Date().toISOString().split('T')[0],
                    source: 'দিনাজপুর বাজার মনিটরিং সেল',
                    image: '',
                    description: '',
                    status: 'active'
                });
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
            <div className="bg-white border border-brand-border rounded-xl w-full max-w-2xl p-6 shadow-xl my-8 animate-slideUp">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-brand-border pb-4 mb-5">
                    <div>
                        <h3 className="text-xl font-bold text-brand-black">আজকের বাজার দর এন্ট্রি ফর্ম</h3>
                        <p className="text-xs text-brand-muted">পণ্যের দাম ও বাজার সংক্রান্ত তথ্য যুক্ত করুন</p>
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
                    {/* Row 1: productName & category */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input
                            label="পণ্যের নাম (productName)"
                            name="productName"
                            value={formData.productName}
                            onChange={handleChange}
                            placeholder="e.g. চাল (নাজিরশাইল)"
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
                                <option value="চাল ও শস্য">চাল ও শস্য</option>
                                <option value="শাকসবজি ও মশলা">শাকসবজি ও মশলা</option>
                                <option value="তেল ও চর্বি">তেল ও চর্বি</option>
                                <option value="মাছ ও জলজ">মাছ ও জলজ</option>
                                <option value="মাংস ও ডিম">মাংস ও ডিম</option>
                                <option value="ফলমূল">ফলমূল</option>
                                <option value="অন্যান্য">অন্যান্য</option>
                            </select>
                        </div>
                    </div>

                    {/* Row 2: unit, price, previousPrice */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="flex flex-col gap-1.5 mb-4">
                            <label className="text-sm font-semibold text-brand-black">একক (unit) *</label>
                            <select
                                name="unit"
                                value={formData.unit}
                                onChange={handleChange}
                                className="px-3.5 py-2.5 rounded-md border border-brand-border bg-white text-brand-black text-sm outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal"
                            >
                                <option value="কেজি">কেজি</option>
                                <option value="লিটার">লিটার</option>
                                <option value="ডজন">ডজন</option>
                                <option value="হালি">হালি</option>
                                <option value="পিস">পিস</option>
                                <option value="গ্রাম">গ্রাম</option>
                            </select>
                        </div>
                        <Input
                            label="বর্তমান মূল্য (price - ৳)"
                            type="number"
                            name="price"
                            value={formData.price}
                            onChange={handleChange}
                            placeholder="72"
                            required
                        />
                        <Input
                            label="পূর্বের মূল্য (previousPrice - ৳)"
                            type="number"
                            name="previousPrice"
                            value={formData.previousPrice}
                            onChange={handleChange}
                            placeholder="75"
                        />
                    </div>

                    {/* Row 3: minimumPrice & maximumPrice */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input
                            label="সর্বনিম্ন মূল্য (minimumPrice - ৳)"
                            type="number"
                            name="minimumPrice"
                            value={formData.minimumPrice}
                            onChange={handleChange}
                            placeholder="70"
                        />
                        <Input
                            label="সর্বোচ্চ মূল্য (maximumPrice - ৳)"
                            type="number"
                            name="maximumPrice"
                            value={formData.maximumPrice}
                            onChange={handleChange}
                            placeholder="75"
                        />
                    </div>

                    {/* Row 4: marketName & marketLocation */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input
                            label="বাজারের নাম (marketName)"
                            name="marketName"
                            value={formData.marketName}
                            onChange={handleChange}
                            placeholder="e.g. বাহাদুর বাজার"
                            required
                        />
                        <Input
                            label="বাজারের অবস্থান (marketLocation)"
                            name="marketLocation"
                            value={formData.marketLocation}
                            onChange={handleChange}
                            placeholder="e.g. দিনাজপুর সদর"
                        />
                    </div>

                    {/* Row 5: priceDate & source */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input
                            label="তারিখ (priceDate)"
                            type="date"
                            name="priceDate"
                            value={formData.priceDate}
                            onChange={handleChange}
                            required
                        />
                        <Input
                            label="তথ্য সূত্র (source)"
                            name="source"
                            value={formData.source}
                            onChange={handleChange}
                            placeholder="e.g. বাজার মনিটরিং সেল"
                        />
                    </div>

                    {/* Row 6: image & status */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input
                            label="ছবি লিংক (image URL)"
                            name="image"
                            value={formData.image}
                            onChange={handleChange}
                            placeholder="https://..."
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
                        <label className="text-sm font-semibold text-brand-black">বিবরণ / নোট (description)</label>
                        <textarea
                            name="description"
                            rows={3}
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="পণ্যের গুণগত মান ও সরবরাহ সংক্রান্ত বিশেষ মন্তব্য..."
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

export default MarketRateFormModal;
