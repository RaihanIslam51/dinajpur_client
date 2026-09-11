'use client';
import React from 'react';
import Badge from '../../../components/common/Badge';

export const BloodServiceDetailModal = ({ item, onClose }) => {
    if (!item) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-black/40 backdrop-blur-xs animate-fadeIn overflow-y-auto">
            <div className="bg-white border border-brand-border rounded-xl w-full max-w-2xl p-6 sm:p-8 shadow-xl my-8 animate-slideUp">
                {/* Header */}
                <div className="flex items-start justify-between border-b border-brand-border pb-4 mb-5">
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-full bg-red-600 text-white flex flex-col items-center justify-center font-extrabold shadow-md flex-shrink-0">
                            <span className="text-xl leading-none">{item.bloodGroup}</span>
                            <span className="text-[10px] uppercase font-medium">Group</span>
                        </div>
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <Badge variant="teal">{item.serviceType}</Badge>
                                {item.isVerified && <span className="bg-emerald-100 text-emerald-800 text-xs px-2 py-0.5 rounded font-bold">✓ স্মার্ট সিটি ভেরিফায়েড</span>}
                            </div>
                            <h2 className="text-xl sm:text-2xl font-bold text-brand-black">{item.name}</h2>
                            <p className="text-xs text-brand-muted">📍 {item.address}, {item.area}</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-brand-muted hover:text-brand-black text-2xl font-bold px-2"
                    >
                        ✕
                    </button>
                </div>

                {/* Status Box */}
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div>
                        <span className="text-xs text-red-600 font-bold block">জরুরি রক্তদানের তথ্য:</span>
                        <span className="text-sm font-extrabold text-brand-black">
                            {item.availableForEmergency ? '🚑 যেকোনো সময়ে জরুরি রক্তদানে প্রস্তুত' : 'পরিকল্পিত ডোনেশনে উপলব্ধ'}
                        </span>
                        <span className="text-xs text-brand-muted block mt-0.5">উপলব্ধতা: {item.availability}</span>
                    </div>
                    <div className="bg-white border border-red-300 px-4 py-2 rounded-md text-center w-full sm:w-auto">
                        <span className="text-[11px] text-brand-muted block">সর্বশেষ রক্তদান:</span>
                        <span className="text-sm font-bold text-red-600">{item.lastDonationDate || 'N/A'}</span>
                    </div>
                </div>

                {/* Specs list */}
                <div className="space-y-3 bg-gray-50 border border-brand-border rounded-lg p-4 mb-6 text-xs text-brand-black">
                    <div className="flex justify-between border-b border-brand-border/60 pb-2">
                        <span className="text-brand-muted">প্রধান ফোন নম্বর:</span>
                        <span className="font-bold text-brand-teal text-sm">{item.contactNumber}</span>
                    </div>
                    {item.alternativePhone && (
                        <div className="flex justify-between border-b border-brand-border/60 pb-2">
                            <span className="text-brand-muted">বিকল্প / জরুরি নম্বর:</span>
                            <span className="font-bold text-brand-black">{item.alternativePhone}</span>
                        </div>
                    )}
                    <div className="flex justify-between border-b border-brand-border/60 pb-2">
                        <span className="text-brand-muted">পছন্দনীয়/নিকটস্থ হাসপাতাল:</span>
                        <span className="font-bold text-brand-black">{item.hospital || 'দিনাজপুর এম আব্দুর রহিম মেডিকেল কলেজ'}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-brand-muted">এলাকা ও লোকেশন:</span>
                        <span className="font-bold text-brand-black">{item.area}, {item.location}</span>
                    </div>
                </div>

                {/* Call Action */}
                <div className="border-t border-brand-border pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 bg-gray-50 p-4 rounded-lg">
                    <div>
                        <span className="text-xs text-brand-muted block">ডোনারের কল সেন্টার নম্বর:</span>
                        <span className="text-base font-bold text-brand-black">{item.contactNumber}</span>
                    </div>
                    <div className="flex gap-2 w-full sm:w-auto">
                        <a
                            href={`tel:${item.contactNumber}`}
                            className="flex-1 sm:flex-none text-center px-6 py-2.5 bg-red-600 text-white font-bold text-sm rounded-md hover:bg-red-700 transition-colors"
                        >
                            🩸 সরাসরি রক্তের জন্য কল করুন
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BloodServiceDetailModal;
