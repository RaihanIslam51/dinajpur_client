'use client';

import { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import { FiSave, FiTrash2, FiPlus, FiX, FiUpload, FiMapPin } from 'react-icons/fi';

export default function TouristPlacesPage() {
    const [touristPlaces, setTouristPlaces] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingPlace, setEditingPlace] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        location: '',
        address: '',
        phone: '',
        email: '',
        website: '',
        openingHours: '',
        entryFee: '',
        images: [],
        facilities: [],
        nearbyPlaces: [],
        mapCoordinates: { latitude: '', longitude: '' },
        bestTimeToVisit: '',
        howToReach: '',
        featured: false,
        status: 'active'
    });

    // Fetch all tourist places
    useEffect(() => {
        fetchTouristPlaces();
    }, []);

    const fetchTouristPlaces = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/tourist-places');
            const data = await response.json();
            if (data.success) {
                setTouristPlaces(data.data);
            }
        } catch (error) {
            console.error('Error fetching tourist places:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleCoordinatesChange = (field, value) => {
        setFormData(prev => ({
            ...prev,
            mapCoordinates: {
                ...prev.mapCoordinates,
                [field]: value
            }
        }));
    };

    const handleArrayInputChange = (field, value) => {
        const items = value.split(',').map(item => item.trim()).filter(item => item);
        setFormData(prev => ({
            ...prev,
            [field]: items
        }));
    };

    const handleImageUpload = (e) => {
        const files = Array.from(e.target.files);
        // In production, upload to cloud storage and get URLs
        // For now, we'll use placeholder URLs
        const imageUrls = files.map(file => URL.createObjectURL(file));
        setFormData(prev => ({
            ...prev,
            images: [...prev.images, ...imageUrls]
        }));
    };

    const removeImage = (index) => {
        setFormData(prev => ({
            ...prev,
            images: prev.images.filter((_, i) => i !== index)
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {
            const url = editingPlace
                ? `http://localhost:5000/api/tourist-places/${editingPlace._id}`
                : 'http://localhost:5000/api/tourist-places';
            
            const method = editingPlace ? 'PUT' : 'POST';
            
            const response = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();
            
            if (data.success) {
                await Swal.fire({
                    icon: 'success',
                    title: editingPlace ? 'আপডেট হয়েছে!' : 'সংরক্ষিত!',
                    text: data.message,
                    confirmButtonText: 'ঠিক আছে'
                });
                fetchTouristPlaces();
                resetForm();
            } else {
                await Swal.fire({
                    icon: 'error',
                    title: 'ত্রুটি!',
                    text: data.message,
                    confirmButtonText: 'ঠিক আছে'
                });
            }
        } catch (error) {
            console.error('Error saving tourist place:', error);
            await Swal.fire({
                icon: 'error',
                title: 'ত্রুটি!',
                text: 'দর্শনীয় স্থান সংরক্ষণে ত্রুটি হয়েছে',
                confirmButtonText: 'ঠিক আছে'
            });
        }
    };

    const handleEdit = (place) => {
        setEditingPlace(place);
        setFormData({
            name: place.name || '',
            description: place.description || '',
            location: place.location || '',
            address: place.address || '',
            phone: place.phone || '',
            email: place.email || '',
            website: place.website || '',
            openingHours: place.openingHours || '',
            entryFee: place.entryFee || '',
            images: place.images || [],
            facilities: place.facilities || [],
            nearbyPlaces: place.nearbyPlaces || [],
            mapCoordinates: place.mapCoordinates || { latitude: '', longitude: '' },
            bestTimeToVisit: place.bestTimeToVisit || '',
            howToReach: place.howToReach || '',
            featured: place.featured || false,
            status: place.status || 'active'
        });
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        const result = await Swal.fire({
            title: 'আপনি কি নিশ্চিত?',
            text: 'এই দর্শনীয় স্থানের তথ্য মুছে ফেলা হবে। এই কাজটি আর ফিরিয়ে আনা যাবে না!',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'হ্যাঁ, মুছে ফেলুন',
            cancelButtonText: 'বাতিল করুন'
        });

        if (result.isConfirmed) {
            try {
                const response = await fetch(`http://localhost:5000/api/tourist-places/${id}`, {
                    method: 'DELETE',
                });

                const data = await response.json();

                if (data.success) {
                    await Swal.fire({
                        icon: 'success',
                        title: 'মুছে ফেলা হয়েছে!',
                        text: data.message,
                        confirmButtonText: 'ঠিক আছে'
                    });
                    fetchTouristPlaces();
                } else {
                    await Swal.fire({
                        icon: 'error',
                        title: 'ত্রুটি!',
                        text: data.message,
                        confirmButtonText: 'ঠিক আছে'
                    });
                }
            } catch (error) {
                console.error('Error deleting tourist place:', error);
                await Swal.fire({
                    icon: 'error',
                    title: 'ত্রুটি!',
                    text: 'দর্শনীয় স্থান মুছতে ত্রুটি হয়েছে',
                    confirmButtonText: 'ঠিক আছে'
                });
            }
        }
    };

    const resetForm = () => {
        setFormData({
            name: '',
            description: '',
            location: '',
            address: '',
            phone: '',
            email: '',
            website: '',
            openingHours: '',
            entryFee: '',
            images: [],
            facilities: [],
            nearbyPlaces: [],
            mapCoordinates: { latitude: '', longitude: '' },
            bestTimeToVisit: '',
            howToReach: '',
            featured: false,
            status: 'active'
        });
        setEditingPlace(null);
        setShowForm(false);
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 p-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-800 mb-2">দর্শনীয় স্থান ব্যবস্থাপনা</h1>
                            <p className="text-gray-600">দিনাজপুর শহরের দর্শনীয় স্থান যুক্ত ও পরিচালনা করুন</p>
                        </div>
                        <button
                            onClick={() => setShowForm(!showForm)}
                            className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-lg hover:shadow-xl"
                        >
                            <FiPlus className="text-xl" />
                            নতুন স্থান যুক্ত করুন
                        </button>
                    </div>
                </div>

                {/* Form */}
                {showForm && (
                    <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-bold text-gray-800">
                                {editingPlace ? 'দর্শনীয় স্থান সম্পাদনা করুন' : 'নতুন দর্শনীয় স্থান যুক্ত করুন'}
                            </h2>
                            <button
                                onClick={resetForm}
                                className="text-gray-500 hover:text-gray-700 p-2"
                            >
                                <FiX className="text-2xl" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Basic Information */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        স্থানের নাম <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                        placeholder="যেমন: কান্তজির মন্দির"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        অবস্থান <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="location"
                                        value={formData.location}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                        placeholder="যেমন: কাহারোল, দিনাজপুর"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        ঠিকানা
                                    </label>
                                    <input
                                        type="text"
                                        name="address"
                                        value={formData.address}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                        placeholder="সম্পূর্ণ ঠিকানা লিখুন"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        ফোন নম্বর
                                    </label>
                                    <input
                                        type="text"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                        placeholder="+880 XXX-XXXXXXX"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        ইমেইল
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                        placeholder="example@email.com"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        ওয়েবসাইট
                                    </label>
                                    <input
                                        type="url"
                                        name="website"
                                        value={formData.website}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                        placeholder="https://example.com"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        খোলার সময়
                                    </label>
                                    <input
                                        type="text"
                                        name="openingHours"
                                        value={formData.openingHours}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                        placeholder="যেমন: সকাল ৯টা - বিকাল ৫টা"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        প্রবেশ মূল্য
                                    </label>
                                    <input
                                        type="text"
                                        name="entryFee"
                                        value={formData.entryFee}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                        placeholder="যেমন: ৫০ টাকা বা বিনামূল্যে"
                                    />
                                </div>
                            </div>

                            {/* Description */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    বিস্তারিত বিবরণ <span className="text-red-500">*</span>
                                </label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleInputChange}
                                    required
                                    rows="5"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                    placeholder="দর্শনীয় স্থানের বিস্তারিত বিবরণ লিখুন..."
                                />
                            </div>

                            {/* Map Coordinates */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        <FiMapPin className="inline mr-2" />
                                        অক্ষাংশ (Latitude)
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.mapCoordinates.latitude}
                                        onChange={(e) => handleCoordinatesChange('latitude', e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                        placeholder="25.6217061"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        <FiMapPin className="inline mr-2" />
                                        দ্রাঘিমাংশ (Longitude)
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.mapCoordinates.longitude}
                                        onChange={(e) => handleCoordinatesChange('longitude', e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                        placeholder="88.6354504"
                                    />
                                </div>
                            </div>

                            {/* Additional Information */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        সুবিধাসমূহ (কমা দ্বারা পৃথক করুন)
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.facilities.join(', ')}
                                        onChange={(e) => handleArrayInputChange('facilities', e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                        placeholder="পার্কিং, রেস্তোরাঁ, টয়লেট"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        কাছাকাছি স্থান (কমা দ্বারা পৃথক করুন)
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.nearbyPlaces.join(', ')}
                                        onChange={(e) => handleArrayInputChange('nearbyPlaces', e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                        placeholder="রামসাগর, নবরত্ন মন্দির"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        ভ্রমণের উপযুক্ত সময়
                                    </label>
                                    <input
                                        type="text"
                                        name="bestTimeToVisit"
                                        value={formData.bestTimeToVisit}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                        placeholder="যেমন: নভেম্বর থেকে ফেব্রুয়ারি"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        কীভাবে যাবেন
                                    </label>
                                    <input
                                        type="text"
                                        name="howToReach"
                                        value={formData.howToReach}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                        placeholder="যাতায়াতের মাধ্যম বর্ণনা করুন"
                                    />
                                </div>
                            </div>

                            {/* Images */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    ছবি আপলোড করুন
                                </label>
                                <div className="flex items-center gap-4">
                                    <label className="flex items-center gap-2 bg-gray-100 text-gray-700 px-6 py-3 rounded-xl cursor-pointer hover:bg-gray-200 transition-all">
                                        <FiUpload />
                                        ছবি নির্বাচন করুন
                                        <input
                                            type="file"
                                            multiple
                                            accept="image/*"
                                            onChange={handleImageUpload}
                                            className="hidden"
                                        />
                                    </label>
                                </div>
                                
                                {formData.images.length > 0 && (
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                                        {formData.images.map((image, index) => (
                                            <div key={index} className="relative group">
                                                <img
                                                    src={image}
                                                    alt={`Preview ${index + 1}`}
                                                    className="w-full h-32 object-cover rounded-xl"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => removeImage(index)}
                                                    className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                                >
                                                    <FiX />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Status and Featured */}
                            <div className="flex items-center gap-8">
                                <div className="flex items-center gap-3">
                                    <input
                                        type="checkbox"
                                        name="featured"
                                        checked={formData.featured}
                                        onChange={handleInputChange}
                                        className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                                    />
                                    <label className="text-sm font-semibold text-gray-700">
                                        ফিচার্ড স্থান হিসেবে চিহ্নিত করুন
                                    </label>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        স্ট্যাটাস
                                    </label>
                                    <select
                                        name="status"
                                        value={formData.status}
                                        onChange={handleInputChange}
                                        className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                    >
                                        <option value="active">সক্রিয়</option>
                                        <option value="inactive">নিষ্ক্রিয়</option>
                                    </select>
                                </div>
                            </div>

                            {/* Submit Buttons */}
                            <div className="flex items-center gap-4 pt-6 border-t">
                                <button
                                    type="submit"
                                    className="flex items-center gap-2 bg-gradient-to-r from-green-600 to-green-700 text-white px-8 py-3 rounded-xl hover:from-green-700 hover:to-green-800 transition-all duration-300 shadow-lg hover:shadow-xl"
                                >
                                    <FiSave />
                                    {editingPlace ? 'আপডেট করুন' : 'সংরক্ষণ করুন'}
                                </button>
                                <button
                                    type="button"
                                    onClick={resetForm}
                                    className="flex items-center gap-2 bg-gray-200 text-gray-700 px-8 py-3 rounded-xl hover:bg-gray-300 transition-all duration-300"
                                >
                                    <FiX />
                                    বাতিল
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                {/* Tourist Places List */}
                <div className="bg-white rounded-2xl shadow-xl p-6">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">সকল দর্শনীয় স্থান ({touristPlaces.length})</h2>
                    
                    {touristPlaces.length === 0 ? (
                        <div className="text-center py-12 text-gray-500">
                            <p className="text-lg">কোন দর্শনীয় স্থান পাওয়া যায়নি</p>
                            <p className="text-sm mt-2">নতুন দর্শনীয় স্থান যুক্ত করতে উপরের বাটনে ক্লিক করুন</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {touristPlaces.map((place) => (
                                <div
                                    key={place._id}
                                    className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all duration-300"
                                >
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="flex-1">
                                            <h3 className="text-xl font-bold text-gray-800 mb-2">{place.name}</h3>
                                            <p className="text-gray-600 flex items-center gap-2 mb-2">
                                                <FiMapPin className="text-blue-600" />
                                                {place.location}
                                            </p>
                                            {place.featured && (
                                                <span className="inline-block bg-yellow-100 text-yellow-800 text-xs px-3 py-1 rounded-full font-semibold">
                                                    ফিচার্ড
                                                </span>
                                            )}
                                        </div>
                                        <span
                                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                                place.status === 'active'
                                                    ? 'bg-green-100 text-green-800'
                                                    : 'bg-red-100 text-red-800'
                                            }`}
                                        >
                                            {place.status === 'active' ? 'সক্রিয়' : 'নিষ্ক্রিয়'}
                                        </span>
                                    </div>

                                    <p className="text-gray-700 mb-4 line-clamp-3">{place.description}</p>

                                    {place.images && place.images.length > 0 && (
                                        <div className="grid grid-cols-3 gap-2 mb-4">
                                            {place.images.slice(0, 3).map((image, idx) => (
                                                <img
                                                    key={idx}
                                                    src={image}
                                                    alt={place.name}
                                                    className="w-full h-24 object-cover rounded-lg"
                                                />
                                            ))}
                                        </div>
                                    )}

                                    <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                                        {place.phone && (
                                            <div>
                                                <span className="font-semibold text-gray-700">ফোন:</span>
                                                <p className="text-gray-600">{place.phone}</p>
                                            </div>
                                        )}
                                        {place.openingHours && (
                                            <div>
                                                <span className="font-semibold text-gray-700">সময়:</span>
                                                <p className="text-gray-600">{place.openingHours}</p>
                                            </div>
                                        )}
                                        {place.entryFee && (
                                            <div>
                                                <span className="font-semibold text-gray-700">প্রবেশ মূল্য:</span>
                                                <p className="text-gray-600">{place.entryFee}</p>
                                            </div>
                                        )}
                                        {place.facilities && place.facilities.length > 0 && (
                                            <div>
                                                <span className="font-semibold text-gray-700">সুবিধা:</span>
                                                <p className="text-gray-600">{place.facilities.join(', ')}</p>
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex items-center gap-3 pt-4 border-t">
                                        <button
                                            onClick={() => handleEdit(place)}
                                            className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-all font-semibold"
                                        >
                                            সম্পাদনা করুন
                                        </button>
                                        <button
                                            onClick={() => handleDelete(place._id)}
                                            className="bg-red-600 text-white p-2 rounded-lg hover:bg-red-700 transition-all"
                                        >
                                            <FiTrash2 />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
