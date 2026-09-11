'use client';
import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

const FALLBACK_NOTIFICATIONS = [
    {
        id: 'notif_1001',
        title: 'বিশেষ পরিবেশ ও বর্জ্য ব্যবস্থাপনা নির্দেশনা',
        message: 'পৌরসভার ১ ও ২ নং ওয়ার্ডে আগামীকাল পরিচ্ছন্নতা অভিযান ও বর্জ্য অপসারণ কার্যক্রম পরিচালিত হবে। নির্দিষ্ট স্থানে ময়লা ফেলার অনুরোধ করা হচ্ছে।',
        type: 'info',
        targetLink: '/municipal-services',
        createdBy: 'দিনাজপুর পৌরসভা',
        createdAt: new Date(Date.now() - 15 * 60000).toISOString()
    },
    {
        id: 'notif_1002',
        title: 'জরুরি আবহাওয়া ও কালবৈশাখী ঝড়ের সতর্কতা',
        message: 'দিনাজপুর জেলা জুড়ে আজ সন্ধ্যায় কালবৈশাখী ঝড় ও ভারী বৃষ্টির সম্ভাবনা রয়েছে। সম্মানিত নাগরিকদের নিরাপদ আশ্রয়ে থাকার পরামর্শ দেওয়া হচ্ছে।',
        type: 'urgent',
        targetLink: '',
        createdBy: 'জেলা প্রশাসন দিনাজপুর',
        createdAt: new Date(Date.now() - 2 * 3600000).toISOString()
    },
    {
        id: 'notif_1003',
        title: 'স্মার্ট সিটি নাগরিকে অনলাইন অভিযোগ সুবিধা চালু!',
        message: 'এখন থেকে আপনি সরাসরি শহর সংক্রান্ত যেকোনো সমস্যা বা অভিযোগ ছবিসহ জমা দিতে পারবেন এডমিন পোর্টালে।',
        type: 'update',
        targetLink: '/complaint',
        createdBy: 'স্মার্ট সিটি আইটি টিম',
        createdAt: new Date(Date.now() - 1 * 86400000).toISOString()
    }
];

const getTypeStyle = (type) => {
    switch (type) {
        case 'urgent':
            return {
                bg: 'bg-red-50',
                border: 'border-red-200',
                text: 'text-red-700',
                badgeBg: 'bg-red-600 text-white',
                label: 'জরুরি',
                iconSvg: (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                )
            };
        case 'warning':
            return {
                bg: 'bg-amber-50',
                border: 'border-amber-200',
                text: 'text-amber-800',
                badgeBg: 'bg-amber-500 text-white',
                label: 'সতর্কতা',
                iconSvg: (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                )
            };
        case 'update':
            return {
                bg: 'bg-blue-50',
                border: 'border-blue-200',
                text: 'text-blue-800',
                badgeBg: 'bg-blue-600 text-white',
                label: 'আপডেট',
                iconSvg: (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                    </svg>
                )
            };
        case 'info':
        default:
            return {
                bg: 'bg-teal-50',
                border: 'border-teal-200',
                text: 'text-[#0E7C7B]',
                badgeBg: 'bg-[#0E7C7B] text-white',
                label: 'তথ্য',
                iconSvg: (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                    </svg>
                )
            };
    }
};

const formatTimeAgo = (dateString) => {
    if (!dateString) return 'সংপ্রতি';
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'এইমাত্র';
    if (diffMins < 60) return `${diffMins} মিনিট আগে`;
    if (diffHours < 24) return `${diffHours} ঘণ্টা আগে`;
    if (diffDays === 1) return 'গতকাল';
    if (diffDays < 7) return `${diffDays} দিন আগে`;
    return date.toLocaleDateString('bn-BD', { day: 'numeric', month: 'short' });
};

const NotificationPopover = ({ isOpen, onClose, onUnreadCountChange }) => {
    const [notifications, setNotifications] = useState([]);
    const [readIds, setReadIds] = useState(new Set());
    const [activeTab, setActiveTab] = useState('all'); // 'all' or 'unread'
    const [isLoading, setIsLoading] = useState(true);
    const popoverRef = useRef(null);

    // Fetch notifications from API
    const fetchNotifications = async () => {
        try {
            const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
            const res = await fetch(`${apiBaseUrl}/api/notifications`);
            if (res.ok) {
                const result = await res.json();
                if (result.success && Array.isArray(result.data)) {
                    setNotifications(result.data);
                    setIsLoading(false);
                    return;
                }
            }
        } catch (e) {
            console.log('Falling back to built-in notifications sample');
        }
        setNotifications(FALLBACK_NOTIFICATIONS);
        setIsLoading(false);
    };

    useEffect(() => {
        // Load read notifications from localStorage
        try {
            const saved = localStorage.getItem('smart_city_read_notifications');
            if (saved) {
                setReadIds(new Set(JSON.parse(saved)));
            }
        } catch (err) {
            console.error(err);
        }

        fetchNotifications();
        const interval = setInterval(fetchNotifications, 30000); // refresh every 30s
        return () => clearInterval(interval);
    }, []);

    // Calculate unread count and propagate to parent Navbar
    useEffect(() => {
        const unreadCount = notifications.filter(item => !readIds.has(item.id || item._id)).length;
        if (onUnreadCountChange) {
            onUnreadCountChange(unreadCount);
        }
    }, [notifications, readIds, onUnreadCountChange]);

    // Close on click outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (popoverRef.current && !popoverRef.current.contains(event.target)) {
                onClose();
            }
        };
        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isOpen, onClose]);

    const markAsRead = (id) => {
        const updated = new Set(readIds);
        updated.add(id);
        setReadIds(updated);
        try {
            localStorage.setItem('smart_city_read_notifications', JSON.stringify(Array.from(updated)));
        } catch (e) {
            console.error(e);
        }
    };

    const markAllAsRead = () => {
        const allIds = notifications.map(n => n.id || n._id);
        const updated = new Set([...readIds, ...allIds]);
        setReadIds(updated);
        try {
            localStorage.setItem('smart_city_read_notifications', JSON.stringify(Array.from(updated)));
        } catch (e) {
            console.error(e);
        }
    };

    if (!isOpen) return null;

    const unreadNotifications = notifications.filter(n => !readIds.has(n.id || n._id));
    const displayedNotifications = activeTab === 'unread' ? unreadNotifications : notifications;

    return (
        <div
            ref={popoverRef}
            className="absolute right-0 top-full mt-3 w-80 sm:w-96 bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-gray-200/80 z-50 overflow-hidden transform transition-all animate-fadeIn"
            style={{ maxHeight: '85vh' }}
        >
            {/* Popover Header */}
            <div className="p-4 bg-gradient-to-r from-[#0E7C7B] to-[#0A5C5B] text-white flex items-center justify-between shadow-xs">
                <div className="flex items-center space-x-2.5">
                    <div className="p-1.5 bg-white/20 backdrop-blur-xs rounded-lg">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                        </svg>
                    </div>
                    <div>
                        <h3 className="font-extrabold text-base tracking-tight leading-tight">নোটিফিকেশন ও ঘোষণা</h3>
                        <p className="text-xs text-teal-100 font-medium">দিনাজপুর স্মার্ট সিটি আপডেট</p>
                    </div>
                </div>

                {unreadNotifications.length > 0 && (
                    <button
                        onClick={markAllAsRead}
                        className="text-xs bg-white/15 hover:bg-white/30 transition-colors text-white font-bold px-2.5 py-1 rounded-lg flex items-center space-x-1"
                        title="সবগুলো পড়া চিহ্নিত করুন"
                    >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        <span>পঠিত মার্ক</span>
                    </button>
                )}
            </div>

            {/* Filter Tabs */}
            <div className="flex border-b border-gray-100 bg-gray-50/70 p-1.5">
                <button
                    onClick={() => setActiveTab('all')}
                    className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
                        activeTab === 'all'
                            ? 'bg-white text-[#0E7C7B] shadow-xs'
                            : 'text-gray-500 hover:text-gray-700'
                    }`}
                >
                    সকল ({notifications.length})
                </button>
                <button
                    onClick={() => setActiveTab('unread')}
                    className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center justify-center space-x-1.5 ${
                        activeTab === 'unread'
                            ? 'bg-white text-[#0E7C7B] shadow-xs'
                            : 'text-gray-500 hover:text-gray-700'
                    }`}
                >
                    <span>অপঠিত</span>
                    {unreadNotifications.length > 0 && (
                        <span className="w-4 h-4 rounded-full bg-[#0E7C7B] text-white text-[10px] font-extrabold flex items-center justify-center">
                            {unreadNotifications.length}
                        </span>
                    )}
                </button>
            </div>

            {/* Notification List Container */}
            <div className="divide-y divide-gray-100 overflow-y-auto max-h-[380px]">
                {isLoading ? (
                    <div className="p-8 text-center text-gray-400">
                        <div className="w-6 h-6 border-2 border-[#0E7C7B] border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
                        <p className="text-xs font-semibold">লোড করা হচ্ছে...</p>
                    </div>
                ) : displayedNotifications.length === 0 ? (
                    <div className="p-8 text-center text-gray-500">
                        <div className="w-12 h-12 rounded-full bg-teal-50 text-[#0E7C7B] flex items-center justify-center mx-auto mb-3">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                            </svg>
                        </div>
                        <p className="text-sm font-bold text-gray-700 mb-1">কোনো নোটিফিকেশন নেই</p>
                        <p className="text-xs text-gray-400">নতুন আপডেট এলে আপনি এখানে পেয়ে যাবেন</p>
                    </div>
                ) : (
                    displayedNotifications.map((item) => {
                        const id = item.id || item._id;
                        const isUnread = !readIds.has(id);
                        const style = getTypeStyle(item.type);

                        return (
                            <div
                                key={id}
                                onClick={() => markAsRead(id)}
                                className={`p-4 transition-all duration-200 cursor-pointer relative group ${
                                    isUnread ? 'bg-teal-50/30 hover:bg-teal-50/60' : 'hover:bg-gray-50'
                                }`}
                            >
                                {/* Unread indicator dot */}
                                {isUnread && (
                                    <span className="absolute top-4 right-3 w-2.5 h-2.5 rounded-full bg-[#0E7C7B] ring-4 ring-teal-100 animate-pulse"></span>
                                )}

                                <div className="flex items-start space-x-3 pr-4">
                                    {/* Icon Badge */}
                                    <div className={`p-2 rounded-xl flex-shrink-0 ${style.bg} ${style.text} border ${style.border}`}>
                                        {style.iconSvg}
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center space-x-2 mb-1 flex-wrap">
                                            <span className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold ${style.badgeBg}`}>
                                                {style.label}
                                            </span>
                                            <span className="text-[11px] font-semibold text-gray-400">
                                                {formatTimeAgo(item.createdAt)}
                                            </span>
                                        </div>

                                        <h4 className={`text-xs sm:text-sm font-bold leading-snug mb-1 ${
                                            isUnread ? 'text-[#111111]' : 'text-gray-700'
                                        }`}>
                                            {item.title}
                                        </h4>

                                        <p className="text-xs text-gray-600 leading-relaxed line-clamp-2">
                                            {item.message}
                                        </p>

                                        {/* Action link if available */}
                                        {item.targetLink && (
                                            <div className="mt-2">
                                                <Link
                                                    href={item.targetLink}
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        markAsRead(id);
                                                        onClose();
                                                    }}
                                                    className="inline-flex items-center space-x-1 text-xs font-bold text-[#0E7C7B] hover:underline"
                                                >
                                                    <span>বিস্তারিত দেখুন</span>
                                                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                                    </svg>
                                                </Link>
                                            </div>
                                        )}

                                        {item.createdBy && (
                                            <p className="text-[10px] text-gray-400 mt-1 font-medium">
                                                প্রেরক: {item.createdBy}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>

            {/* Popover Footer */}
            <div className="p-3 bg-gray-50 border-t border-gray-100 flex items-center justify-between text-xs">
                <span className="text-gray-500 font-medium">dinajpur.gov.bd</span>
                <button
                    onClick={onClose}
                    className="text-[#0E7C7B] hover:underline font-bold"
                >
                    বন্ধ করুন
                </button>
            </div>
        </div>
    );
};

export default NotificationPopover;
