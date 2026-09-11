import React from 'react';
import { 
    FiX, FiPhone, FiMail, FiGlobe, FiMapPin, FiCheckCircle, 
    FiClock, FiFileText, FiDollarSign, FiCheck, FiExternalLink, FiBriefcase
} from 'react-icons/fi';

export const MunicipalServiceDetailModal = ({ item, isOpen, onClose }) => {
    if (!isOpen || !item) return null;

    const docsList = Array.isArray(item.requiredDocuments) ? item.requiredDocuments : 
        (typeof item.requiredDocuments === 'string' ? item.requiredDocuments.split('\n').map(s => s.trim()) : []);

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white border border-[#0E7C7B]/20 w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
                
                {/* Header */}
                <div className="bg-[#0E7C7B] text-white p-6 relative">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors"
                    >
                        <FiX className="w-5 h-5" />
                    </button>
                    <div className="flex items-start gap-4 pr-10">
                        <div className="p-3 bg-white/10 rounded-2xl">
                            <FiFileText className="w-8 h-8 text-white" />
                        </div>
                        <div>
                            <span className="bg-teal-900/60 text-teal-100 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                                {item.serviceType || 'লাইসেন্স ও সনদ'}
                            </span>
                            <h2 className="text-2xl font-extrabold text-white mt-2 leading-tight">
                                {item.name}
                            </h2>
                            <p className="text-teal-100 text-xs mt-1 flex items-center gap-1">
                                <FiBriefcase className="w-3.5 h-3.5" />
                                <span>{item.officeName || 'দিনাজপুর পৌরসভা কার্যালয়'}</span>
                            </p>
                        </div>
                    </div>
                </div>

                {/* Content Body */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6 text-gray-800">
                    
                    {/* Key Highlights Bar */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 bg-teal-50/50 rounded-xl border border-teal-100 text-center">
                        <div>
                            <p className="text-xs font-bold text-gray-500 uppercase">সেবা ফি</p>
                            <p className="text-base font-extrabold text-[#0E7C7B] mt-0.5">{item.serviceFee || 'বিনামূল্যে'}</p>
                        </div>
                        <div>
                            <p className="text-xs font-bold text-gray-500 uppercase">প্রসেসিং সময়</p>
                            <p className="text-base font-extrabold text-gray-800 mt-0.5">{item.processingTime || '১-৩ কর্মদিবস'}</p>
                        </div>
                        <div>
                            <p className="text-xs font-bold text-gray-500 uppercase">অনলাইন আবেদন</p>
                            <p className="text-base font-extrabold mt-0.5 text-teal-700 flex items-center justify-center gap-1">
                                {item.onlineApplication ? (
                                    <>
                                        <FiCheckCircle className="w-4 h-[#0E7C7B]" />
                                        <span>উপলব্ধ</span>
                                    </>
                                ) : (
                                    <span>শুধুমাত্র কাউন্টারে</span>
                                )}
                            </p>
                        </div>
                    </div>

                    {/* Description */}
                    <div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2 border-b pb-1">বিবরণী ও নির্দেশাবলী</h3>
                        <p className="text-gray-700 leading-relaxed whitespace-pre-line text-sm">
                            {item.description || 'পৌর সেবার বিষয়ে নির্দিষ্ট কোনো নিয়মাবলী দেওয়া হয়নি।'}
                        </p>
                    </div>

                    {/* Required Documents */}
                    <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                        <h4 className="text-base font-bold text-[#0E7C7B] mb-3 flex items-center gap-2">
                            <FiFileText className="w-5 h-5" />
                            <span>প্রয়োজনীয় কাগজপত্রসমূহ (Required Documents)</span>
                        </h4>
                        {docsList.length > 0 ? (
                            <ul className="space-y-2 text-sm text-gray-800">
                                {docsList.map((doc, idx) => (
                                    <li key={idx} className="flex items-center gap-2 bg-white p-2.5 rounded-lg border border-gray-200 shadow-sm">
                                        <FiCheck className="w-4 h-4 text-[#0E7C7B] flex-shrink-0" />
                                        <span className="font-medium">{doc}</span>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-xs text-gray-500">কোন আলাদা দলিলের তালিকা উল্লিখিত নেই</p>
                        )}
                    </div>

                    {/* Application Method */}
                    {item.applicationMethod && (
                        <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                            <h4 className="text-sm font-bold text-gray-900 mb-1">আবেদন জমা দেওয়ার পদ্ধতি</h4>
                            <p className="text-sm text-gray-700">{item.applicationMethod}</p>
                        </div>
                    )}

                    {/* Contact & Hours */}
                    <div className="space-y-3 bg-gray-50 p-4 rounded-xl border border-gray-200">
                        <h4 className="text-sm font-bold text-gray-900">অফিস ও যোগাযোগের ঠিকানা</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                            <div className="flex items-center gap-3">
                                <FiMapPin className="w-5 h-5 text-[#0E7C7B] flex-shrink-0" />
                                <div>
                                    <p className="text-xs text-gray-500">ঠিকানা</p>
                                    <p className="font-semibold text-gray-800">{item.address}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <FiPhone className="w-5 h-5 text-[#0E7C7B] flex-shrink-0" />
                                <div>
                                    <p className="text-xs text-gray-500">ফোন / হটলাইন</p>
                                    <a href={`tel:${item.phone || item.hotline}`} className="font-bold text-[#0E7C7B] hover:underline">
                                        {item.phone || item.hotline || '0531-63100'}
                                    </a>
                                </div>
                            </div>

                            {item.email && (
                                <div className="flex items-center gap-3">
                                    <FiMail className="w-5 h-5 text-[#0E7C7B] flex-shrink-0" />
                                    <div>
                                        <p className="text-xs text-gray-500">ইমেইল</p>
                                        <a href={`mailto:${item.email}`} className="font-semibold text-gray-800 hover:underline">
                                            {item.email}
                                        </a>
                                    </div>
                                </div>
                            )}

                            {item.officeHours && (
                                <div className="flex items-center gap-3">
                                    <FiClock className="w-5 h-5 text-[#0E7C7B] flex-shrink-0" />
                                    <div>
                                        <p className="text-xs text-gray-500">অফিস সময়</p>
                                        <p className="font-semibold text-gray-800">{item.officeHours}</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Online Portal Banner */}
                    {item.website && (
                        <div className="p-4 bg-teal-50 rounded-xl border border-teal-200 flex flex-col sm:flex-row items-center justify-between gap-3">
                            <div>
                                <p className="text-xs font-bold text-[#0E7C7B] uppercase">ই-সেবা পোর্টালে সরাসরি আবেদন</p>
                                <p className="text-sm font-semibold text-gray-800">{item.website}</p>
                            </div>
                            <a
                                href={item.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-5 py-2 bg-[#0E7C7B] text-white rounded-xl hover:bg-[#095756] transition-colors font-bold text-xs flex items-center gap-1.5 shadow"
                            >
                                <span>পোর্টালে যান</span>
                                <FiExternalLink className="w-3.5 h-3.5" />
                            </a>
                        </div>
                    )}

                </div>

                {/* Footer */}
                <div className="bg-gray-100 px-6 py-4 border-t flex justify-between items-center text-xs text-gray-500">
                    <span>স্ট্যাটাস: <strong className="text-[#0E7C7B] uppercase">{item.status || 'active'}</strong></span>
                    <button
                        onClick={onClose}
                        className="px-5 py-2 bg-gray-800 text-white rounded-xl hover:bg-gray-900 transition-colors font-bold"
                    >
                        বন্ধ করুন
                    </button>
                </div>
            </div>
        </div>
    );
};

export default MunicipalServiceDetailModal;
