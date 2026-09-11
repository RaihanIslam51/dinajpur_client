import React from 'react';
import { 
    FiX, FiPhone, FiMail, FiGlobe, FiMapPin, FiCheckCircle, 
    FiClock, FiActivity, FiCheck, FiExternalLink, FiTruck, FiHome, FiFileText
} from 'react-icons/fi';

export const DiagnosticCenterDetailModal = ({ item, isOpen, onClose }) => {
    if (!isOpen || !item) return null;

    const servicesList = Array.isArray(item.services) ? item.services : 
        (typeof item.services === 'string' ? item.services.split('\n').map(s => s.trim()) : []);

    const testsList = Array.isArray(item.tests) ? item.tests : 
        (typeof item.tests === 'string' ? item.tests.split(',').map(s => s.trim()) : []);

    const packagesList = Array.isArray(item.testPackages) ? item.testPackages : 
        (typeof item.testPackages === 'string' ? item.testPackages.split('\n').map(s => s.trim()) : []);

    const doctorsList = Array.isArray(item.doctors) ? item.doctors : 
        (typeof item.doctors === 'string' ? item.doctors.split('\n').map(s => s.trim()) : []);

    const imagesList = Array.isArray(item.images) ? item.images : [];

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white border border-[#0E7C7B]/20 w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
                
                {/* Header Banner */}
                <div className="relative h-64 bg-gray-900 text-white overflow-hidden">
                    <img 
                        src={item.coverImage || item.logo || 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1000&auto=format&fit=crop&q=80'} 
                        alt={item.name} 
                        className="w-full h-full object-cover opacity-60"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-between p-6">
                        <div className="flex justify-between items-start">
                            <span className="bg-[#0E7C7B] text-white px-3 py-1 rounded-full text-xs font-bold shadow">
                                ডায়াগনস্টিক সেন্টার
                            </span>
                            <button
                                onClick={onClose}
                                className="p-2 bg-black/50 hover:bg-black/80 text-white rounded-full transition-colors"
                            >
                                <FiX className="w-6 h-6" />
                            </button>
                        </div>

                        <div className="flex items-end gap-4">
                            {item.logo && (
                                <img 
                                    src={item.logo} 
                                    alt="Logo" 
                                    className="w-20 h-20 rounded-2xl object-cover border-2 border-white shadow-xl bg-white hidden sm:block"
                                />
                            )}
                            <div className="flex-1">
                                <div className="flex items-center gap-2">
                                    <h2 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
                                        {item.name}
                                    </h2>
                                    {item.isVerified && (
                                        <FiCheckCircle className="w-6 h-6 text-teal-400 flex-shrink-0" title="স্মার্ট সিটি যাচাইকৃত" />
                                    )}
                                </div>
                                <p className="text-teal-200 text-sm flex items-center gap-1 mt-1">
                                    <FiMapPin className="w-4 h-4 text-teal-300" />
                                    <span>{item.address || item.area || 'দিনাজপুর'}</span>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Content Body */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6 text-gray-800">
                    
                    {/* Action Bar */}
                    <div className="flex flex-wrap gap-3 p-4 bg-teal-50/50 rounded-xl border border-teal-100 items-center justify-between">
                        <div className="flex items-center gap-2 text-sm font-semibold text-[#0E7C7B]">
                            <FiClock className="w-5 h-5" />
                            <span>সময়সূচী: <strong className="text-gray-900 text-base">{item.openingTime || '07:00 AM'} - {item.closingTime || '11:00 PM'}</strong></span>
                        </div>

                        <div className="flex items-center gap-3">
                            {item.phone && (
                                <a 
                                    href={`tel:${item.phone}`}
                                    className="px-5 py-2.5 bg-[#0E7C7B] text-white rounded-xl hover:bg-[#095756] transition-colors font-bold text-sm flex items-center gap-2 shadow"
                                >
                                    <FiPhone className="w-4 h-4" />
                                    <span>পরীক্ষার জন্য ফোন করুন</span>
                                </a>
                            )}
                            {item.website && (
                                <a 
                                    href={item.website}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-4 py-2.5 border border-[#0E7C7B] text-[#0E7C7B] hover:bg-teal-50 rounded-xl transition-colors font-semibold text-sm flex items-center gap-2"
                                >
                                    <FiGlobe className="w-4 h-4" />
                                    <span>অনলাইন রিপোর্ট</span>
                                </a>
                            )}
                        </div>
                    </div>

                    {/* Feature Badges */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
                        <div className={`p-3 rounded-xl border text-xs font-semibold ${item.homeSampleCollection ? 'bg-teal-50 border-teal-200 text-[#0E7C7B]' : 'bg-gray-50 border-gray-200 text-gray-400'}`}>
                            <FiHome className="w-5 h-5 mx-auto mb-1" />
                            <span>{item.homeSampleCollection ? 'বাসা থেকে রক্তের নমুনা সংগ্রহ' : 'স্যাম্পল সুবিধা নেই'}</span>
                        </div>
                        <div className={`p-3 rounded-xl border text-xs font-semibold ${item.onlineReport ? 'bg-teal-50 border-teal-200 text-[#0E7C7B]' : 'bg-gray-50 border-gray-200 text-gray-400'}`}>
                            <FiFileText className="w-5 h-5 mx-auto mb-1" />
                            <span>{item.onlineReport ? 'অনলাইন ই-রিপোর্ট ডাউনলোড' : 'ম্যানুয়াল রিপোর্ট প্রদান'}</span>
                        </div>
                        <div className={`p-3 rounded-xl border text-xs font-semibold ${item.ambulance ? 'bg-teal-50 border-teal-200 text-[#0E7C7B]' : 'bg-gray-50 border-gray-200 text-gray-400'}`}>
                            <FiTruck className="w-5 h-5 mx-auto mb-1" />
                            <span>{item.ambulance ? '২৪/৭ এম্বুলেন্স সুবিধা' : 'এম্বুলেন্স সার্ভিস নেই'}</span>
                        </div>
                    </div>

                    {/* Description */}
                    <div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2 border-b pb-1">বিবরণী ও পরিচিতি</h3>
                        <p className="text-gray-700 leading-relaxed whitespace-pre-line text-sm">
                            {item.description || 'ডায়াগনস্টিক সেন্টারটির বিষয়ে নির্দিষ্ট কোন তথ্য প্রদান করা হয়নি।'}
                        </p>
                    </div>

                    {/* Services & Tests Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Services List */}
                        <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                            <h4 className="text-base font-bold text-[#0E7C7B] mb-3 flex items-center gap-2">
                                <FiActivity className="w-5 h-5" />
                                <span>নির্ণয় ও চিকিৎসাসেবাসমূহ (Services)</span>
                            </h4>
                            {servicesList.length > 0 ? (
                                <ul className="space-y-2 text-sm text-gray-800">
                                    {servicesList.map((s, idx) => (
                                        <li key={idx} className="flex items-center gap-2 bg-white p-2.5 rounded-lg border border-gray-200 shadow-sm">
                                            <FiCheck className="w-4 h-4 text-[#0E7C7B] flex-shrink-0" />
                                            <span className="font-medium">{s}</span>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="text-xs text-gray-500">কোন আলাদা সেবার তালিকা দেওয়া হয়নি</p>
                            )}
                        </div>

                        {/* Available Tests List */}
                        <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                            <h4 className="text-base font-bold text-[#0E7C7B] mb-3 flex items-center gap-2">
                                <FiCheck className="w-5 h-5" />
                                <span>উপলব্ধ প্যাথলজি টেস্টসমূহ (Tests)</span>
                            </h4>
                            {testsList.length > 0 ? (
                                <div className="flex flex-wrap gap-2">
                                    {testsList.map((t, idx) => (
                                        <span key={idx} className="bg-white px-3 py-1.5 rounded-lg border border-teal-200 text-xs font-semibold text-gray-800 shadow-sm flex items-center gap-1.5">
                                            <FiCheck className="w-3.5 h-3.5 text-[#0E7C7B]" />
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-xs text-gray-500">কোন আলাদা প্যাথলজি টেস্ট উল্লিখিত নেই</p>
                            )}
                        </div>
                    </div>

                    {/* Test Packages & Doctors */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {packagesList.length > 0 && (
                            <div className="bg-teal-50/40 p-4 rounded-xl border border-teal-100">
                                <h4 className="text-sm font-bold text-[#0E7C7B] mb-2">হেলথ চেকআপ প্যাকেজসমূহ</h4>
                                <ul className="space-y-1.5 text-xs text-gray-800">
                                    {packagesList.map((pkg, idx) => (
                                        <li key={idx} className="font-semibold text-gray-900">• {pkg}</li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {doctorsList.length > 0 && (
                            <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                                <h4 className="text-sm font-bold text-gray-900 mb-2">বিশেষজ্ঞ কনসালট্যান্ট ও প্যাথলজিস্ট</h4>
                                <ul className="space-y-1.5 text-xs text-gray-800">
                                    {doctorsList.map((doc, idx) => (
                                        <li key={idx} className="font-medium text-gray-800">• {doc}</li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>

                    {/* Contact Details Grid */}
                    <div className="space-y-3 bg-gray-50 p-4 rounded-xl border border-gray-200">
                        <h4 className="text-sm font-bold text-gray-900">যোগাযোগের ঠিকানা</h4>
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
                                    <p className="text-xs text-gray-500">সিরিয়াল ও তথ্য</p>
                                    <a href={`tel:${item.phone}`} className="font-bold text-[#0E7C7B] hover:underline">
                                        {item.phone}
                                    </a>
                                </div>
                            </div>

                            {item.emergencyPhone && (
                                <div className="flex items-center gap-3">
                                    <FiPhone className="w-5 h-5 text-red-600 flex-shrink-0" />
                                    <div>
                                        <p className="text-xs text-gray-500">জরুরী হটলাইন</p>
                                        <a href={`tel:${item.emergencyPhone}`} className="font-bold text-red-600 hover:underline">
                                            {item.emergencyPhone}
                                        </a>
                                    </div>
                                </div>
                            )}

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
                        </div>
                    </div>

                    {/* Gallery Images */}
                    {imagesList.length > 0 && (
                        <div>
                            <h3 className="text-lg font-bold text-gray-900 mb-3 border-b pb-1">ছবি গ্যালারি</h3>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                {imagesList.map((imgUrl, idx) => (
                                    <div key={idx} className="h-32 rounded-xl overflow-hidden border border-gray-200 bg-gray-100">
                                        <img 
                                            src={imgUrl} 
                                            alt={`Gallery ${idx + 1}`} 
                                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                                        />
                                    </div>
                                ))}
                            </div>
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

export default DiagnosticCenterDetailModal;
