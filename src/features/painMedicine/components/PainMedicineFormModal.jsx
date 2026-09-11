'use client';
import React, { useState } from 'react';
import { FiX, FiPlus, FiTrash, FiCheckCircle } from 'react-icons/fi';

const UPAZILAS = [
    'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const PAIN_CATEGORIES = [
    'পেইন মেডিসিন & ইন্টারভেনশনাল ব্যথা বিশেষজ্ঞ',
    'কোমর, ঘাড় & হাঁটু ব্যথা ক্লিনিক',
    'মাইগ্রেন, ট্রাইজেমিনাল & স্নায়ু ব্যথা',
    'পিআরপি (PRP) & জয়েন্ট ইনজেকশন কেয়ার',
    'ক্যান্সার পেইন & প্যালিয়েটিভ কেয়ার',
    'পোস্ট-সার্জারি & দীর্ঘমেয়াদী ব্যথা'
];

export default function PainMedicineFormModal({ isOpen, onClose, onSuccess }) {
    const [formData, setFormData] = useState({
        name: '',
        degrees: '',
        hospitalAffiliation: '',
        phone: '',
        alternatePhone: '',
        photo: '',
        serviceType: 'পেইন মেডিসিন & ইন্টারভেনশনাল ব্যথা বিশেষজ্ঞ',
        experienceYears: 5,
        visitingFee: 800,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:০০',
        upazila: 'দিনাজপুর সদর',
        address: '',
        description: '',
        specialties: ['']
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    if (!isOpen) return null;

    const handleSpecialtyChange = (index, value) => {
        const updated = [...formData.specialties];
        updated[index] = value;
        setFormData({ ...formData, specialties: updated });
    };

    const addSpecialtyField = () => {
        setFormData({ ...formData, specialties: [...formData.specialties, ''] });
    };

    const removeSpecialtyField = (index) => {
        const updated = formData.specialties.filter((_, i) => i !== index);
        setFormData({ ...formData, specialties: updated });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const cleanedSpecialties = formData.specialties.filter(s => s.trim() !== '');
            const payload = {
                ...formData,
                specialties: cleanedSpecialties,
                district: 'দিনাজপুর'
            };

            const res = await fetch('http://localhost:5000/api/pain-medicine', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            const data = await res.json();
            if (res.ok && data.success) {
                if (onSuccess) onSuccess();
            } else {
                setError(data.message || 'নিবন্ধন প্রক্রিয়া ব্যর্থ হয়েছে');
            }
        } catch (err) {
            console.error('Submit PainMedicine Form Error:', err);
            setError('সার্ভারে যোগাযোগ করতে সমস্যা হচ্ছে');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
            <div className="relative w-full max-w-2xl bg-slate-900 border border-red-800/50 rounded-3xl shadow-2xl overflow-hidden my-8 text-slate-100">
                {/* Header */}
                <div className="bg-gradient-to-r from-red-950 via-rose-950 to-slate-900 p-6 border-b border-red-800/40 flex items-center justify-between">
                    <div>
                        <h3 className="text-xl font-bold text-white">ব্যথা বিশেষজ্ঞ / পেইন ক্লিনিক নিবন্ধন</h3>
                        <p className="text-xs text-red-300 mt-0.5">আপনার নাম বা পেইন সেন্টারের তথ্য প্ল্যাটফর্মে যুক্ত করুন</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-slate-400 hover:text-white bg-slate-900/60 p-2 rounded-full border border-slate-700/50 transition-colors"
                    >
                        <FiX className="text-xl" />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto text-xs">
                    {error && (
                        <div className="bg-red-950/80 border border-red-800 text-red-300 p-3 rounded-xl">
                            {error}
                        </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-slate-300 font-semibold mb-1">ডাক্তার / সেন্টারের নাম *</label>
                            <input
                                type="text"
                                required
                                placeholder="ডাঃ মোঃ মোখলেছুর রহমান"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-red-500"
                            />
                        </div>

                        <div>
                            <label className="block text-slate-300 font-semibold mb-1">সেবার ধরণ *</label>
                            <select
                                value={formData.serviceType}
                                onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-red-500"
                            >
                                {PAIN_CATEGORIES.map(c => (
                                    <option key={c} value={c}>{c}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-slate-300 font-semibold mb-1">ডিগ্রী & শিক্ষাগত যোগ্যতা *</label>
                        <input
                            type="text"
                            required
                            placeholder="MBBS, FCPS (Anesthesiology), MD (Pain Medicine)"
                            value={formData.degrees}
                            onChange={(e) => setFormData({ ...formData, degrees: e.target.value })}
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-red-500"
                        />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-slate-300 font-semibold mb-1">বর্তমান কর্মস্থল / হাসপাতাল</label>
                            <input
                                type="text"
                                placeholder="দিনাজপুর এম আব্দুর রহিম মেডিকেল কলেজ"
                                value={formData.hospitalAffiliation}
                                onChange={(e) => setFormData({ ...formData, hospitalAffiliation: e.target.value })}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-red-500"
                            />
                        </div>

                        <div>
                            <label className="block text-slate-300 font-semibold mb-1">অভিজ্ঞতা (বছর)</label>
                            <input
                                type="number"
                                value={formData.experienceYears}
                                onChange={(e) => setFormData({ ...formData, experienceYears: parseInt(e.target.value) || 0 })}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-red-500"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-slate-300 font-semibold mb-1">মোবাইল নম্বর *</label>
                            <input
                                type="text"
                                required
                                placeholder="01711-XXXXXX"
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-red-500"
                            />
                        </div>

                        <div>
                            <label className="block text-slate-300 font-semibold mb-1">বিকল্প নম্বর</label>
                            <input
                                type="text"
                                placeholder="01819-XXXXXX"
                                value={formData.alternatePhone}
                                onChange={(e) => setFormData({ ...formData, alternatePhone: e.target.value })}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-red-500"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-slate-300 font-semibold mb-1">উপজেলা *</label>
                            <select
                                value={formData.upazila}
                                onChange={(e) => setFormData({ ...formData, upazila: e.target.value })}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-red-500"
                            >
                                {UPAZILAS.map(u => (
                                    <option key={u} value={u}>{u}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-slate-300 font-semibold mb-1">চেম্বারের ফি (টাকা)</label>
                            <input
                                type="number"
                                value={formData.visitingFee}
                                onChange={(e) => setFormData({ ...formData, visitingFee: parseInt(e.target.value) || 0 })}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-red-500"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-slate-300 font-semibold mb-1">রোগী দেখার সময়</label>
                            <input
                                type="text"
                                placeholder="বিকাল ৪:০০ - রাত ৮:০০"
                                value={formData.chamberTime}
                                onChange={(e) => setFormData({ ...formData, chamberTime: e.target.value })}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-red-500"
                            />
                        </div>

                        <div>
                            <label className="block text-slate-300 font-semibold mb-1">ছবি ইউআরএল (Photo URL)</label>
                            <input
                                type="text"
                                placeholder="https://..."
                                value={formData.photo}
                                onChange={(e) => setFormData({ ...formData, photo: e.target.value })}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-red-500"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-slate-300 font-semibold mb-1">চেম্বারের বিস্তারিত ঠিকানা *</label>
                        <input
                            type="text"
                            required
                            placeholder="মেডিক্যাল মোড়, পেইন কেয়ার সেন্টার, দিনাজপুর সদর"
                            value={formData.address}
                            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-red-500"
                        />
                    </div>

                    {/* Specialties Dynamic list */}
                    <div>
                        <div className="flex items-center justify-between mb-1">
                            <label className="text-slate-300 font-semibold">বিশেষায়িত সেবাসমূহ (Specialties)</label>
                            <button
                                type="button"
                                onClick={addSpecialtyField}
                                className="text-red-400 hover:text-red-300 flex items-center gap-1 text-[11px]"
                            >
                                <FiPlus /> আরও যুক্ত করুন
                            </button>
                        </div>
                        {formData.specialties.map((spec, idx) => (
                            <div key={idx} className="flex items-center gap-2 mb-2">
                                <input
                                    type="text"
                                    placeholder="যেমন: কোমর ব্যথার সি-আরম গাইডেড নার্ভ ব্লক ইনজেকশন"
                                    value={spec}
                                    onChange={(e) => handleSpecialtyChange(idx, e.target.value)}
                                    className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-slate-200 focus:outline-none focus:border-red-500"
                                />
                                {formData.specialties.length > 1 && (
                                    <button
                                        type="button"
                                        onClick={() => removeSpecialtyField(idx)}
                                        className="text-slate-500 hover:text-red-400 p-1"
                                    >
                                        <FiTrash />
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>

                    <div>
                        <label className="block text-slate-300 font-semibold mb-1">সংক্ষিপ্ত বিবরণ</label>
                        <textarea
                            rows={3}
                            placeholder="আপনার চিকিৎসা অভিজ্ঞতা ও সেবা সম্পর্কিত তথ্য..."
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-red-500"
                        ></textarea>
                    </div>

                    <div className="pt-4 border-t border-slate-800 flex items-center justify-end gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-semibold transition-colors"
                        >
                            বাতিল
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="px-5 py-2 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white rounded-xl font-semibold shadow-lg shadow-red-950 transition-all flex items-center gap-2"
                        >
                            {loading ? 'জমা দেওয়া হচ্ছে...' : <><FiCheckCircle /> তথ্য জমা দিন</>}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
