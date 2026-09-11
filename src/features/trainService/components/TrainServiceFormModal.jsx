'use client';

import React, { useState, useEffect } from 'react';
import { FiX, FiSave, FiPlus, FiTrash2, FiGlobe, FiPhone, FiClock, FiCheckCircle } from 'react-icons/fi';

export const TrainServiceFormModal = ({ isOpen, onClose, onSubmit, initialData = null, isSubmitting = false }) => {
    const [activeTab, setActiveTab] = useState('basic');
    const [formData, setFormData] = useState({
        trainName: '',
        trainNumber: '',
        trainType: 'আন্তঃনগর (Intercity)',
        route: 'পঞ্চগড় - দিনাজপুর - ঢাকা',
        startStation: 'পঞ্চগড়',
        endStation: 'ঢাকা (কমলাপুর)',
        stops: ['পঞ্চগড়', 'দিনাজপুর', 'ফুলবাড়ী', 'পার্বতীপুর', 'শান্তাহার', 'নাটোর', 'ঢাকা'],
        departureTime: 'সকাল ০৯:৫০ মি.',
        arrivalTime: 'সন্ধ্যা ০৬:৫০ মি.',
        schedule: ['দৈনিক নিয়মিত চলাচল করে'],
        offDays: ['মঙ্গলবার'],
        ticketPrice: [
            { seatClass: 'শোভন চেয়ার', price: '৪৫০ টাকা' },
            { seatClass: 'স্নিগ্ধা (এসি)', price: '৮৬০ টাকা' }
        ],
        seatClasses: ['শোভন চেয়ার', 'স্নিগ্ধা', 'এসি সিট', 'এসি বার্থ'],
        onlineTicketLink: 'https://eticket.railway.gov.bd',
        counterInfo: 'দিনাজপুর রেলওয়ে স্টেশন টিকিট কাউন্টার, প্ল্যাটফর্ম ১',
        contactNumber: '01711223344',
        status: 'active'
    });

    const [newStop, setNewStop] = useState('');
    const [newOffDay, setNewOffDay] = useState('');

    const availableTrainTypes = [
        'আন্তঃনগর (Intercity)',
        'সুপারফাস্ট আন্তঃনগর (Superfast Intercity)',
        'কম্যুটার / এক্সপ্রেস (Commuter)',
        'মেইল / লোকাল (Mail / Local)'
    ];

    const availableSeatClasses = [
        'শোভন (Shovon)',
        'শোভন চেয়ার (Shovon Chair)',
        'স্নিগ্ধা (Snigdha / AC Chair)',
        'এসি সিট (AC Seat)',
        'এসি বার্থ (AC Berth)',
        'দ্বিতীয় শ্রেণী (2nd Class)'
    ];

    useEffect(() => {
        if (initialData) {
            setFormData({
                trainName: initialData.trainName || initialData.name || initialData.title || '',
                trainNumber: initialData.trainNumber || '',
                trainType: initialData.trainType || 'আন্তঃনগর (Intercity)',
                route: initialData.route || '',
                startStation: initialData.startStation || '',
                endStation: initialData.endStation || '',
                stops: Array.isArray(initialData.stops) && initialData.stops.length > 0
                    ? initialData.stops
                    : ['দিনাজপুর', 'ফুলবাড়ী', 'পার্বতীপুর', 'ঢাকা'],
                departureTime: initialData.departureTime || '',
                arrivalTime: initialData.arrivalTime || '',
                schedule: Array.isArray(initialData.schedule) && initialData.schedule.length > 0
                    ? initialData.schedule
                    : ['দৈনিক নিয়মিত চলাচল করে'],
                offDays: Array.isArray(initialData.offDays)
                    ? initialData.offDays
                    : (initialData.offDay ? [initialData.offDay] : ['মঙ্গলবার']),
                ticketPrice: Array.isArray(initialData.ticketPrice) && initialData.ticketPrice.length > 0
                    ? initialData.ticketPrice
                    : [{ seatClass: 'শোভন চেয়ার', price: '৪৫০ টাকা' }],
                seatClasses: Array.isArray(initialData.seatClasses) && initialData.seatClasses.length > 0
                    ? initialData.seatClasses
                    : ['শোভন চেয়ার', 'স্নিগ্ধা'],
                onlineTicketLink: initialData.onlineTicketLink || 'https://eticket.railway.gov.bd',
                counterInfo: initialData.counterInfo || '',
                contactNumber: initialData.contactNumber || initialData.phone || '',
                status: initialData.status || 'active'
            });
        }
    }, [initialData, isOpen]);

    if (!isOpen) return null;

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleAddStop = () => {
        if (newStop.trim() && !formData.stops.includes(newStop.trim())) {
            setFormData(prev => ({
                ...prev,
                stops: [...prev.stops, newStop.trim()]
            }));
            setNewStop('');
        }
    };

    const handleRemoveStop = (stopToRemove) => {
        setFormData(prev => ({
            ...prev,
            stops: prev.stops.filter(s => s !== stopToRemove)
        }));
    };

    const handleAddOffDay = () => {
        if (newOffDay.trim() && !formData.offDays.includes(newOffDay.trim())) {
            setFormData(prev => ({
                ...prev,
                offDays: [...prev.offDays, newOffDay.trim()]
            }));
            setNewOffDay('');
        }
    };

    const handleRemoveOffDay = (dayToRemove) => {
        setFormData(prev => ({
            ...prev,
            offDays: prev.offDays.filter(d => d !== dayToRemove)
        }));
    };

    const handleSeatClassToggle = (seatClass) => {
        setFormData(prev => ({
            ...prev,
            seatClasses: prev.seatClasses.includes(seatClass)
                ? prev.seatClasses.filter(sc => sc !== seatClass)
                : [...prev.seatClasses, seatClass]
        }));
    };

    const handlePriceChange = (index, field, value) => {
        const updatedPrices = [...formData.ticketPrice];
        updatedPrices[index][field] = value;
        setFormData(prev => ({ ...prev, ticketPrice: updatedPrices }));
    };

    const handleAddPriceRow = () => {
        setFormData(prev => ({
            ...prev,
            ticketPrice: [...prev.ticketPrice, { seatClass: '', price: '' }]
        }));
    };

    const handleRemovePriceRow = (index) => {
        setFormData(prev => ({
            ...prev,
            ticketPrice: prev.ticketPrice.filter((_, i) => i !== index)
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
            <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden border border-slate-200">
                {/* Header */}
                <div className="bg-[#0E7C7B] text-white p-5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <span className="text-2xl">🚆</span>
                        <h2 className="text-xl font-bold">
                            {initialData ? 'ট্রেন সেবা তথ্য আপডেট করুন' : 'নতুন ট্রেন সেবা যুক্ত করুন'}
                        </h2>
                    </div>
                    <button 
                        onClick={onClose}
                        className="p-2 hover:bg-white/20 rounded-full transition-colors"
                    >
                        <FiX className="text-xl" />
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex border-b border-slate-200 bg-slate-50 px-5 gap-2 pt-3">
                    {[
                        { id: 'basic', label: 'ট্রেনের নাম ও নম্বর' },
                        { id: 'route', label: 'রুট, সময়সূচি ও স্টপেজ' },
                        { id: 'fare', label: 'ভাড়া ও আসন বিভাগ' },
                        { id: 'counter', label: 'কাউন্টার ও টিকিট লিংক' }
                    ].map(tab => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => setActiveTab(tab.id)}
                            className={`pb-3 px-4 text-sm font-semibold border-b-2 transition-colors ${
                                activeTab === tab.id
                                    ? 'border-[#0E7C7B] text-[#0E7C7B]'
                                    : 'border-transparent text-slate-600 hover:text-slate-900'
                            }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Form Body */}
                <form onSubmit={handleSubmit} className="p-6 overflow-y-auto flex-1 space-y-5">
                    {/* TAB 1: BASIC INFO */}
                    {activeTab === 'basic' && (
                        <div className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        ট্রেনের নাম <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="trainName"
                                        value={formData.trainName}
                                        onChange={handleInputChange}
                                        required
                                        placeholder="যেমন: একতা এক্সপ্রেস"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        ট্রেন নম্বর <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="trainNumber"
                                        value={formData.trainNumber}
                                        onChange={handleInputChange}
                                        required
                                        placeholder="যেমন: ৭০৫ / ৭০৬"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        ট্রেনের ধরন
                                    </label>
                                    <select
                                        name="trainType"
                                        value={formData.trainType}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm bg-white"
                                    >
                                        {availableTrainTypes.map(type => (
                                            <option key={type} value={type}>{type}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        স্ট্যাটাস
                                    </label>
                                    <select
                                        name="status"
                                        value={formData.status}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm bg-white"
                                    >
                                        <option value="active">সক্রিয় (Active)</option>
                                        <option value="inactive">নিষ্ক্রিয় (Inactive)</option>
                                    </select>
                                </div>
                            </div>

                            {/* Off Days */}
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    সাপ্তাহিক ছুটির দিন / অফ-ডে (Off Days)
                                </label>
                                <div className="flex gap-2 mb-3">
                                    <input
                                        type="text"
                                        value={newOffDay}
                                        onChange={(e) => setNewOffDay(e.target.value)}
                                        placeholder="ছুটির দিন লিখুন (যেমন: মঙ্গলবার)"
                                        className="flex-1 px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                    <button
                                        type="button"
                                        onClick={handleAddOffDay}
                                        className="px-4 py-2 bg-[#0E7C7B] text-white rounded-xl hover:bg-[#0b6362] transition-colors text-sm font-semibold flex items-center gap-1"
                                    >
                                        <FiPlus /> যোগ করুন
                                    </button>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {formData.offDays.map((day, idx) => (
                                        <span key={idx} className="bg-red-50 text-red-600 border border-red-200 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5">
                                            {day}
                                            <button
                                                type="button"
                                                onClick={() => handleRemoveOffDay(day)}
                                                className="hover:text-red-800"
                                            >
                                                &times;
                                            </button>
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* TAB 2: ROUTE & TIMING */}
                    {activeTab === 'route' && (
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1">
                                    ট্রেনের রুট (Route Summary) <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="route"
                                    value={formData.route}
                                    onChange={handleInputChange}
                                    required
                                    placeholder="যেমন: পঞ্চগড় - দিনাজপুর - ঢাকা"
                                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        যাত্রা শুরুর স্টেশন (Start Station)
                                    </label>
                                    <input
                                        type="text"
                                        name="startStation"
                                        value={formData.startStation}
                                        onChange={handleInputChange}
                                        placeholder="পঞ্চগড়"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        গন্তব্য স্টেশন (End Station)
                                    </label>
                                    <input
                                        type="text"
                                        name="endStation"
                                        value={formData.endStation}
                                        onChange={handleInputChange}
                                        placeholder="ঢাকা (কমলাপুর)"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        ছাড়ার সময় (Departure Time)
                                    </label>
                                    <input
                                        type="text"
                                        name="departureTime"
                                        value={formData.departureTime}
                                        onChange={handleInputChange}
                                        placeholder="দিনাজপুর ছাড়ার সময়: রাত ০৯:৫০ মি."
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                                        পৌঁছানোর সময় (Arrival Time)
                                    </label>
                                    <input
                                        type="text"
                                        name="arrivalTime"
                                        value={formData.arrivalTime}
                                        onChange={handleInputChange}
                                        placeholder="ঢাকা পৌঁছানোর সময়: সকাল ০৬:১০ মি."
                                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                </div>
                            </div>

                            {/* Stops List */}
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    যাত্রা বিরতির স্টেশনসমূহ (Train Stops)
                                </label>
                                <div className="flex gap-2 mb-3">
                                    <input
                                        type="text"
                                        value={newStop}
                                        onChange={(e) => setNewStop(e.target.value)}
                                        placeholder="স্টেশনের নাম যোগ করুন"
                                        className="flex-1 px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                    />
                                    <button
                                        type="button"
                                        onClick={handleAddStop}
                                        className="px-4 py-2 bg-[#0E7C7B] text-white rounded-xl hover:bg-[#0b6362] transition-colors text-sm font-semibold flex items-center gap-1"
                                    >
                                        <FiPlus /> যোগ করুন
                                    </button>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {formData.stops.map((stop, idx) => (
                                        <span key={idx} className="bg-slate-100 text-slate-700 border border-slate-300 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5">
                                            {idx + 1}. {stop}
                                            <button
                                                type="button"
                                                onClick={() => handleRemoveStop(stop)}
                                                className="hover:text-red-500"
                                            >
                                                &times;
                                            </button>
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* TAB 3: FARE & SEAT CLASSES */}
                    {activeTab === 'fare' && (
                        <div className="space-y-5">
                            {/* Seat Classes Toggle */}
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    উপলব্ধ আসন শ্রেণীসমূহ (Available Seat Classes)
                                </label>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                                    {availableSeatClasses.map((seatClass) => {
                                        const isSelected = formData.seatClasses.includes(seatClass);
                                        return (
                                            <button
                                                type="button"
                                                key={seatClass}
                                                onClick={() => handleSeatClassToggle(seatClass)}
                                                className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-all text-left flex items-center justify-between ${
                                                    isSelected
                                                        ? 'bg-emerald-50 border-[#0E7C7B] text-[#0E7C7B]'
                                                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                                                }`}
                                            >
                                                <span>{seatClass}</span>
                                                {isSelected && <FiCheckCircle className="text-[#0E7C7B]" />}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Ticket Price List */}
                            <div>
                                <div className="flex items-center justify-between mb-2">
                                    <label className="block text-sm font-semibold text-slate-700">
                                        শ্রেণীভিত্তিক টিকিট মূল্য (Ticket Fare Rates)
                                    </label>
                                    <button
                                        type="button"
                                        onClick={handleAddPriceRow}
                                        className="text-xs font-semibold text-[#0E7C7B] hover:underline flex items-center gap-1"
                                    >
                                        <FiPlus /> নতুন শ্রেণি ও ভাড়া যোগ করুন
                                    </button>
                                </div>
                                <div className="space-y-2">
                                    {formData.ticketPrice.map((item, index) => (
                                        <div key={index} className="flex gap-2 items-center bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                                            <input
                                                type="text"
                                                placeholder="আসন শ্রেণী (যেমন: স্নিগ্ধা)"
                                                value={item.seatClass}
                                                onChange={(e) => handlePriceChange(index, 'seatClass', e.target.value)}
                                                className="flex-1 px-3 py-1.5 border border-slate-300 rounded-lg text-sm"
                                            />
                                            <input
                                                type="text"
                                                placeholder="ভাড়া (যেমন: ৮৬০ টাকা)"
                                                value={item.price}
                                                onChange={(e) => handlePriceChange(index, 'price', e.target.value)}
                                                className="w-40 px-3 py-1.5 border border-slate-300 rounded-lg text-sm"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => handleRemovePriceRow(index)}
                                                className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                            >
                                                <FiTrash2 />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* TAB 4: COUNTER & ONLINE TICKET */}
                    {activeTab === 'counter' && (
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1">
                                    অনলাইন টিকিট কাটার লিংক (Railway e-Ticket Link)
                                </label>
                                <input
                                    type="url"
                                    name="onlineTicketLink"
                                    value={formData.onlineTicketLink}
                                    onChange={handleInputChange}
                                    placeholder="https://eticket.railway.gov.bd"
                                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1">
                                    রেলওয়ে স্টেশন ও টিকিট কাউন্টার তথ্য
                                </label>
                                <textarea
                                    name="counterInfo"
                                    rows={3}
                                    value={formData.counterInfo}
                                    onChange={handleInputChange}
                                    placeholder="দিনাজপুর রেলওয়ে স্টেশন টিকিট কাউন্টার, প্ল্যাটফর্ম ১..."
                                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1">
                                    স্টেশন / তথ্য কেন্দ্র মোবাইল নম্বর
                                </label>
                                <input
                                    type="text"
                                    name="contactNumber"
                                    value={formData.contactNumber}
                                    onChange={handleInputChange}
                                    placeholder="01711223344"
                                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#0E7C7B] outline-none text-sm"
                                />
                            </div>
                        </div>
                    )}

                    {/* Submit Footer */}
                    <div className="pt-4 border-t border-slate-200 flex justify-end gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-5 py-2.5 border border-slate-300 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors text-sm font-semibold"
                        >
                            বাতিল
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="px-6 py-2.5 bg-[#0E7C7B] text-white rounded-xl hover:bg-[#0b6362] transition-colors text-sm font-semibold flex items-center gap-2 shadow-md disabled:opacity-50"
                        >
                            <FiSave />
                            {isSubmitting ? 'সংরক্ষণ হচ্ছে...' : (initialData ? 'আপডেট করুন' : 'সংরক্ষণ করুন')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default TrainServiceFormModal;
