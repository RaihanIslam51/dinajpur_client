(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/lib/imageUpload.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Utility function for uploading images to imgbb.com
 * @param {File[]} files - Array of files to upload
 * @returns {Promise<string[]>} - Array of uploaded image URLs
 */ __turbopack_context__.s([
    "uploadImagesToImgbb",
    ()=>uploadImagesToImgbb
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
const uploadImagesToImgbb = async (files)=>{
    const uploadedUrls = [];
    for (const file of files){
        try {
            // Convert file to base64
            const base64 = await new Promise((resolve, reject)=>{
                const reader = new FileReader();
                reader.readAsDataURL(file);
                reader.onload = ()=>resolve(reader.result.split(',')[1]); // Remove data:image/jpeg;base64, prefix
                reader.onerror = (error)=>reject(error);
            });
            // Upload to imgbb
            const formDataUpload = new FormData();
            formDataUpload.append('key', ("TURBOPACK compile-time value", "e53924c2208c2712b5645b88404037e6"));
            formDataUpload.append('image', base64);
            const response = await fetch('https://api.imgbb.com/1/upload', {
                method: 'POST',
                body: formDataUpload
            });
            if (!response.ok) {
                const errorText = await response.text();
                console.error('imgbb API error:', response.status, errorText);
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const contentType = response.headers.get('content-type');
            if (!contentType || !contentType.includes('application/json')) {
                const text = await response.text();
                console.error('Expected JSON but got:', contentType, text.substring(0, 100));
                throw new Error('imgbb response is not JSON');
            }
            const data = await response.json();
            if (data.success) {
                uploadedUrls.push(data.data.url);
                console.log('✅ Image uploaded to imgbb:', data.data.url);
            } else {
                console.error('❌ imgbb upload failed:', data);
                throw new Error(data.error?.message || 'Image upload failed');
            }
        } catch (error) {
            console.error('Error uploading image:', error);
            throw error;
        }
    }
    return uploadedUrls;
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/api.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * API utility functions for the Dinajpur City portal
 */ // Get the API base URL from environment variables
__turbopack_context__.s([
    "apiCall",
    ()=>apiCall,
    "apiDelete",
    ()=>apiDelete,
    "apiGet",
    ()=>apiGet,
    "apiPost",
    ()=>apiPost,
    "apiPut",
    ()=>apiPut,
    "getApiBaseUrl",
    ()=>getApiBaseUrl,
    "safeJsonResponse",
    ()=>safeJsonResponse
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
const getApiBaseUrl = ()=>{
    return ("TURBOPACK compile-time value", "http://localhost:5000") || 'http://localhost:5000';
};
const apiCall = async (endpoint, options = {})=>{
    const baseUrl = getApiBaseUrl();
    const url = `${baseUrl}${endpoint}`;
    // Don't set Content-Type for FormData - let browser set it with boundary
    const isFormData = options.body instanceof FormData;
    const defaultOptions = {
        headers: isFormData ? {
            ...options.headers
        } : {
            'Content-Type': 'application/json',
            ...options.headers
        },
        // Mobile-friendly options
        signal: AbortSignal.timeout(20000),
        mode: 'cors',
        credentials: 'omit',
        cache: 'default'
    };
    try {
        console.log('[API] Fetching:', url);
        const response = await fetch(url, {
            ...defaultOptions,
            ...options
        });
        console.log('[API] Response status:', response.status, 'from:', url);
        // Create a safe response wrapper that handles JSON parsing errors
        const safeResponse = {
            ...response,
            async json () {
                // Check if response is OK
                if (!response.ok) {
                    let errorText;
                    try {
                        const cloned = response.clone();
                        errorText = await cloned.text();
                    } catch  {
                        errorText = 'Could not read error response';
                    }
                    console.error('HTTP error:', response.status, response.statusText);
                    console.error('Error response preview:', errorText.substring(0, 300));
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                // Check content-type
                const contentType = response.headers.get('content-type');
                if (!contentType || !contentType.includes('application/json')) {
                    let text;
                    try {
                        const cloned = response.clone();
                        text = await cloned.text();
                    } catch  {
                        text = 'Could not read response';
                    }
                    console.error('Expected JSON but got content-type:', contentType);
                    console.error('Response preview:', text.substring(0, 300));
                    throw new Error(`Response is not JSON. Content-Type: ${contentType || 'missing'}`);
                }
                // Safe to parse as JSON
                return response.json();
            }
        };
        return safeResponse;
    } catch (error) {
        console.error('[API] Fetch error:', {
            url,
            message: error.message,
            name: error.name,
            isTimeout: error.name === 'AbortError' || error.name === 'TimeoutError'
        });
        // For timeout errors on mobile, retry once with longer timeout
        if (error.name === 'AbortError' || error.name === 'TimeoutError') {
            console.log('[API] Timeout detected, retrying with extended timeout...');
            try {
                const retryOptions = {
                    ...defaultOptions,
                    ...options,
                    signal: AbortSignal.timeout(30000)
                };
                const retryResponse = await fetch(url, retryOptions);
                console.log('[API] Retry successful:', retryResponse.status);
                // Also wrap the retry response with safe JSON parsing
                const safeRetryResponse = {
                    ...retryResponse,
                    async json () {
                        if (!retryResponse.ok) {
                            let errorText;
                            try {
                                const cloned = retryResponse.clone();
                                errorText = await cloned.text();
                            } catch  {
                                errorText = 'Could not read error response';
                            }
                            console.error('HTTP error (retry):', retryResponse.status, retryResponse.statusText);
                            console.error('Error response preview:', errorText.substring(0, 300));
                            throw new Error(`HTTP error! status: ${retryResponse.status}`);
                        }
                        const contentType = retryResponse.headers.get('content-type');
                        if (!contentType || !contentType.includes('application/json')) {
                            let text;
                            try {
                                const cloned = retryResponse.clone();
                                text = await cloned.text();
                            } catch  {
                                text = 'Could not read response';
                            }
                            console.error('Expected JSON but got content-type (retry):', contentType);
                            console.error('Response preview:', text.substring(0, 300));
                            throw new Error(`Response is not JSON. Content-Type: ${contentType || 'missing'}`);
                        }
                        return retryResponse.json();
                    }
                };
                return safeRetryResponse;
            } catch (retryError) {
                console.error('[API] Retry failed:', retryError.message);
                throw retryError;
            }
        }
        throw error;
    }
};
const apiGet = async (endpoint)=>{
    const response = await apiCall(endpoint);
    if (!response.ok) {
        const errorText = await response.text();
        console.error('API GET error:', response.status, response.statusText, errorText);
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
        return response.json();
    }
    return response.text();
};
const apiPost = async (endpoint, data)=>{
    const response = await apiCall(endpoint, {
        method: 'POST',
        body: JSON.stringify(data)
    });
    if (!response.ok) {
        const errorText = await response.text();
        console.error('API POST error:', response.status, response.statusText, errorText);
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
        return response.json();
    }
    return response.text();
};
const apiPut = async (endpoint, data)=>{
    const response = await apiCall(endpoint, {
        method: 'PUT',
        body: JSON.stringify(data)
    });
    if (!response.ok) {
        const errorText = await response.text();
        console.error('API PUT error:', response.status, response.statusText, errorText);
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
        return response.json();
    }
    return response.text();
};
const apiDelete = async (endpoint)=>{
    const response = await apiCall(endpoint, {
        method: 'DELETE'
    });
    if (!response.ok) {
        const errorText = await response.text();
        console.error('API DELETE error:', response.status, response.statusText, errorText);
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
        return response.json();
    }
    return response.text();
};
const safeJsonResponse = async (response)=>{
    if (!response.ok) {
        let errorText;
        try {
            errorText = await response.text();
        } catch  {
            errorText = 'Could not read error response';
        }
        console.error('HTTP error:', response.status, response.statusText, errorText);
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    const contentType = response.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
        let text;
        try {
            text = await response.text();
        } catch  {
            text = 'Could not read response';
        }
        console.error('Expected JSON but got:', contentType, text.substring(0, 200));
        throw new Error('Response is not JSON');
    }
    return response.json();
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/category/[slug]/page.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Page
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$TouristPlaces$2f$TouristPlacesDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Components/TouristPlaces/TouristPlacesDisplay.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$HouseRentals$2f$HouseRentalsDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Components/HouseRentals/HouseRentalsDisplay.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$FireServices$2f$FireServicesDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Components/FireServices/FireServicesDisplay.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$Hospitals$2f$HospitalsDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Components/Hospitals/HospitalsDisplay.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$BusServices$2f$BusServicesDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Components/BusServices/BusServicesDisplay.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$Jobs$2f$JobsDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Components/Jobs/JobsDisplay.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$Entrepreneurs$2f$EntrepreneursDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Components/Entrepreneurs/EntrepreneursDisplay.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$MarketRates$2f$MarketRatesDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Components/MarketRates/MarketRatesDisplay.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$Properties$2f$PropertiesDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Components/Properties/PropertiesDisplay.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$ElectricityOffices$2f$ElectricityOfficeDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Components/ElectricityOffices/ElectricityOfficeDisplay.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$TrainServices$2f$TrainServicesDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Components/TrainServices/TrainServicesDisplay.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$CourierServices$2f$CourierServicesDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Components/CourierServices/CourierServicesDisplay.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$DiagnosticCenters$2f$DiagnosticCentersDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Components/DiagnosticCenters/DiagnosticCentersDisplay.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$Teachers$2f$TeachersDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Components/Teachers/TeachersDisplay.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$MunicipalServices$2f$MunicipalServicesDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Components/MunicipalServices/MunicipalServicesDisplay.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$Restaurants$2f$RestaurantsDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Components/Restaurants/RestaurantsDisplay.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$Hotels$2f$HotelsDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Components/Hotels/HotelsDisplay.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$PoliceStations$2f$PoliceStationsDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Components/PoliceStations/PoliceStationsDisplay.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$BloodServices$2f$BloodServicesDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Components/BloodServices/BloodServicesDisplay.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$Products$2f$ProductsDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Components/Products/ProductsDisplay.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$Category$2f$CategoryDetailPage$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Components/Category/CategoryDetailPage.jsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
function Page() {
    _s();
    const params = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useParams"])();
    const categorySlug = params?.slug || '';
    // Decode the slug to get the actual category name
    const categoryName = decodeURIComponent(categorySlug).replace(/-/g, ' ').trim();
    // Check if this is the tourist places category
    const isTouristPlacesCategory = categoryName === 'দর্শনীয় স্থান' || categorySlug === 'দর্শনীয়-স্থান' || categorySlug === '%E0%A6%A6%E0%A6%B0%E0%A7%8D%E0%A6%B6%E0%A6%A8%E0%A7%80%E0%A7%9F-%E0%A6%B8%E0%A7%8D%E0%A6%A5%E0%A6%BE%E0%A6%A8';
    // Check if this is the house rentals category
    const isHouseRentalsCategory = categoryName === 'বাসা ভাড়া' || categorySlug === 'বাসা-ভাড়া' || categorySlug === '%E0%A6%AC%E0%A6%BE%E0%A6%B8%E0%A6%BE-%E0%A6%AD%E0%A6%BE%E0%A7%9C%E0%A6%BE';
    // Check if this is the fire service category
    const isFireServiceCategory = categoryName === 'ফায়ার সার্ভিস' || categorySlug === 'ফায়ার-সার্ভিস' || categorySlug === '%E0%A6%AB%E0%A6%BE%E0%A7%9F%E0%A6%BE%E0%A6%B0-%E0%A6%B8%E0%A6%BE%E0%A6%B0%E0%A7%8D%E0%A6%AD%E0%A6%BF%E0%A6%B8';
    // Check if this is the hospital category
    const isHospitalCategory = categoryName === 'হাসপাতাল' || categorySlug === 'হাসপাতাল' || categorySlug === '%E0%A6%B9%E0%A6%BE%E0%A6%B8%E0%A6%AA%E0%A6%BE%E0%A6%A4%E0%A6%BE%E0%A6%B2';
    // Check if this is the bus service category
    const isBusServiceCategory = categoryName === 'বাস সেবা' || categorySlug === 'বাস-সেবা' || categorySlug === '%E0%A6%AC%E0%A6%BE%E0%A6%B8-%E0%A6%B8%E0%A7%87%E0%A6%AC%E0%A6%BE';
    // Check if this is the job category
    const isJobCategory = categoryName === 'চাকরি তথ্য' || categorySlug === 'চাকরি-তথ্য' || categorySlug === '%E0%A6%9A%E0%A6%BE%E0%A6%95%E0%A6%B0%E0%A6%BF-%E0%A6%A4%E0%A6%A5%E0%A7%8D%E0%A6%AF';
    // Check if this is the entrepreneur category
    const isEntrepreneurCategory = categoryName === 'উদ্যোক্তা কর্নার' || categorySlug === 'উদ্যোক্তা-কর্নার' || categorySlug === '%E0%A6%89%E0%A6%A6%E0%A7%8D%E0%A6%AF%E0%A7%8B%E0%A6%95%E0%A7%8D%E0%A6%A4%E0%A6%BE-%E0%A6%95%E0%A6%B0%E0%A7%8D%E0%A6%A8%E0%A6%BE%E0%A6%B0';
    // Check if this is the market rates category
    const isMarketRatesCategory = categoryName === 'আজকের বাজার দর' || categorySlug === 'আজকের-বাজার-দর' || categorySlug === '%E0%A6%86%E0%A6%9C%E0%A6%95%E0%A7%87%E0%A6%B0-%E0%A6%AC%E0%A6%BE%E0%A6%9C%E0%A6%BE%E0%A6%B0-%E0%A6%A6%E0%A6%B0';
    // Check if this is the properties category
    const isPropertiesCategory = categoryName === 'ফ্ল্যাট ও জমি' || categorySlug === 'ফ্ল্যাট-ও-জমি' || categorySlug === '%E0%A6%AB%E0%A7%8D%E0%A6%B2%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%9F-%E0%A6%93-%E0%A6%9C%E0%A6%AE%E0%A6%BF';
    // Check if this is the electricity office category
    const isElectricityOfficeCategory = categoryName === 'বিদ্যুৎ অফিস' || categorySlug === 'বিদ্যুৎ-অফিস' || categorySlug === '%E0%A6%AC%E0%A6%BF%E0%A6%A6%E0%A7%8D%E0%A6%AF%E0%A7%81%E0%A6%A4%E0%A7%8D-%E0%A6%85%E0%A6%AB%E0%A6%BF%E0%A6%B8';
    // Check if this is the train service category
    const isTrainServiceCategory = categoryName === 'ট্রেন সেবা' || categorySlug === 'ট্রেন-সেবা' || categorySlug === '%E0%A6%9F%E0%A7%8D%E0%A6%B0%E0%A7%87%E0%A6%A8-%E0%A6%B8%E0%A7%87%E0%A6%AC%E0%A6%BE';
    // Check if this is the courier service category
    const isCourierServiceCategory = categoryName === 'কুরিয়ার সেবা' || categorySlug === 'কুরিয়ার-সেবা' || categorySlug === '%E0%A6%95%E0%A7%81%E0%A6%B0%E0%A6%BF%E0%A7%9F%E0%A6%BE%E0%A6%B0-%E0%A6%B8%E0%A7%87%E0%A6%AC%E0%A6%BE';
    // Check if this is the diagnostic center category
    const isDiagnosticCenterCategory = categoryName === 'ডায়াগনস্টিক সেন্টার' || categorySlug === 'ডায়াগনস্টিক-সেন্টার' || categorySlug === '%E0%A6%A1%E0%A6%BE%E0%A7%9F%E0%A6%BE%E0%A6%97%E0%A6%A8%E0%A6%B8%E0%A7%8D%E0%A6%9F%E0%A6%BF%E0%A6%95-%E0%A6%B8%E0%A7%87%E0%A6%A8%E0%A7%8D%E0%A6%9F%E0%A6%BE%E0%A6%B0';
    // Check if this is the teacher category
    const isTeacherCategory = categoryName === 'শিক্ষক তালিকা' || categorySlug === 'শিক্ষক-তালিকা' || categorySlug === '%E0%A6%B6%E0%A6%BF%E0%A6%95%E0%A7%8D%E0%A6%B7%E0%A6%95-%E0%A6%A4%E0%A6%BE%E0%A6%B2%E0%A6%BF%E0%A6%95%E0%A6%BE';
    // Check if this is the municipal services category
    const isMunicipalServicesCategory = categoryName === 'পৌর সেবা' || categorySlug === 'পৌর-সেবা' || categorySlug === '%E0%A6%AA%E0%A7%8C%E0%A6%B0-%E0%A6%B8%E0%A7%87%E0%A6%AC%E0%A6%BE';
    // Check if this is the restaurant category
    const isRestaurantCategory = categoryName === 'রেস্টুরেন্ট' || categorySlug === 'রেস্টুরেন্ট' || categorySlug === '%E0%A6%B0%E0%A7%87%E0%A6%B8%E0%A7%8D%E0%A6%9F%E0%A7%81%E0%A6%B0%E0%A7%87%E0%A6%A8%E0%A7%8D%E0%A6%9F';
    // Check if this is the hotels category
    const isHotelsCategory = categoryName === 'হোটেল' || categorySlug === 'হোটেল' || categorySlug === '%E0%A6%B9%E0%A7%8B%E0%A6%9F%E0%A7%87%E0%A6%B2';
    // Check if this is the police stations category
    const isPoliceStationsCategory = categoryName === 'থানা পুলিশ' || categorySlug === 'থানা-পুলিশ' || categorySlug === '%E0%A6%A5%E0%A6%BE%E0%A6%A8%E0%A6%BE-%E0%A6%AA%E0%A7%81%E0%A6%B2%E0%A6%BF%E0%A6%B6';
    // Check if this is the blood services category
    const isBloodServicesCategory = categoryName === 'রক্ত সেবা' || categorySlug === 'রক্ত-সেবা' || categorySlug === '%E0%A6%B0%E0%A6%95%E0%A7%8D%E0%A6%A4-%E0%A6%B8%E0%A7%87%E0%A6%AC%E0%A6%BE';
    // Check if this is the products/shopping category
    const isProductsCategory = categoryName === 'কেনাকাটা' || categorySlug === 'কেনাকাটা' || categorySlug === '%E0%A6%95%E0%A7%87%E0%A6%A8%E0%A6%BE%E0%A6%95%E0%A6%BE%E0%A6%9F%E0%A6%BE';
    // Render specialized components
    if (isTouristPlacesCategory) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$TouristPlaces$2f$TouristPlacesDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/app/category/[slug]/page.jsx",
            lineNumber: 137,
            columnNumber: 16
        }, this);
    }
    if (isHouseRentalsCategory) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$HouseRentals$2f$HouseRentalsDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/app/category/[slug]/page.jsx",
            lineNumber: 141,
            columnNumber: 16
        }, this);
    }
    if (isFireServiceCategory) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$FireServices$2f$FireServicesDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/app/category/[slug]/page.jsx",
            lineNumber: 145,
            columnNumber: 16
        }, this);
    }
    if (isHospitalCategory) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$Hospitals$2f$HospitalsDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/app/category/[slug]/page.jsx",
            lineNumber: 149,
            columnNumber: 16
        }, this);
    }
    if (isBusServiceCategory) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$BusServices$2f$BusServicesDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/app/category/[slug]/page.jsx",
            lineNumber: 153,
            columnNumber: 16
        }, this);
    }
    if (isJobCategory) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$Jobs$2f$JobsDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/app/category/[slug]/page.jsx",
            lineNumber: 157,
            columnNumber: 16
        }, this);
    }
    if (isEntrepreneurCategory) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$Entrepreneurs$2f$EntrepreneursDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/app/category/[slug]/page.jsx",
            lineNumber: 161,
            columnNumber: 16
        }, this);
    }
    if (isMarketRatesCategory) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$MarketRates$2f$MarketRatesDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/app/category/[slug]/page.jsx",
            lineNumber: 165,
            columnNumber: 16
        }, this);
    }
    if (isPropertiesCategory) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$Properties$2f$PropertiesDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/app/category/[slug]/page.jsx",
            lineNumber: 169,
            columnNumber: 16
        }, this);
    }
    if (isElectricityOfficeCategory) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$ElectricityOffices$2f$ElectricityOfficeDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/app/category/[slug]/page.jsx",
            lineNumber: 173,
            columnNumber: 16
        }, this);
    }
    if (isTrainServiceCategory) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$TrainServices$2f$TrainServicesDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/app/category/[slug]/page.jsx",
            lineNumber: 177,
            columnNumber: 16
        }, this);
    }
    if (isCourierServiceCategory) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$CourierServices$2f$CourierServicesDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/app/category/[slug]/page.jsx",
            lineNumber: 181,
            columnNumber: 16
        }, this);
    }
    if (isDiagnosticCenterCategory) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$DiagnosticCenters$2f$DiagnosticCentersDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/app/category/[slug]/page.jsx",
            lineNumber: 185,
            columnNumber: 16
        }, this);
    }
    if (isTeacherCategory) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$Teachers$2f$TeachersDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/app/category/[slug]/page.jsx",
            lineNumber: 189,
            columnNumber: 16
        }, this);
    }
    if (isMunicipalServicesCategory) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$MunicipalServices$2f$MunicipalServicesDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/app/category/[slug]/page.jsx",
            lineNumber: 193,
            columnNumber: 16
        }, this);
    }
    if (isRestaurantCategory) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$Restaurants$2f$RestaurantsDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/app/category/[slug]/page.jsx",
            lineNumber: 197,
            columnNumber: 16
        }, this);
    }
    if (isHotelsCategory) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$Hotels$2f$HotelsDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/app/category/[slug]/page.jsx",
            lineNumber: 201,
            columnNumber: 16
        }, this);
    }
    if (isPoliceStationsCategory) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$PoliceStations$2f$PoliceStationsDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/app/category/[slug]/page.jsx",
            lineNumber: 205,
            columnNumber: 16
        }, this);
    }
    if (isBloodServicesCategory) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$BloodServices$2f$BloodServicesDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/app/category/[slug]/page.jsx",
            lineNumber: 209,
            columnNumber: 16
        }, this);
    }
    if (isProductsCategory) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$Products$2f$ProductsDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/app/category/[slug]/page.jsx",
            lineNumber: 213,
            columnNumber: 16
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$Category$2f$CategoryDetailPage$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
        fileName: "[project]/app/category/[slug]/page.jsx",
        lineNumber: 216,
        columnNumber: 12
    }, this);
}
_s(Page, "+jVsTcECDRo3yq2d7EQxlN9Ixog=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useParams"]
    ];
});
_c = Page;
var _c;
__turbopack_context__.k.register(_c, "Page");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_70ad0642._.js.map