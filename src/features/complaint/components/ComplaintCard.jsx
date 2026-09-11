'use client';
import React, { useState, useEffect } from 'react';
import { FiLock, FiMapPin, FiClock, FiCheckCircle, FiAlertCircle, FiUser, FiThumbsUp, FiThumbsDown } from 'react-icons/fi';

const ComplaintCard = ({ complaint }) => {
    if (!complaint) return null;

    const {
        id,
        _id,
        trackingCode,
        title,
        category,
        description,
        location,
        isAnonymous,
        complainantName,
        status,
        agreeVotes = 0,
        disagreeVotes = 0,
        adminNotes,
        createdAt
    } = complaint;

    const complaintId = String(id || _id || '');

    const [agreeCount, setAgreeCount] = useState(Number(agreeVotes) || 0);
    const [disagreeCount, setDisagreeCount] = useState(Number(disagreeVotes) || 0);
    const [userVote, setUserVote] = useState(null); // 'agree' | 'disagree' | null
    const [isVoting, setIsVoting] = useState(false);

    // Sync state if props update
    useEffect(() => {
        setAgreeCount(Number(agreeVotes) || 0);
        setDisagreeCount(Number(disagreeVotes) || 0);
    }, [agreeVotes, disagreeVotes]);

    // Read stored vote for THIS complaint card from localStorage on mount
    useEffect(() => {
        if (!complaintId) return;
        try {
            const storedVotes = localStorage.getItem('voted_complaints');
            if (storedVotes) {
                const votesMap = JSON.parse(storedVotes);
                if (typeof votesMap === 'object' && votesMap !== null && !Array.isArray(votesMap)) {
                    if (votesMap[complaintId]) {
                        setUserVote(votesMap[complaintId]);
                    }
                }
            }
        } catch (e) {
            console.error('Error reading voted_complaints:', e);
        }
    }, [complaintId]);

    const handleVote = async (type) => {
        // A user can vote ONLY ONCE per complaint card
        if (isVoting || userVote || !complaintId) return;

        setIsVoting(true);

        // Optimistically update count and user vote
        if (type === 'agree') {
            setAgreeCount(prev => prev + 1);
        } else if (type === 'disagree') {
            setDisagreeCount(prev => prev + 1);
        }

        setUserVote(type);

        // Save this card's vote in localStorage
        try {
            const storedVotes = localStorage.getItem('voted_complaints');
            let votesMap = {};
            if (storedVotes) {
                try {
                    const parsed = JSON.parse(storedVotes);
                    if (typeof parsed === 'object' && parsed !== null && !Array.isArray(parsed)) {
                        votesMap = parsed;
                    }
                } catch {
                    votesMap = {};
                }
            }
            votesMap[complaintId] = type;
            localStorage.setItem('voted_complaints', JSON.stringify(votesMap));
        } catch (e) {
            console.error('Error storing vote:', e);
        }

        // Call Backend API
        try {
            const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
            const res = await fetch(`${API_BASE}/api/complaints/${complaintId}/vote`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ voteType: type })
            });
            const data = await res.json();
            if (data.success && data.data) {
                setAgreeCount(data.data.agreeVotes);
                setDisagreeCount(data.data.disagreeVotes);
            }
        } catch (err) {
            console.error('Vote submission error:', err);
        } finally {
            setIsVoting(false);
        }
    };

    const getStatusBadge = (st) => {
        switch (st) {
            case 'resolved':
                return (
                    <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-bold bg-teal-50 text-[#0E7C7B] border border-[#0E7C7B]/30">
                        <FiCheckCircle className="w-3.5 h-3.5" />
                        <span>সমাধানকৃত</span>
                    </span>
                );
            case 'in_progress':
                return (
                    <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-300">
                        <FiClock className="w-3.5 h-3.5" />
                        <span>প্রক্রিয়াধীন</span>
                    </span>
                );
            default:
                return (
                    <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-bold bg-gray-100 text-gray-700 border border-gray-300">
                        <FiAlertCircle className="w-3.5 h-3.5" />
                        <span>পেন্ডিং</span>
                    </span>
                );
        }
    };

    const formatDate = (isoString) => {
        if (!isoString) return 'সম্প্রতি';
        try {
            return new Date(isoString).toLocaleDateString('bn-BD', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
            });
        } catch {
            return 'সম্প্রতি';
        }
    };

    const isLocked = Boolean(userVote);

    return (
        <div className="bg-white rounded-2xl border border-[#E5E7EB] p-5 sm:p-6 hover:shadow-lg transition-all duration-300 flex flex-col justify-between space-y-4 group">
            {/* Top Bar: Category & Status */}
            <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-block px-3 py-1 rounded-lg text-xs font-bold text-[#0E7C7B] bg-teal-50 border border-[#0E7C7B]/20">
                        {category}
                    </span>
                    <div className="flex items-center space-x-2">
                        <span className="text-xs font-mono font-semibold text-gray-500 bg-gray-100 px-2.5 py-1 rounded-md">
                            {trackingCode}
                        </span>
                        {getStatusBadge(status)}
                    </div>
                </div>

                {/* Title */}
                <h3 className="text-lg sm:text-xl font-bold text-[#111111] group-hover:text-[#0E7C7B] transition-colors leading-snug">
                    {title}
                </h3>

                {/* Location */}
                <div className="flex items-center space-x-1.5 text-xs sm:text-sm text-gray-600 mt-2 font-medium">
                    <FiMapPin className="w-4 h-4 text-[#0E7C7B] flex-shrink-0" />
                    <span>{location}</span>
                </div>

                {/* Description */}
                <p className="text-sm text-gray-600 mt-3 line-clamp-3 leading-relaxed">
                    {description}
                </p>
            </div>

            {/* Admin Notes if available */}
            {adminNotes && (
                <div className="bg-teal-50/60 p-3 rounded-xl border border-[#0E7C7B]/20 text-xs text-[#0E7C7B] font-medium">
                    <span className="font-bold block mb-0.5">মতামত / আপডেট:</span>
                    <span>{adminNotes}</span>
                </div>
            )}

            {/* SINGLE VOTE PER CARD SECTION */}
            <div className="pt-3 border-t border-gray-100 space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center space-x-2">
                        {/* Agree Button */}
                        <button
                            type="button"
                            onClick={() => handleVote('agree')}
                            disabled={isVoting || isLocked}
                            className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 border cursor-pointer ${
                                userVote === 'agree'
                                    ? 'bg-[#0E7C7B] text-white border-[#0E7C7B] shadow-xs cursor-not-allowed'
                                    : isLocked
                                    ? 'bg-gray-50 text-gray-400 border-gray-200 cursor-not-allowed opacity-60'
                                    : 'bg-white text-gray-700 border-gray-200 hover:border-[#0E7C7B] hover:text-[#0E7C7B] active:scale-95'
                            }`}
                            title={userVote === 'agree' ? 'আপনি একমত প্রকাশ করেছেন' : isLocked ? 'আপনি ইতোমধ্যে এই অভিযোগে ভোট দিয়েছেন' : 'একমত প্রকাশ করুন'}
                        >
                            <FiThumbsUp className={`w-4 h-4 ${userVote === 'agree' ? 'fill-current' : ''}`} />
                            <span>একমত</span>
                            <span className={`ml-1 px-1.5 py-0.5 rounded-full text-xs ${
                                userVote === 'agree' ? 'bg-white/20 text-white' : 'bg-teal-50 text-[#0E7C7B]'
                            }`}>
                                {agreeCount}
                            </span>
                        </button>

                        {/* Disagree Button */}
                        <button
                            type="button"
                            onClick={() => handleVote('disagree')}
                            disabled={isVoting || isLocked}
                            className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 border cursor-pointer ${
                                userVote === 'disagree'
                                    ? 'bg-[#111111] text-white border-[#111111] shadow-xs cursor-not-allowed'
                                    : isLocked
                                    ? 'bg-gray-50 text-gray-400 border-gray-200 cursor-not-allowed opacity-60'
                                    : 'bg-white text-gray-700 border-gray-200 hover:border-gray-400 hover:text-gray-900 active:scale-95'
                            }`}
                            title={userVote === 'disagree' ? 'আপনি দ্বিমত প্রকাশ করেছেন' : isLocked ? 'আপনি ইতোমধ্যে এই অভিযোগে ভোট দিয়েছেন' : 'দ্বিমত প্রকাশ করুন'}
                        >
                            <FiThumbsDown className={`w-4 h-4 ${userVote === 'disagree' ? 'fill-current' : ''}`} />
                            <span>দ্বিমত</span>
                            <span className={`ml-1 px-1.5 py-0.5 rounded-full text-xs ${
                                userVote === 'disagree' ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-700'
                            }`}>
                                {disagreeCount}
                            </span>
                        </button>
                    </div>

                    {/* Voting Status Indicator Badge */}
                    {userVote && (
                        <span className="text-[11px] font-bold text-[#0E7C7B] bg-teal-50 px-2.5 py-1 rounded-lg border border-[#0E7C7B]/30 flex items-center space-x-1">
                            <span>🔒 আপনার ভোট সংরক্ষিত ({userVote === 'agree' ? 'একমত' : 'দ্বিমত'})</span>
                        </span>
                    )}
                </div>

                {/* Footer Meta: Complainant & Date */}
                <div className="flex items-center justify-between text-xs text-gray-500 pt-1">
                    <div className="flex items-center space-x-1.5">
                        {isAnonymous ? (
                            <div className="flex items-center space-x-1 text-[#0E7C7B] font-semibold bg-teal-50/80 px-2 py-0.5 rounded-md">
                                <FiLock className="w-3.5 h-3.5" />
                                <span>বেনামী (গোপন)</span>
                            </div>
                        ) : (
                            <div className="flex items-center space-x-1 font-semibold text-gray-700">
                                <FiUser className="w-3.5 h-3.5 text-[#0E7C7B]" />
                                <span>{complainantName}</span>
                            </div>
                        )}
                    </div>

                    <div className="flex items-center space-x-1 text-gray-400" suppressHydrationWarning>
                        <FiClock className="w-3.5 h-3.5" />
                        <span suppressHydrationWarning>{formatDate(createdAt)}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ComplaintCard;
