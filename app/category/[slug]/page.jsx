'use client';

import { useParams, useSearchParams } from 'next/navigation';
import TouristPlacesDisplay from '@/Components/TouristPlaces/TouristPlacesDisplay';
import HouseRentalsDisplay from '@/Components/HouseRentals/HouseRentalsDisplay';
import FireServicesDisplay from '@/Components/FireServices/FireServicesDisplay';
import HospitalsDisplay from '@/Components/Hospitals/HospitalsDisplay';
import BusServicesDisplay from '@/Components/BusServices/BusServicesDisplay';
import JobsDisplay from '@/Components/Jobs/JobsDisplay';
import EntrepreneursDisplay from '@/Components/Entrepreneurs/EntrepreneursDisplay';
import MarketRatesDisplay from '@/Components/MarketRates/MarketRatesDisplay';
import PropertiesDisplay from '@/Components/Properties/PropertiesDisplay';
import ElectricityOfficeDisplay from '@/Components/ElectricityOffices/ElectricityOfficeDisplay';
import TrainServicesDisplay from '@/Components/TrainServices/TrainServicesDisplay';
import CourierServicesDisplay from '@/Components/CourierServices/CourierServicesDisplay';
import DiagnosticCentersDisplay from '@/Components/DiagnosticCenters/DiagnosticCentersDisplay';
import TeachersDisplay from '@/Components/Teachers/TeachersDisplay';
import MunicipalServicesDisplay from '@/Components/MunicipalServices/MunicipalServicesDisplay';
import RestaurantsDisplay from '@/Components/Restaurants/RestaurantsDisplay';
import HotelsDisplay from '@/Components/Hotels/HotelsDisplay';
import PoliceStationsDisplay from '@/Components/PoliceStations/PoliceStationsDisplay';
import BloodServicesDisplay from '@/Components/BloodServices/BloodServicesDisplay';
import ProductsDisplay from '@/Components/Products/ProductsDisplay';
import RajMistriPage from '@/app/mistri-seba/raj-mistri/page';
import CarpenterMistriPage from '@/app/mistri-seba/carpenter-mistri/page';
import RangMistriPage from '@/app/mistri-seba/rang-mistri/page';
import NolkupMistriPage from '@/app/mistri-seba/nolkup-mistri/page';
import SanitaryMistriPage from '@/app/mistri-seba/sanitary-mistri/page';
import GariServicingPage from '@/app/mistri-seba/gari-servicing/page';
import BikeMistriPage from '@/app/mistri-seba/bike-mistri/page';
import WifiTechnicianPage from '@/app/mistri-seba/wifi-technician/page';
import AcServicingPage from '@/app/mistri-seba/ac-servicing/page';
import FridgeServicingPage from '@/app/mistri-seba/fridge-servicing/page';
import MobileServicingPage from '@/app/mistri-seba/mobile-servicing/page';
import ComputerServicingPage from '@/app/mistri-seba/computer-servicing/page';
import ElectricianPage from '@/app/mistri-seba/electrician/page';
import CctvServicingPage from '@/app/mistri-seba/cctv-servicing/page';
import TvServicingPage from '@/app/mistri-seba/tv-servicing/page';
import OtherServicesPage from '@/app/mistri-seba/other-services/page';
import CateringServicePage from '@/app/mistri-seba/catering-service/page';
import PhotographerPage from '@/app/mistri-seba/photographer/page';
import EventManagementPage from '@/app/mistri-seba/event-management/page';
import CommunityCenterPage from '@/app/mistri-seba/community-center/page';
import DecoratorPage from '@/app/mistri-seba/decorator/page';
import LightSoundPage from '@/app/mistri-seba/light-sound/page';
import AlponaArtistPage from '@/app/mistri-seba/alpona-artist/page';
import CardiologyPublicPage from '@/app/mistri-seba/cardiology/page';
import SurgeryPublicPage from '@/app/mistri-seba/surgery/page';
import DentistryPublicPage from '@/app/mistri-seba/dentistry/page';
import DermatologyPublicPage from '@/app/mistri-seba/dermatology/page';
import EndocrinologyPublicPage from '@/app/mistri-seba/endocrinology/page';
import EntPublicPage from '@/app/mistri-seba/ent/page';
import OphthalmologyPublicPage from '@/app/mistri-seba/ophthalmology/page';
import HepatologyPublicPage from '@/app/mistri-seba/hepatology/page';
import UrologyPublicPage from '@/app/mistri-seba/urology/page';
import ObstetricsPublicPage from '@/app/mistri-seba/obstetrics/page';
import PharmacyPublicPage from '@/app/mistri-seba/pharmacy/page';
import NephrologyPublicPage from '@/app/mistri-seba/nephrology/page';
import NeurologyPublicPage from '@/app/mistri-seba/neurology/page';
import NutritionPublicPage from '@/app/mistri-seba/nutrition/page';
import OncologyPublicPage from '@/app/mistri-seba/oncology/page';
import OrthopedicsPublicPage from '@/app/mistri-seba/orthopedics/page';
import PainMedicinePublicPage from '@/app/mistri-seba/pain-medicine/page';
import PediatricsPublicPage from '@/app/mistri-seba/pediatrics/page';
import VeterinaryPublicPage from '@/app/mistri-seba/veterinary/page';
import AnesthesiologyPublicPage from '@/app/mistri-seba/anesthesiology/page';
import BehaviorHypertensionPublicPage from '@/app/mistri-seba/behavior-hypertension/page';
import PhysiotherapyPublicPage from '@/app/mistri-seba/physiotherapy/page';
import SchoolPublicPage from '@/app/mistri-seba/school/page';
import AmbulancePublicPage from '@/app/mistri-seba/ambulance/page';
import PrivateCarPublicPage from '@/app/mistri-seba/private-car/page';
import CategoryDetailPage from '@/Components/Category/CategoryDetailPage';

export default function Page() {
    const params = useParams();
    const searchParams = useSearchParams();
    const subcategoryParam = searchParams?.get?.('subcategory');
    const categorySlug = params?.slug || '';
    
    // Decode the slug to get the actual category name
    const categoryName = decodeURIComponent(categorySlug)
        .replace(/-/g, ' ')
        .trim();

    const isRajMistriCategory = categoryName === 'রাজ মিস্ত্রি' ||
                                categorySlug === 'raj-mistri' ||
                                categorySlug === 'রাজ-মিস্ত্রি' ||
                                categorySlug === '%E0%A6%B0%E0%A6%BE%E0%A6%9C-%E0%A6%AE%E0%A6%BF%E0%A6%B8%E0%A7%8D%E0%A6%A4%E0%A7%8D%E0%A6%B0%E0%A6%BF' ||
                                subcategoryParam === 'রাজ মিস্ত্রি' ||
                                subcategoryParam === 'raj-mistri';

    if (isRajMistriCategory) {
        return <RajMistriPage />;
    }

    const isCarpenterCategory = categoryName === 'কার্পেন্টার মিস্ত্রি' ||
                                categorySlug === 'carpenter-mistri' ||
                                categorySlug === 'কার্পেন্টার-মিস্ত্রি' ||
                                subcategoryParam === 'কার্পেন্টার মিস্ত্রি' ||
                                subcategoryParam === 'carpenter-mistri';

    if (isCarpenterCategory) {
        return <CarpenterMistriPage />;
    }

    const isRangCategory = categoryName === 'রং মিস্ত্রি' ||
                           categorySlug === 'rang-mistri' ||
                           categorySlug === 'রং-মিস্ত্রি' ||
                           subcategoryParam === 'রং মিস্ত্রি' ||
                           subcategoryParam === 'rang-mistri';

    if (isRangCategory) {
        return <RangMistriPage />;
    }

    const isNolkupCategory = categoryName === 'নলকূপ মিস্ত্রি' ||
                             categoryName === 'প্লাম্বিং নলকূপ মিস্ত্রি' ||
                             categorySlug === 'nolkup-mistri' ||
                             categorySlug === 'নলকূপ-মিস্ত্রি' ||
                             subcategoryParam === 'নলকূপ মিস্ত্রি' ||
                             subcategoryParam === 'প্লাম্বিং/নলকূপ মিস্ত্রি' ||
                             subcategoryParam === 'nolkup-mistri';

    if (isNolkupCategory) {
        return <NolkupMistriPage />;
    }

    const isSanitaryCategory = categoryName === 'স্যানিটারি মিস্ত্রি' ||
                               categorySlug === 'sanitary-mistri' ||
                               categorySlug === 'স্যানিটারি-মিস্ত্রি' ||
                               subcategoryParam === 'স্যানিটারি মিস্ত্রি' ||
                               subcategoryParam === 'sanitary-mistri';

    if (isSanitaryCategory) {
        return <SanitaryMistriPage />;
    }

    const isGariServicingCategory = categoryName === 'গাড়ী সার্ভিসিং' ||
                                    categoryName === 'গাড়ি সার্ভিসিং' ||
                                    categorySlug === 'gari-servicing' ||
                                    categorySlug === 'গাড়ী-সার্ভিসিং' ||
                                    subcategoryParam === 'গাড়ী সার্ভিসিং' ||
                                    subcategoryParam === 'গাড়ি সার্ভিসিং' ||
                                    subcategoryParam === 'gari-servicing';

    if (isGariServicingCategory) {
        return <GariServicingPage />;
    }

    const isBikeCategory = categoryName === 'বাইকের মিস্ত্রি' ||
                           categoryName === 'বাইক মিস্ত্রি' ||
                           categorySlug === 'bike-mistri' ||
                           categorySlug === 'বাইকের-মিস্ত্রি' ||
                           subcategoryParam === 'বাইকের মিস্ত্রি' ||
                           subcategoryParam === 'বাইক মিস্ত্রি' ||
                           subcategoryParam === 'bike-mistri';

    if (isBikeCategory) {
        return <BikeMistriPage />;
    }

    const isWifiCategory = categoryName === 'WiFi টেকনিশিয়ান' ||
                           categoryName === 'ওয়াইফাই টেকনিশিয়ান' ||
                           categorySlug === 'wifi-technician' ||
                           categorySlug === 'WiFi-টেকনিশিয়ান' ||
                           subcategoryParam === 'WiFi টেকনিশিয়ান' ||
                           subcategoryParam === 'ওয়াইফাই টেকনিশিয়ান' ||
                           subcategoryParam === 'wifi-technician';

    if (isWifiCategory) {
        return <WifiTechnicianPage />;
    }

    const isAcCategory = categoryName === 'এসি সার্ভিসিং' ||
                         categoryName === 'এসি সার্ভিসিং ও মেরামত' ||
                         categorySlug === 'ac-servicing' ||
                         categorySlug === 'এসি-সার্ভিসিং' ||
                         subcategoryParam === 'এসি সার্ভিসিং' ||
                         subcategoryParam === 'ac-servicing';

    if (isAcCategory) {
        return <AcServicingPage />;
    }

    const isFridgeCategory = categoryName === 'ফ্রিজ সার্ভিসিং' ||
                             categoryName === 'ফ্রিজ সার্ভিসিং ও মেরামত' ||
                             categorySlug === 'fridge-servicing' ||
                             categorySlug === 'ফ্রিজ-সার্ভিসিং' ||
                             subcategoryParam === 'ফ্রিজ সার্ভিসিং' ||
                             subcategoryParam === 'fridge-servicing';

    if (isFridgeCategory) {
        return <FridgeServicingPage />;
    }

    const isMobileCategory = categoryName === 'মোবাইল সার্ভিসিং' ||
                             categoryName === 'মোবাইল সার্ভিসিং ও মেরামত' ||
                             categorySlug === 'mobile-servicing' ||
                             categorySlug === 'মোবাইল-সার্ভিসিং' ||
                             categorySlug === 'মোবাইল%20সার্ভিসিং' ||
                             subcategoryParam === 'মোবাইল সার্ভিসিং' ||
                             subcategoryParam === 'mobile-servicing';

    if (isMobileCategory) {
        return <MobileServicingPage />;
    }

    const isComputerCategory = categoryName === 'কম্পিউটার সার্ভিসিং' ||
                               categoryName === 'কম্পিউটার সার্ভিসিং ও মেরামত' ||
                               categorySlug === 'computer-servicing' ||
                               categorySlug === 'কম্পিউটার-সার্ভিসিং' ||
                               categorySlug === 'কম্পিউটার%20সার্ভিসিং' ||
                               subcategoryParam === 'কম্পিউটার সার্ভিসিং' ||
                               subcategoryParam === 'computer-servicing';

    if (isComputerCategory) {
        return <ComputerServicingPage />;
    }

    const isElectricianCategory = categoryName === 'ইলেকট্রিশিয়ান' ||
                                  categoryName === 'ইলেকট্রিশিয়ান সেবা' ||
                                  categoryName === 'ইলেকট্রিক ওয়্যারিং' ||
                                  categorySlug === 'electrician' ||
                                  categorySlug === 'ইলেকট্রিশিয়ান' ||
                                  categorySlug === '%E0%A6%87%E0%A6%B2%E0%A7%87%E0%A6%95%E0%A6%9F%E0%A7%8D%E0%A6%B0%E0%A6%BF%E0%A6%B6%E0%A6%BF%E0%A6%AF%E0%A6%BC%E0%A6%AE' ||
                                  subcategoryParam === 'ইলেকট্রিশিয়ান' ||
                                  subcategoryParam === 'electrician';

    if (isElectricianCategory) {
        return <ElectricianPage />;
    }

    const isCctvCategory = categoryName === 'CCTV সার্ভিসিং' ||
                           categoryName === 'cctv সার্ভিসিং' ||
                           categoryName === 'সিসিটিভি সার্ভিসিং' ||
                           categoryName === 'সিসিটিভি ক্যামেরা' ||
                           categoryName === 'সিসিটিভি সার্ভিসিং ও ইনস্টলেশন' ||
                           categorySlug === 'cctv-servicing' ||
                           categorySlug === 'CCTV-servicing' ||
                           categorySlug === 'CCTV-সার্ভিসিং' ||
                           categorySlug === 'cctv-সার্ভিসিং' ||
                           categorySlug === 'CCTV%20সার্ভিসিং' ||
                           categorySlug === 'cctv%20সার্ভিসিং' ||
                           categorySlug === 'সিসিটিভি-সার্ভিসিং' ||
                           categorySlug === 'সিসিটিভি%20সার্ভিসিং' ||
                           categorySlug === '%E0%A6%B8%E0%A6%BF%E0%A6%B8%E0%A6%BF%E0%A6%9F%E0%A6%BF%E0%A6%AD%E0%A6%BF-%E0%A6%B8%E0%A6%BE%E0%A6%B0%E0%A7%8D%E0%A6%AD%E0%A6%BF%E0%A6%B8%E0%A6%BF%E0%A6%82' ||
                           subcategoryParam === 'CCTV সার্ভিসিং' ||
                           subcategoryParam === 'cctv সার্ভিসিং' ||
                           subcategoryParam === 'সিসিটিভি সার্ভিসিং' ||
                           subcategoryParam === 'cctv-servicing' ||
                           (categoryName && categoryName.toLowerCase().includes('cctv')) ||
                           (categoryName && categoryName.includes('সিসিটিভি')) ||
                           (subcategoryParam && subcategoryParam.toLowerCase().includes('cctv')) ||
                           (subcategoryParam && subcategoryParam.includes('সিসিটিভি'));

    if (isCctvCategory) {
        return <CctvServicingPage />;
    }

    const isTvCategory = categoryName === 'টিভি সার্ভিসিং' ||
                         categoryName === 'TV সার্ভিসিং' ||
                         categoryName === 'tv সার্ভিসিং' ||
                         categorySlug === 'tv-servicing' ||
                         categorySlug === 'TV-servicing' ||
                         categorySlug === 'TV-সার্ভিসিং' ||
                         categorySlug === 'tv-সার্ভিসিং' ||
                         categorySlug === 'TV%20সার্ভিসিং' ||
                         categorySlug === 'tv%20সার্ভিসিং' ||
                         categorySlug === 'টিভি-সার্ভিসিং' ||
                         categorySlug === 'টিভি%20সার্ভিসিং' ||
                         categorySlug === '%E0%A6%9F%E0%A6%BF%E0%A6%AD%E0%A6%BF-%E0%A6%B8%E0%A6%BE%E0%A6%B0%E0%A7%8D%E0%A6%AD%E0%A6%BF%E0%A6%B8%E0%A6%BF%E0%A6%82' ||
                         subcategoryParam === 'টিভি সার্ভিসিং' ||
                         subcategoryParam === 'TV সার্ভিসিং' ||
                         subcategoryParam === 'tv-servicing' ||
                         (categoryName && categoryName.toLowerCase().includes('tv')) ||
                         (categoryName && categoryName.includes('টিভি')) ||
                         (subcategoryParam && subcategoryParam.toLowerCase().includes('tv')) ||
                         (subcategoryParam && subcategoryParam.includes('টিভি'));

    if (isTvCategory) {
        return <TvServicingPage />;
    }

    const isOtherServicesCategory = categoryName === 'অন্যান্য সার্ভিস' ||
                                    categoryName === 'অন্যান্য সেবা' ||
                                    categorySlug === 'other-services' ||
                                    categorySlug === 'other_services' ||
                                    categorySlug === 'অন্যান্য-সার্ভিস' ||
                                    categorySlug === 'অন্যান্য-সেবা' ||
                                    categorySlug === '%E0%A6%85%E0%A6%A8%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%A8%E0%A7%8D%E0%A6%AF-%E0%A6%B8%E0%A6%BE%E0%A6%B0%E0%A7%8D%E0%A6%AD%E0%A6%BF%E0%A6%B8' ||
                                    subcategoryParam === 'অন্যান্য সার্ভিস' ||
                                    subcategoryParam === 'other-services' ||
                                    (categoryName && categoryName.includes('অন্যান্য')) ||
                                    (subcategoryParam && subcategoryParam.includes('অন্যান্য'));

    if (isOtherServicesCategory) {
        return <OtherServicesPage />;
    }

    const isCateringCategory = categoryName === 'ক্যাটারিং সার্ভিস' ||
                               categoryName === 'ক্যাটারিং' ||
                               categoryName === 'বাবুর্চি' ||
                               categorySlug === 'catering-service' ||
                               categorySlug === 'catering' ||
                               categorySlug === 'ক্যাটারিং-সার্ভিস' ||
                               categorySlug === 'ক্যাটারিং' ||
                               categorySlug === '%E0%A6%95%E0%A6%AF%E0%A6%BE%E0%A6%9F%E0%A6%BE%E0%A6%B0%E0%A6%BF%E0%A6%82-%E0%A6%B8%E0%A6%BE%E0%A6%B0%E0%A7%8D%E0%A6%AD%E0%A6%BF%E0%A6%B8' ||
                               subcategoryParam === 'ক্যাটারিং সার্ভিস' ||
                               subcategoryParam === 'catering-service' ||
                               (categoryName && (categoryName.includes('ক্যাটারিং') || categoryName.includes('বাবুর্চি'))) ||
                               (subcategoryParam && (subcategoryParam.includes('ক্যাটারিং') || subcategoryParam.includes('বাবুর্চি')));

    if (isCateringCategory) {
        return <CateringServicePage />;
    }

    const isPhotographerCategory = categoryName === 'ফটোগ্রাফার' ||
                                  categoryName === 'ফটোগ্রাফি' ||
                                  categorySlug === 'photographer' ||
                                  categorySlug === 'photography' ||
                                  categorySlug === 'ফটোগ্রাফার' ||
                                  categorySlug === '%E0%A6%AB%E0%A6%9F%E0%A6%BE%E0%A6%97%E0%A7%8D%E0%A6%B0%E0%A6%BE%E0%A6%AB%E0%A6%BE%E0%A6%B0' ||
                                  subcategoryParam === 'ফটোগ্রাফার' ||
                                  subcategoryParam === 'photographer' ||
                                  (categoryName && (categoryName.includes('ফটোগ্রাফার') || categoryName.includes('ফটোগ্রাফি'))) ||
                                  (subcategoryParam && (subcategoryParam.includes('ফটোগ্রাফার') || subcategoryParam.includes('ফটোগ্রাফি')));

    if (isPhotographerCategory) {
        return <PhotographerPage />;
    }

    const isEventManagementCategory = categoryName === 'ইভেন্ট ম্যানেজমেন্ট' ||
                                     categoryName === 'ইভেন্ট ম্যানেজমেন্ট ও ডেকোরেশন' ||
                                     categorySlug === 'event-management' ||
                                     categorySlug === 'event_management' ||
                                     categorySlug === 'ইভেন্ট-ম্যানেজমেন্ট' ||
                                     categorySlug === 'ইভেন্ট%20ম্যানেজমেন্ট' ||
                                     categorySlug === '%E0%A6%87%E0%A6%AD%E0%A7%87%E0%A6%A8%E0%A7%8D%E0%A6%9F-%E0%A6%AE%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%A8%E0%A7%87%E0%A6%9C%E0%A6%AE%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%A8%E0%A7%8D%E0%A6%9F' ||
                                     subcategoryParam === 'ইভেন্ট ম্যানেজমেন্ট' ||
                                     subcategoryParam === 'event-management' ||
                                     (categoryName && (categoryName.includes('ইভেন্ট') || categoryName.includes('ডেকোরেশন'))) ||
                                     (subcategoryParam && (subcategoryParam.includes('ইভেন্ট') || subcategoryParam.includes('ডেকোরেশন')));

    if (isEventManagementCategory) {
        return <EventManagementPage />;
    }

    const isCommunityCenterCategory = categoryName === 'কমিউনিটি সেন্টার' ||
                                     categoryName === 'কমিউনিটি সেন্টার ও ব্যাংকুয়েট' ||
                                     categoryName === 'কনভেনশন হল' ||
                                     categorySlug === 'community-center' ||
                                     categorySlug === 'community_center' ||
                                     categorySlug === 'কমিউনিটি-সেন্টার' ||
                                     categorySlug === 'কমিউনিটি%20সেন্টার' ||
                                     categorySlug === '%E0%A6%95%E0%A6%AE%E0%A6%BF%E0%A6%89%E0%A6%A8%E0%A6%BF%E0%A6%9F%E0%A6%BF-%E0%A6%B8%E0%A7%87%E0%A6%A8%E0%A7%8D%E0%A6%9F%E0%A6%BE%E0%A6%B0' ||
                                     subcategoryParam === 'কমিউনিটি সেন্টার' ||
                                     subcategoryParam === 'community-center' ||
                                     (categoryName && (categoryName.includes('কমিউনিটি') || categoryName.includes('কনভেনশন'))) ||
                                     (subcategoryParam && (subcategoryParam.includes('কমিউনিটি') || subcategoryParam.includes('কনভেনশন')));

    if (isCommunityCenterCategory) {
        return <CommunityCenterPage />;
    }

    const isDecoratorCategory = categoryName === 'ডেকোরেটর' ||
                               categoryName === 'ডেকোরেশন' ||
                               categoryName === 'ডেকোরেটর ও আলোকসজ্জা' ||
                               categorySlug === 'decorator' ||
                               categorySlug === 'decoration' ||
                               categorySlug === 'ডেকোরেটর' ||
                               categorySlug === 'ডেকোরেশন' ||
                               categorySlug === '%E0%A6%A1%E0%A7%87%E0%A6%95%E0%A7%8B%E0%A6%B0%E0%A7%87%E0%A6%9F%E0%A6%B0' ||
                               subcategoryParam === 'ডেকোরেটর' ||
                               subcategoryParam === 'decorator' ||
                               (categoryName && (categoryName.includes('ডেকোরেটর') || categoryName.includes('ডেকোরেশন'))) ||
                               (subcategoryParam && (subcategoryParam.includes('ডেকোরেটর') || subcategoryParam.includes('ডেকোরেশন')));

    if (isDecoratorCategory) {
        return <DecoratorPage />;
    }

    const isLightSoundCategory = categoryName === 'লাইট সাউন্ড' ||
                                categoryName === 'লাইট ও সাউন্ড' ||
                                categoryName === 'লাইট সাউন্ড সিস্টেম' ||
                                categoryName === 'সাউন্ড সিস্টেম' ||
                                categorySlug === 'light-sound' ||
                                categorySlug === 'light_sound' ||
                                categorySlug === 'লাইট-সাউন্ড' ||
                                categorySlug === 'লাইট%20সাউন্ড' ||
                                categorySlug === '%E0%A6%B2%E0%A6%BE%E0%A6%87%E0%A6%9F-%E0%A6%B8%E0%A6%BE%E0%A6%89%E0%A6%A8%E0%A7%8D%E0%A6%A1' ||
                                subcategoryParam === 'লাইট সাউন্ড' ||
                                subcategoryParam === 'light-sound' ||
                                (categoryName && (categoryName.includes('লাইট') && categoryName.includes('সাউন্ড'))) ||
                                (subcategoryParam && (subcategoryParam.includes('লাইট') && subcategoryParam.includes('সাউন্ড')));

    if (isLightSoundCategory) {
        return <LightSoundPage />;
    }

    const isAlponaArtistCategory = categoryName === 'আলপনা শিল্পী' ||
                                  categoryName === 'আলপনা' ||
                                  categoryName === 'আলপনা ও দেয়ালচিত্র' ||
                                  categoryName === 'দেয়ালচিত্র' ||
                                  categorySlug === 'alpona-artist' ||
                                  categorySlug === 'alpona_artist' ||
                                  categorySlug === 'alpana-artist' ||
                                  categorySlug === 'আলপনা-শিল্পী' ||
                                  categorySlug === 'আলপনা' ||
                                  categorySlug === '%E0%A6%86%E0%A6%B2%E0%A6%AA%E0%A6%A8%E0%A6%BE-%E0%A6%B6%E0%A6%BF%E0%A6%B2%E0%A7%8D%E0%A6%AA%E0%A7%80' ||
                                  subcategoryParam === 'আলপনা শিল্পী' ||
                                  subcategoryParam === 'alpona-artist' ||
                                  (categoryName && (categoryName.includes('আলপনা') || categoryName.includes('দেয়ালচিত্র'))) ||
                                  (subcategoryParam && (subcategoryParam.includes('আলপনা') || subcategoryParam.includes('দেয়ালচিত্র')));

    if (isAlponaArtistCategory) {
        return <AlponaArtistPage />;
    }

    const isCardiologyCategory = categoryName === 'হৃদযন্ত্র বিষয়ক' ||
                                 categoryName === 'হৃদযন্ত্র' ||
                                 categoryName === 'হৃদরোগ' ||
                                 categoryName === 'হৃদরোগ বিশেষজ্ঞ' ||
                                 categoryName === 'কার্ডিওলজি' ||
                                 categoryName === 'কার্ডিওনিক' ||
                                 categoryName === 'কার্ডিওনিক বিষয়ক' ||
                                 categoryName === 'হৃদরোগ সেবা' ||
                                 categorySlug === 'cardiology' ||
                                 categorySlug === 'cardionic' ||
                                 categorySlug === 'cardiac-care' ||
                                 categorySlug === 'হৃদযন্ত্র-বিষয়ক' ||
                                 categorySlug === 'কার্ডিওনিক-বিষয়ক' ||
                                 categorySlug === 'কার্ডিওনিক' ||
                                 categorySlug === 'হৃদরোগ-বিশেষজ্ঞ' ||
                                 categorySlug === 'হৃদরোগ' ||
                                 categorySlug === '%E0%A6%B9%E0%A7%83%E0%A6%A6%E0%A6%AF%E0%A6%AE%E0%A7%8D%E0%A6%A4%E0%A7%8D%E0%A6%B0-%E0%A6%AC%E0%A6%BF%E0%A6%B7%E0%A6%AF%E0%A6%BC%E0%A6%95' ||
                                 subcategoryParam === 'হৃদযন্ত্র বিষয়ক' ||
                                 subcategoryParam === 'কার্ডিওনিক বিষয়ক' ||
                                 subcategoryParam === 'cardiology' ||
                                 subcategoryParam === 'cardionic' ||
                                 (categoryName && (categoryName.includes('হৃদযন্ত্র') || categoryName.includes('হৃদরোগ') || categoryName.includes('কার্ডিওলজি') || categoryName.includes('কার্ডিও'))) ||
                                 (subcategoryParam && (subcategoryParam.includes('হৃদযন্ত্র') || subcategoryParam.includes('হৃদরোগ') || subcategoryParam.includes('কার্ডিওলজি') || subcategoryParam.includes('কার্ডিও')));

    if (isCardiologyCategory) {
        return <CardiologyPublicPage />;
    }

    const isSurgeryCategory = categoryName === 'সার্জারি বিষয়ক' ||
                              categoryName === 'সার্জারি' ||
                              categoryName === 'সার্জারি বিশেষজ্ঞ' ||
                              categoryName === 'জেনারেল সার্জারি' ||
                              categoryName === 'ল্যাপারোস্কোপিক সার্জারি' ||
                              categorySlug === 'surgery' ||
                              categorySlug === 'laparoscopic-surgery' ||
                              categorySlug === 'সার্জারি-বিষয়ক' ||
                              categorySlug === 'সার্জারি-বিশেষজ্ঞ' ||
                              categorySlug === 'সার্জারি' ||
                              categorySlug === '%E0%A6%B8%E0%A6%BE%E0%A6%B0%E0%A7%8D%E0%A6%9C%E0%A6%BE%E0%A6%B0%E0%A6%BF-%E0%A6%AC%E0%A6%BF%E0%A6%B7%E0%A6%AF%E0%A6%BC%E0%A6%95' ||
                              subcategoryParam === 'সার্জারি বিষয়ক' ||
                              subcategoryParam === 'surgery' ||
                              (categoryName && (categoryName.includes('সার্জারি') || categoryName.includes('সার্জন'))) ||
                              (subcategoryParam && (subcategoryParam.includes('সার্জারি') || subcategoryParam.includes('সার্জন')));

    if (isSurgeryCategory) {
        return <SurgeryPublicPage />;
    }

    const isDentistryCategory = categoryName === 'ডেন্টিস্ট্রি' ||
                                categoryName === 'দন্ত চিকিৎসা' ||
                                categoryName === 'দন্ত রোগ' ||
                                categoryName === 'দাঁতের ডাক্তার' ||
                                categoryName === 'ডেন্টাল সার্জন' ||
                                categoryName === 'ডেন্টাল ক্লিনিক' ||
                                categorySlug === 'dentistry' ||
                                categorySlug === 'dental-care' ||
                                categorySlug === 'ডেন্টিস্ট্রি' ||
                                categorySlug === 'দন্ত-চিকিৎসা' ||
                                categorySlug === 'দাঁতের-ডাক্তার' ||
                                categorySlug === 'ডেন্টাল-সার্জন' ||
                                categorySlug === '%E0%A6%A1%E0%A7%87%E0%A6%A8%E0%A7%8D%E0%A6%9F%E0%A6%BF%E0%A6%BB%E0%A7%8D%E0%A6%9F%E0%A6%B0%E0%A6%BF' ||
                                subcategoryParam === 'ডেন্টিস্ট্রি' ||
                                subcategoryParam === 'dentistry' ||
                                (categoryName && (categoryName.includes('ডেন্টিস্ট্রি') || categoryName.includes('দন্ত') || categoryName.includes('দাঁত') || categoryName.includes('ডেন্টাল'))) ||
                                (subcategoryParam && (subcategoryParam.includes('ডেন্টিস্ট্রি') || subcategoryParam.includes('দন্ত') || subcategoryParam.includes('দাঁত') || subcategoryParam.includes('ডেন্টাল')));

    if (isDentistryCategory) {
        return <DentistryPublicPage />;
    }

    const isDermatologyCategory = categoryName === 'চর্ম ও যৌন রোগ বিষয়ক' ||
                                 categoryName === 'চর্ম ও যৌন রোগ' ||
                                 categoryName === 'চর্ম রোগ' ||
                                 categoryName === 'চর্মরোগ' ||
                                 categoryName === 'চর্ম ও যৌন' ||
                                 categoryName === 'চর্ম রোগ বিশেষজ্ঞ' ||
                                 categorySlug === 'dermatology' ||
                                 categorySlug === 'skin-care' ||
                                 categorySlug === 'চর্ম-ও-যৌন-রোগ-বিষয়ক' ||
                                 categorySlug === 'চর্ম-ও-যৌন-রোগ' ||
                                 categorySlug === 'চর্ম-রোগ-বিশেষজ্ঞ' ||
                                 categorySlug === '%E0%A6%9A%E0%A6%B0%E0%A7%8D%E0%A6%AE-%E0%A6%93-%E0%A6%AF%E0%A7%8C%E0%A6%A8-%E0%A6%B0%E0%A7%8B%E0%A6%97-%E0%A6%AC%E0%A6%BF%E0%A6%B7%E0%A6%AF%E0%A6%BC%E0%A6%95' ||
                                 subcategoryParam === 'চর্ম ও যৌন রোগ বিষয়ক' ||
                                 subcategoryParam === 'dermatology' ||
                                 (categoryName && (categoryName.includes('চর্ম') || categoryName.includes('যৌন') || categoryName.includes('স্কিন'))) ||
                                 (subcategoryParam && (subcategoryParam.includes('চর্ম') || subcategoryParam.includes('যৌন') || subcategoryParam.includes('স্কিন')));

    if (isDermatologyCategory) {
        return <DermatologyPublicPage />;
    }

    const isEndocrinologyCategory = categoryName === 'ডায়াবেটিস ও হরমোন' ||
                                   categoryName === 'ডায়াবেটিস' ||
                                   categoryName === 'ডায়াবেটিস ও হরমোন রোগ' ||
                                   categoryName === 'ডায়াবেটিস রোগ' ||
                                   categoryName === 'ডায়াবেটিস বিশেষজ্ঞ' ||
                                   categoryName === 'হরমোন বিশেষজ্ঞ' ||
                                   categoryName === 'থাইরয়েড ও হরমোন' ||
                                   categorySlug === 'endocrinology' ||
                                   categorySlug === 'diabetes' ||
                                   categorySlug === 'diabetes-and-hormone' ||
                                   categorySlug === 'ডায়াবেটিস-ও-হরমোন' ||
                                   categorySlug === 'ডায়াবেটিস-বিশেষজ্ঞ' ||
                                   categorySlug === '%E0%A6%A1%E0%A6%BE%E0%A6%AF%E0%A6%BC%E0%A6%BE%E0%A6%AC%E0%A7%87%E0%A6%9F%E0%A6%BF%E0%A6%B8-%E0%A6%93-%E0%A6%B9%E0%A6%B0%E0%A6%AE%E0%A7%8B%E0%A6%A8' ||
                                   subcategoryParam === 'ডায়াবেটিস ও হরমোন' ||
                                   subcategoryParam === 'endocrinology' ||
                                   (categoryName && (categoryName.includes('ডায়াবেটিস') || categoryName.includes('ডায়াবেটিস') || categoryName.includes('হরমোন') || categoryName.includes('থাইরয়েড') || categoryName.includes('থাইরয়েড'))) ||
                                   (subcategoryParam && (subcategoryParam.includes('ডায়াবেটিস') || subcategoryParam.includes('ডায়াবেটিস') || subcategoryParam.includes('হরমোন') || subcategoryParam.includes('থাইরয়েড') || subcategoryParam.includes('থাইরয়েড')));

    if (isEndocrinologyCategory) {
        return <EndocrinologyPublicPage />;
    }

    const isEntCategory = categoryName === 'নাক কান ও গলা বিষয়ক' ||
                         categoryName === 'নাক কান ও গলা' ||
                         categoryName === 'নাক কান গলা' ||
                         categoryName === 'নাক কান ও গলা রোগ' ||
                         categoryName === 'নাক কান গলা বিশেষজ্ঞ' ||
                         categoryName === 'ইএনটি' ||
                         categoryName === 'ইএনটি সার্জন' ||
                         categorySlug === 'ent' ||
                         categorySlug === 'ear-nose-throat' ||
                         categorySlug === 'otolaryngology' ||
                         categorySlug === 'নাক-কান-ও-গলা-বিষয়ক' ||
                         categorySlug === 'নাক-কান-গলা-বিশেষজ্ঞ' ||
                         categorySlug === '%E0%A6%A8%E0%A6%BE%E0%A6%95-%E0%A6%95%E0%A6%BE%E0%A6%A8-%E0%A6%93-%E0%A6%97%E0%A6%B2%E0%A6%BE-%E0%A6%AC%E0%A6%BF%E0%A6%B7%E0%A6%AF%E0%A6%BC%E0%A6%95' ||
                         subcategoryParam === 'নাক কান ও গলা বিষয়ক' ||
                         subcategoryParam === 'ent' ||
                         (categoryName && (categoryName.includes('নাক') && categoryName.includes('কান') && categoryName.includes('গলা'))) ||
                         (categoryName && (categoryName.includes('ইএনটি') || categoryName.includes('অডিওলজি'))) ||
                         (subcategoryParam && (subcategoryParam.includes('নাক') && subcategoryParam.includes('কান') && subcategoryParam.includes('গলা'))) ||
                         (subcategoryParam && (subcategoryParam.includes('ইএনটি') || subcategoryParam.includes('অডিওলজি')));

    if (isEntCategory) {
        return <EntPublicPage />;
    }

    const isOphthalmologyCategory = categoryName === 'চক্ষু বিষয়ক' ||
                                   categoryName === 'চক্ষু' ||
                                   categoryName === 'চক্ষু রোগ' ||
                                   categoryName === 'চক্ষু রোগ বিশেষজ্ঞ' ||
                                   categoryName === 'চোখ' ||
                                   categoryName === 'অফথালমোলজি' ||
                                   categoryName === 'ফেকো সার্জন' ||
                                   categorySlug === 'ophthalmology' ||
                                   categorySlug === 'eye-care' ||
                                   categorySlug === 'eye' ||
                                   categorySlug === 'চক্ষু-বিষয়ক' ||
                                   categorySlug === 'চক্ষু-রোগ' ||
                                   categorySlug === '%E0%A6%9A%E0%A6%95%E0%A7%8D%E0%A6%B7%E0%A7%81-%E0%A6%AC%E0%A6%BF%E0%A6%B7%E0%A6%AF%E0%A6%BC%E0%A6%95' ||
                                   subcategoryParam === 'চক্ষু বিষয়ক' ||
                                   subcategoryParam === 'ophthalmology' ||
                                   (categoryName && (categoryName.includes('চক্ষু') || categoryName.includes('চোখ') || categoryName.includes('ফেকো') || categoryName.includes('অফথালমোলজি'))) ||
                                   (subcategoryParam && (subcategoryParam.includes('চক্ষু') || subcategoryParam.includes('চোখ') || subcategoryParam.includes('ফেকো') || subcategoryParam.includes('অফথালমোলজি')));

    if (isOphthalmologyCategory) {
        return <OphthalmologyPublicPage />;
    }

    const isHepatologyCategory = categoryName === 'লিভার বিষয়ক' ||
                                categoryName === 'লিভার' ||
                                categoryName === 'লিভার রোগ' ||
                                categoryName === 'লিভার রোগ বিশেষজ্ঞ' ||
                                categoryName === 'হেপাটোলজি' ||
                                categoryName === 'জন্ডিস' ||
                                categoryName === 'গ্যাস্ট্রো-লিভার' ||
                                categorySlug === 'hepatology' ||
                                categorySlug === 'liver-care' ||
                                categorySlug === 'liver' ||
                                categorySlug === 'লিভার-বিষয়ক' ||
                                categorySlug === 'লিভার-রোগ' ||
                                categorySlug === '%E0%A6%B2%E0%A6%BF%E0%A6%AD%E0%A6%BE%E0%A6%BB-%E0%A6%AC%E0%A6%BF%E0%A6%B7%E0%A6%AF%E0%A6%BC%E0%A6%95' ||
                                subcategoryParam === 'লিভার বিষয়ক' ||
                                subcategoryParam === 'hepatology' ||
                                (categoryName && (categoryName.includes('লিভার') || categoryName.includes('হেপাটোলজি') || categoryName.includes('জন্ডিস') || categoryName.includes('গ্যাস্ট্রো-লিভার'))) ||
                                (subcategoryParam && (subcategoryParam.includes('লিভার') || subcategoryParam.includes('হেপাটোলজি') || subcategoryParam.includes('জন্ডিস') || subcategoryParam.includes('গ্যাস্ট্রো-লিভার')));

    if (isHepatologyCategory) {
        return <HepatologyPublicPage />;
    }

    const isUrologyCategory = categoryName === 'ইউরোলজি' ||
                              categoryName === 'ইউরোলজি বিষয়ক' ||
                              categoryName === 'ইউরোলজি সার্জন' ||
                              categoryName === 'কিডনি ও মূত্ররোগ' ||
                              categoryName === 'মূত্ররোগ' ||
                              categoryName === 'প্রোস্টেট' ||
                              categorySlug === 'urology' ||
                              categorySlug === 'urologist' ||
                              categorySlug === 'uro-care' ||
                              categorySlug === 'ইউরোলজি' ||
                              categorySlug === 'ইউরোলজি-বিষয়ক' ||
                              categorySlug === '%E0%A6%87%E0%A6%89%E0%A6%B0%E0%A7%8B%E0%A6%B2%E0%A6%9C%E0%A6%BF' ||
                              subcategoryParam === 'ইউরোলজি' ||
                              subcategoryParam === 'urology' ||
                              (categoryName && (categoryName.includes('ইউরোলজি') || categoryName.includes('ইউরো') || categoryName.includes('মূত্ররোগ') || categoryName.includes('প্রোস্টেট'))) ||
                              (subcategoryParam && (subcategoryParam.includes('ইউরোলজি') || subcategoryParam.includes('ইউরো') || subcategoryParam.includes('মূত্ররোগ') || subcategoryParam.includes('প্রোস্টেট')));

    if (isUrologyCategory) {
        return <UrologyPublicPage />;
    }

    const isObstetricsCategory = categoryName === 'গর্ভধারণ বিষয়ক' ||
                                categoryName === 'গর্ভধারণ' ||
                                categoryName === 'গর্ভধারণ ও প্রসূতি' ||
                                categoryName === 'গাইনি ও প্রসূতি' ||
                                categoryName === 'প্রসূতি বিদ্যা' ||
                                categoryName === 'গর্ভাবস্থা' ||
                                categoryName === 'ম্যাটারনিটি' ||
                                categoryName === 'হাই-রিস্ক প্রেগন্যান্সি' ||
                                categorySlug === 'obstetrics' ||
                                categorySlug === 'pregnancy' ||
                                categorySlug === 'maternity' ||
                                categorySlug === 'গর্ভধারণ-বিষয়ক' ||
                                categorySlug === 'গর্ভাবস্থা' ||
                                categorySlug === '%E0%A6%97%E0%A6%B0%E0%A7%8D%E0%A6%AD%E0%A6%A0%E0%A6%BE%E0%A6%B0%E0%A6%A3-%E0%A6%AC%E0%A6%BF%E0%A6%B7%E0%A6%AF%E0%A6%BC%E0%A6%95' ||
                                subcategoryParam === 'গর্ভধারণ বিষয়ক' ||
                                subcategoryParam === 'obstetrics' ||
                                (categoryName && (categoryName.includes('গর্ভধারণ') || categoryName.includes('গর্ভ') || categoryName.includes('প্রসূতি') || categoryName.includes('ম্যাটারনিটি') || categoryName.includes('প্রেগন্যান্সি'))) ||
                                (subcategoryParam && (subcategoryParam.includes('গর্ভধারণ') || subcategoryParam.includes('গর্ভ') || subcategoryParam.includes('প্রসূতি') || subcategoryParam.includes('ম্যাটারনিটি') || subcategoryParam.includes('প্রেগন্যান্সি')));

    if (isObstetricsCategory) {
        return <ObstetricsPublicPage />;
    }

    const isPharmacyCategory = categoryName === 'ঔষধ খাবার' ||
                               categoryName === 'ফার্মেসী' ||
                               categoryName === 'ফার্মেসী ও ঔষধ' ||
                               categoryName === 'ফার্মেসী সেবা' ||
                               categoryName === 'ঔষধ শপ' ||
                               categoryName === 'মডেল ফার্মেসী' ||
                               categorySlug === 'pharmacy' ||
                               categorySlug === 'medicine' ||
                               categorySlug === 'drug-store' ||
                               categorySlug === 'ঔষধ-খাবার' ||
                               categorySlug === 'ফার্মেসী' ||
                               categorySlug === '%E0%A6%93%E0%A6%B7%E0%A6%A4-%E0%A6%96%E0%A6%BE%E0%A6%AC%E0%A6%BE%E0%A6%B0' ||
                               subcategoryParam === 'ঔষধ খাবার' ||
                               subcategoryParam === 'pharmacy' ||
                               (categoryName && (categoryName.includes('ঔষধ') || categoryName.includes('ফার্মেসী') || categoryName.includes('ড্রাগ') || categoryName.includes('মেডিসিন'))) ||
                               (subcategoryParam && (subcategoryParam.includes('ঔষধ') || subcategoryParam.includes('ফার্মেসী') || subcategoryParam.includes('ড্রাগ') || subcategoryParam.includes('মেডিসিন')));

    if (isPharmacyCategory) {
        return <PharmacyPublicPage />;
    }

    const isNephrologyCategory = categoryName === 'কিডনি রোগ বিষয়ক' ||
                                 categoryName === 'কিডনি রোগ' ||
                                 categoryName === 'কিডনি' ||
                                 categoryName === 'নেফ্রোলজি' ||
                                 categoryName === 'কিডনি ডায়ালাইসিস' ||
                                 categoryName === 'ক্রিয়েটিনিন' ||
                                 categorySlug === 'nephrology' ||
                                 categorySlug === 'kidney' ||
                                 categorySlug === 'dialysis' ||
                                 categorySlug === 'কিডনি-রোগ-বিষয়ক' ||
                                 categorySlug === 'কিডনি-রোগ' ||
                                 categorySlug === '%E0%A6%95%E0%A6%BF%E0%A6%A1%E0%A6%A8%E0%A6%BF-%E0%A6%B0%E0%A7%8B%E0%A6%97-%E0%A6%AC%E0%A6%BF%E0%A6%B7%E0%A6%AF%E0%A6%BC%E0%A6%95' ||
                                 subcategoryParam === 'কিডনি রোগ বিষয়ক' ||
                                 subcategoryParam === 'nephrology' ||
                                 (categoryName && (categoryName.includes('কিডনি') || categoryName.includes('নেফ্রোলজি') || categoryName.includes('ডায়ালাইসিস') || categoryName.includes('ক্রিয়েটিনিন'))) ||
                                 (subcategoryParam && (subcategoryParam.includes('কিডনি') || subcategoryParam.includes('নেফ্রোলজি') || subcategoryParam.includes('ডায়ালাইসিস') || subcategoryParam.includes('ক্রিয়েটিনিন')));

    if (isNephrologyCategory) {
        return <NephrologyPublicPage />;
    }

    const isNeurologyCategory = categoryName === 'নিউরোলজি বিষয়ক' ||
                                categoryName === 'নিউরোলজি' ||
                                categoryName === 'ব্রেইন ও স্নায়ুরোগ' ||
                                categoryName === 'স্নায়ুরোগ' ||
                                categoryName === 'ব্রেইন, স্পাইন ও স্নায়ুরোগ' ||
                                categoryName === 'নিউরোলজিস্ট' ||
                                categoryName === 'নিউরোসার্জন' ||
                                categoryName === 'স্ট্রোক কেয়ার' ||
                                categorySlug === 'neurology' ||
                                categorySlug === 'brain-spine' ||
                                categorySlug === 'neuro' ||
                                categorySlug === 'নিউরোলজি-বিষয়ক' ||
                                categorySlug === 'নিউরোলজি' ||
                                categorySlug === '%E0%A6%A8%E0%A6%BF%E0%A6%89%E0%A6%B0%E0%A7%8B%E0%A6%B2%E0%A6%9C%E0%A6%BF-%E0%A6%AC%E0%A6%BF%E0%A6%B7%E0%A6%AF%E0%A6%BC%E0%A6%95' ||
                                subcategoryParam === 'নিউরোলজি বিষয়ক' ||
                                subcategoryParam === 'neurology' ||
                                (categoryName && (categoryName.includes('নিউরোলজি') || categoryName.includes('নিউরো') || categoryName.includes('স্নায়ু') || categoryName.includes('স্নায়ু') || categoryName.includes('ব্রেইন') || categoryName.includes('স্পাইন'))) ||
                                (subcategoryParam && (subcategoryParam.includes('নিউরোলজি') || subcategoryParam.includes('নিউরো') || subcategoryParam.includes('স্নায়ু') || subcategoryParam.includes('স্নায়ু') || subcategoryParam.includes('ব্রেইন') || subcategoryParam.includes('স্পাইন')));

    if (isNeurologyCategory) {
        return <NeurologyPublicPage />;
    }

    const isNutritionCategory = categoryName === 'পুষ্টি বিষয়ক' ||
                                categoryName === 'পুষ্টি' ||
                                categoryName === 'পুষ্টি ও ডায়েট' ||
                                categoryName === 'ডায়েট' ||
                                categoryName === 'ডায়েটিশিয়ান' ||
                                categoryName === 'নিউট্রিশন' ||
                                categoryName === 'নিউট্রিশনিস্ট' ||
                                categoryName === 'ওজন নিয়ন্ত্রণ' ||
                                categorySlug === 'nutrition' ||
                                categorySlug === 'dietitian' ||
                                categorySlug === 'diet' ||
                                categorySlug === 'পুষ্টি-বিষয়ক' ||
                                categorySlug === 'পুষ্টি' ||
                                categorySlug === '%E0%A6%AA%E0%A7%81%E0%A6%B7%E0%A7%8D%E0%A6%9F%E0%A6%BF-%E0%A6%AC%E0%A6%BF%E0%A6%B7%E0%A6%AF%E0%A6%BC%E0%A6%95' ||
                                subcategoryParam === 'পুষ্টি বিষয়ক' ||
                                subcategoryParam === 'nutrition' ||
                                (categoryName && (categoryName.includes('পুষ্টি') || categoryName.includes('ডায়েট') || categoryName.includes('ডায়েট') || categoryName.includes('নিউট্রিশন') || categoryName.includes('নিউট্রিশনিস্ট') || categoryName.includes('ওজন'))) ||
                                (subcategoryParam && (subcategoryParam.includes('পুষ্টি') || subcategoryParam.includes('ডায়েট') || subcategoryParam.includes('ডায়েট') || subcategoryParam.includes('নিউট্রিশন') || subcategoryParam.includes('নিউট্রিশনিস্ট') || subcategoryParam.includes('ওজন')));

    if (isNutritionCategory) {
        return <NutritionPublicPage />;
    }

    const isOncologyCategory = categoryName === 'ক্যান্সার বিষয়ক' ||
                               categoryName === 'ক্যান্সার' ||
                               categoryName === 'ক্যানসার' ||
                               categoryName === 'অনকোলজি' ||
                               categoryName === 'কিমোথেরাপি' ||
                               categoryName === 'রেডিওথেরাপি' ||
                               categoryName === 'ক্যান্সার রোগ' ||
                               categoryName === 'ক্যান্সার বিশেষজ্ঞ' ||
                               categorySlug === 'oncology' ||
                               categorySlug === 'cancer' ||
                               categorySlug === 'chemotherapy' ||
                               categorySlug === 'ক্যান্সার-বিষয়ক' ||
                               categorySlug === 'ক্যান্সার' ||
                               categorySlug === '%E0%A6%95%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%A8%E0%A7%8D%E0%A6%B8%E0%A6%BE%E0%A6%B0-%E0%A6%AC%E0%A6%BF%E0%A6%B7%E0%A6%AF%E0%A6%BC%E0%A6%95' ||
                               subcategoryParam === 'ক্যান্সার বিষয়ক' ||
                               subcategoryParam === 'oncology' ||
                               (categoryName && (categoryName.includes('ক্যান্সার') || categoryName.includes('ক্যানসার') || categoryName.includes('অনকোলজি') || categoryName.includes('কিমোথেরাপি') || categoryName.includes('রেডিওথেরাপি') || categoryName.includes('অনকোলজিস্ট'))) ||
                               (subcategoryParam && (subcategoryParam.includes('ক্যান্সার') || subcategoryParam.includes('ক্যানসার') || subcategoryParam.includes('অনকোলজি') || subcategoryParam.includes('কিমোথেরাপি') || subcategoryParam.includes('রেডিওথেরাপি') || subcategoryParam.includes('অনকোলজিস্ট')));

    if (isOncologyCategory) {
        return <OncologyPublicPage />;
    }

    const isOrthopedicsCategory = categoryName === 'অর্থোপেডিক' ||
                                 categoryName === 'অর্থোপেডিকস' ||
                                 categoryName === 'অর্থোপেডিক রোগ' ||
                                 categoryName === 'অর্থোপেডিক বিশেষজ্ঞ' ||
                                 categoryName === 'হাড়-জোড়' ||
                                 categoryName === 'হাড় জোড়' ||
                                 categoryName === 'হাড় জোড়া' ||
                                 categoryName === 'হাড় ভাঙা' ||
                                 categoryName === 'ট্রমা সার্জন' ||
                                 categoryName === 'স্পাইন সার্জন' ||
                                 categorySlug === 'orthopedics' ||
                                 categorySlug === 'orthopedic' ||
                                 categorySlug === 'bone-joint' ||
                                 categorySlug === 'trauma' ||
                                 categorySlug === 'অর্থোপেডিক' ||
                                 categorySlug === '%E0%A6%85%E0%A6%B0%E0%A7%8D%E0%A6%A5%E0%A7%8B%E0%A6%AA%E0%A7%87%E0%A6%A1%E0%A6%BF%E0%A6%95' ||
                                 subcategoryParam === 'অর্থোপেডিক' ||
                                 subcategoryParam === 'orthopedics' ||
                                 (categoryName && (categoryName.includes('অর্থোপেডিক') || categoryName.includes('অর্থোপেডিক্স') || categoryName.includes('হাড়') || categoryName.includes('হাড়') || categoryName.includes('ট্রমা') || categoryName.includes('ফ্র্যাকচার') || categoryName.includes('রিপ্লেসমেন্ট'))) ||
                                 (subcategoryParam && (subcategoryParam.includes('অর্থোপেডিক') || subcategoryParam.includes('অর্থোপেডিক্স') || subcategoryParam.includes('হাড়') || subcategoryParam.includes('হাড়') || subcategoryParam.includes('ট্রমা') || subcategoryParam.includes('ফ্র্যাকচার') || subcategoryParam.includes('রিপ্লেসমেন্ট')));

    if (isOrthopedicsCategory) {
        return <OrthopedicsPublicPage />;
    }

    // Check if this is pain medicine category
    const isPainMedicineCategory = categoryName === 'ব্যথা' ||
                                  categoryName === 'ব্যথা বিষয়ক' ||
                                  categoryName === 'পেইন মেডিসিন' ||
                                  categoryName === 'পেইন বিশেষজ্ঞ' ||
                                  categoryName === 'পেইন ম্যানেজমেন্ট' ||
                                  categoryName === 'পেইন ক্লিনিক' ||
                                  categoryName === 'ইন্টারভেনশনাল পেইন' ||
                                  categorySlug === 'pain-medicine' ||
                                  categorySlug === 'pain' ||
                                  categorySlug === 'pain-management' ||
                                  categorySlug === 'pain-clinic' ||
                                  categorySlug === 'ব্যথা' ||
                                  categorySlug === 'ব্যথা-বিষয়ক' ||
                                  categorySlug === '%E0%A6%AC%E0%A7%8D%E0%A6%AF%E0%A6%A5%E0%A6%BE' ||
                                  categorySlug === '%E0%A6%AC%E0%A7%8D%E0%A6%AF%E0%A6%A5%E0%A6%BE-%E0%A6%AC%E0%A6%BF%E0%A6%B7%E0%A6%AF%E0%A6%BF%E0%A6%95' ||
                                  subcategoryParam === 'ব্যথা' ||
                                  subcategoryParam === 'ব্যথা বিষয়ক' ||
                                  subcategoryParam === 'pain-medicine' ||
                                  (categoryName && (categoryName.includes('ব্যথা') || categoryName.includes('পেইন') || categoryName.includes('পেন') || categoryName.includes('আঘাত') || categoryName.includes('বাত'))) ||
                                  (subcategoryParam && (subcategoryParam.includes('ব্যথা') || subcategoryParam.includes('পেইন') || subcategoryParam.includes('পেন') || subcategoryParam.includes('আঘাত') || subcategoryParam.includes('বাত')));

    if (isPainMedicineCategory) {
        return <PainMedicinePublicPage />;
    }

    // Check if this is pediatrics category
    const isPediatricsCategory = categoryName === 'শিশু' ||
                                categoryName === 'শিশু রোগ' ||
                                categoryName === 'শিশু রোগ বিষয়ক' ||
                                categoryName === 'শিশু বিশেষজ্ঞ' ||
                                categoryName === 'নবজাতক ও শিশু' ||
                                categoryName === 'নবজাতক বিশেষজ্ঞ' ||
                                categorySlug === 'pediatrics' ||
                                categorySlug === 'pediatrician' ||
                                categorySlug === 'child-health' ||
                                categorySlug === 'pediatric' ||
                                categorySlug === 'শিশু' ||
                                categorySlug === 'শিশু-রোগ-বিষয়ক' ||
                                categorySlug === '%E0%A6%B6%E0%A6%BF%E0%A6%B6%E0%A7%81' ||
                                categorySlug === '%E0%A6%B6%E0%A6%BF%E0%A6%B6%E0%A7%81-%E0%A6%B0%E0%A7%8B%E0%A6%97-%E0%A6%AC%E0%A6%BF%E0%A6%B7%E0%A6%AF%E0%A6%BF%E0%A6%95' ||
                                subcategoryParam === 'শিশু' ||
                                subcategoryParam === 'শিশু রোগ বিষয়ক' ||
                                subcategoryParam === 'pediatrics' ||
                                (categoryName && (categoryName.includes('শিশু') || categoryName.includes('নবজাতক') || categoryName.includes('পেডিয়াট্রিক') || categoryName.includes('অটিজম'))) ||
                                (subcategoryParam && (subcategoryParam.includes('শিশু') || subcategoryParam.includes('নবজাতক') || subcategoryParam.includes('পেডিয়াট্রিক') || subcategoryParam.includes('অটিজম')));

    if (isPediatricsCategory) {
        return <PediatricsPublicPage />;
    }

    // Check if this is veterinary category
    const isVeterinaryCategory = categoryName === 'পশু চিকিৎসক' ||
                                 categoryName === 'পশু-চিকিৎসক' ||
                                 categoryName === 'পশু ডাক্তার' ||
                                 categoryName === 'ভেটেরিনারি' ||
                                 categoryName === 'ভেটেরিনারি সার্জন' ||
                                 categoryName === 'পোষা প্রাণী চিকিৎসা' ||
                                 categoryName === 'গবাদিপশু চিকিৎসা' ||
                                 categorySlug === 'veterinary' ||
                                 categorySlug === 'vet' ||
                                 categorySlug === 'pet-doctor' ||
                                 categorySlug === 'পশু-চিকিৎসক' ||
                                 categorySlug === '%E0%A6%AA%E0%A6%B6%E0%A7%81-%E0%A6%9A%E0%A6%BF%E0%A6%95%E0%A6%BF%E0%A7%8C%E0%A6%B8%E0%A6%95' ||
                                 subcategoryParam === 'পশু চিকিৎসক' ||
                                 subcategoryParam === 'veterinary' ||
                                 (categoryName && (categoryName.includes('পশু') || categoryName.includes('ভেটেরিনারি') || categoryName.includes('vet') || categoryName.includes('পোষা'))) ||
                                 (subcategoryParam && (subcategoryParam.includes('পশু') || subcategoryParam.includes('ভেটেরিনারি') || subcategoryParam.includes('vet') || subcategoryParam.includes('পোষা')));

    if (isVeterinaryCategory) {
        return <VeterinaryPublicPage />;
    }

    // Check if this is anesthesiology category
    const isAnesthesiologyCategory = categoryName === 'অ্যানেস্থেসিওলজি' ||
                                     categoryName === 'অ্যানেস্থেসিয়া' ||
                                     categoryName === 'অ্যানেস্থেসিওলজিস্ট' ||
                                     categoryName === 'অ্যানেস্থেটিস্ট' ||
                                     categoryName === 'ক্রিটিক্যাল কেয়ার' ||
                                     categoryName === 'ব্যথাহীন প্রসূতি' ||
                                     categorySlug === 'anesthesiology' ||
                                     categorySlug === 'anesthesia' ||
                                     categorySlug === 'anesthetist' ||
                                     categorySlug === 'critical-care' ||
                                     categorySlug === 'অ্যানেস্থেসিওলজি' ||
                                     categorySlug === '%E0%A6%85%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%A8%E0%A7%87%E0%A6%B8%E0%A7%8D%E0%A6%A5%E0%A7%87%E0%A6%B8%E0%A6%BF%E0%A6%93%E0%A6%B2%E0%A6%9C%E0%A6%BF' ||
                                     subcategoryParam === 'অ্যানেস্থেসিওলজি' ||
                                     subcategoryParam === 'anesthesiology' ||
                                     (categoryName && (categoryName.includes('অ্যানেস্থেসিয়া') || categoryName.includes('অ্যানেস্থেসিওলজি') || categoryName.includes('anesthesia') || categoryName.includes('অ্যানেস্থেটিস্ট'))) ||
                                     (subcategoryParam && (subcategoryParam.includes('অ্যানেস্থেসিয়া') || subcategoryParam.includes('অ্যানেস্থেসিওলজি') || subcategoryParam.includes('anesthesia') || subcategoryParam.includes('অ্যানেস্থেটিস্ট')));

    if (isAnesthesiologyCategory) {
        return <AnesthesiologyPublicPage />;
    }

    // Check if this is behavior and hypertension category
    const isBehaviorHypertensionCategory = categoryName === 'আচরণ, রক্তচাপ ইত্যাদি বিষয়ক' ||
                                           categoryName === 'আচরণ রক্তচাপ ইত্যাদি বিষয়ক' ||
                                           categoryName === 'আচরণ ও রক্তচাপ' ||
                                           categoryName === 'আচরণ' ||
                                           categoryName === 'উচ্চ রক্তচাপ' ||
                                           categoryName === 'মনোরোগ' ||
                                           categoryName === 'মানসিক রোগ' ||
                                           categorySlug === 'behavior-hypertension' ||
                                           categorySlug === 'behavior-bp' ||
                                           categorySlug === 'hypertension-behavior' ||
                                           categorySlug === 'psychiatry' ||
                                           categorySlug === 'আচরণ-রক্তচাপ-ইত্যাদি-বিষয়ক' ||
                                           categorySlug === '%E0%A6%86%E0%A6%9A%E0%A6%B0%E0%A6%A3%2C%20%E0%A6%B0%E0%A6%95%E0%A7%8D%E0%A6%A4%E0%A6%9A%E0%A6%BE%E0%A6%AA%20%E0%A6%87%E0%A6%A4%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%A6%E0%A6%BF%20%E0%A6%AC%E0%A6%BF%E0%A6%B7%E0%A6%AF%E0%A6%BC%E0%A6%95' ||
                                           subcategoryParam === 'আচরণ, রক্তচাপ ইত্যাদি বিষয়ক' ||
                                           subcategoryParam === 'আচরণ রক্তচাপ ইত্যাদি বিষয়ক' ||
                                           subcategoryParam === 'behavior-hypertension' ||
                                           (categoryName && (categoryName.includes('আচরণ') || categoryName.includes('রক্তচাপ') || categoryName.includes('মানসিক') || categoryName.includes('সাইকিয়াট্রি') || categoryName.toLowerCase().includes('hypertension'))) ||
                                           (subcategoryParam && (subcategoryParam.includes('আচরণ') || subcategoryParam.includes('রক্তচাপ') || subcategoryParam.includes('মানসিক') || subcategoryParam.includes('সাইকিয়াট্রি') || subcategoryParam.toLowerCase().includes('hypertension')));

    if (isBehaviorHypertensionCategory) {
        return <BehaviorHypertensionPublicPage />;
    }

    // Check if this is physiotherapy category
    const isPhysiotherapyCategory = categoryName === 'ফিজিওথেরাপি' ||
                                    categoryName === 'ফিজিওথেরাপি সেবা' ||
                                    categoryName === 'ফিজিওথেরাপি সেন্টার' ||
                                    categoryName === 'ফিজিওথেরাপিস্ট' ||
                                    categorySlug === 'physiotherapy' ||
                                    categorySlug === 'physiotherapist' ||
                                    categorySlug === 'physical-therapy' ||
                                    categorySlug === 'rehab' ||
                                    categorySlug === 'ফিজিওথেরাপি' ||
                                    categorySlug === '%E0%A6%AB%E0%A6%BF%E0%A6%9C%E0%A6%BF%E0%A6%93%E0%A6%A5%E0%A7%87%E0%A6%B0%E0%A6%BE%E0%A6%AA%E0%A6%BF' ||
                                    subcategoryParam === 'ফিজিওথেরাপি' ||
                                    subcategoryParam === 'physiotherapy' ||
                                    (categoryName && (categoryName.includes('ফিজিওথেরাপি') || categoryName.includes('ফিজিওথেরাপিস্ট') || categoryName.toLowerCase().includes('physio'))) ||
                                    (subcategoryParam && (subcategoryParam.includes('ফিজিওথেরাপি') || subcategoryParam.includes('ফিজিওথেরাপিস্ট') || subcategoryParam.toLowerCase().includes('physio')));

    if (isPhysiotherapyCategory) {
        return <PhysiotherapyPublicPage />;
    }

    // Check if this is school / educational institution category
    const isSchoolCategory = categoryName === 'স্কুল' ||
                            categoryName === 'স্কুল ও শিক্ষা প্রতিষ্ঠান' ||
                            categoryName === 'শিক্ষা প্রতিষ্ঠান' ||
                            categoryName === 'বিদ্যালয়' ||
                            categoryName === 'বিদ্যালয়' ||
                            categoryName === 'কলেজ' ||
                            categoryName === 'মাদ্রাসা' ||
                            categorySlug === 'school' ||
                            categorySlug === 'schools' ||
                            categorySlug === 'education' ||
                            categorySlug === 'স্কুল' ||
                            categorySlug === 'শিক্ষা-প্রতিষ্ঠান' ||
                            categorySlug === '%E0%A6%B8%E0%A7%8D%E0%A6%95%E0%A7%81%E0%A6%B2' ||
                            subcategoryParam === 'স্কুল' ||
                            subcategoryParam === 'school' ||
                            (categoryName && (categoryName.includes('স্কুল') || categoryName.includes('শিক্ষা প্রতিষ্ঠান') || categoryName.includes('বিদ্যালয়') || categoryName.includes('বিদ্যালয়') || categoryName.toLowerCase().includes('school'))) ||
                            (subcategoryParam && (subcategoryParam.includes('স্কুল') || subcategoryParam.includes('শিক্ষা প্রতিষ্ঠান') || subcategoryParam.includes('বিদ্যালয়') || subcategoryParam.includes('বিদ্যালয়') || subcategoryParam.toLowerCase().includes('school')));

    if (isSchoolCategory) {
        return <SchoolPublicPage />;
    }

    // Check if this is ambulance / patient transport category
    const isAmbulanceCategory = categoryName === 'অ্যাম্বুলেন্স' ||
                                categoryName === 'অ্যাম্বুলেন্স সার্ভিস' ||
                                categoryName === 'জরুরি অ্যাম্বুলেন্স' ||
                                categorySlug === 'ambulance' ||
                                categorySlug === 'ambulances' ||
                                categorySlug === 'অ্যাম্বুলেন্স' ||
                                categorySlug === 'জরুরি-অ্যাম্বুলেন্স' ||
                                categorySlug === '%E0%A6%85%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%AE%E0%A7%8D%E0%A6%AC%E0%A7%81%E0%A6%B2%E0%A7%87%E0%A6%A8%E0%A7%8D%E0%A6%B8' ||
                                subcategoryParam === 'অ্যাম্বুলেন্স' ||
                                subcategoryParam === 'ambulance' ||
                                (categoryName && (categoryName.includes('অ্যাম্বুলেন্স') || categoryName.toLowerCase().includes('ambulance'))) ||
                                (subcategoryParam && (subcategoryParam.includes('অ্যাম্বুলেন্স') || subcategoryParam.toLowerCase().includes('ambulance')));

    if (isAmbulanceCategory) {
        return <AmbulancePublicPage />;
    }

    // Check if this is private car rental category
    const isPrivateCarCategory = categoryName === 'প্রাইভেট কার' ||
                                 categoryName === 'প্রাইভেট কার ভাড়া' ||
                                 categoryName === 'কার রেন্টাল' ||
                                 categoryName === 'গাড়ি ভাড়া' ||
                                 categorySlug === 'private-car' ||
                                 categorySlug === 'private-cars' ||
                                 categorySlug === 'car-rental' ||
                                 categorySlug === 'প্রাইভেট-কার' ||
                                 categorySlug === 'প্রাইভেট-কার-ভাড়া' ||
                                 categorySlug === 'কার-রেন্টাল' ||
                                 categorySlug === '%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A6%BE%E0%A6%87%E0%A6%AD%E0%A7%87%E0%A6%9F-%E0%A6%95%E0%A6%BE%E0%A6%B0' ||
                                 subcategoryParam === 'প্রাইভেট কার' ||
                                 subcategoryParam === 'private-car' ||
                                 (categoryName && (categoryName.includes('প্রাইভেট কার') || categoryName.includes('কার রেন্টাল') || categoryName.toLowerCase().includes('private car'))) ||
                                 (subcategoryParam && (subcategoryParam.includes('প্রাইভেট কার') || subcategoryParam.includes('কার রেন্টাল') || subcategoryParam.toLowerCase().includes('private car')));

    if (isPrivateCarCategory) {
        return <PrivateCarPublicPage />;
    }

    // Check if this is the tourist places category
    const isTouristPlacesCategory = categoryName === 'দর্শনীয় স্থান' || 
                                    categorySlug === 'দর্শনীয়-স্থান' ||
                                    categorySlug === '%E0%A6%A6%E0%A6%B0%E0%A7%8D%E0%A6%B6%E0%A6%A8%E0%A7%80%E0%A7%9F-%E0%A6%B8%E0%A7%8D%E0%A6%A5%E0%A6%BE%E0%A6%A8';

    // Check if this is the house rentals category
    const isHouseRentalsCategory = categoryName === 'বাসা ভাড়া' ||
                                   categorySlug === 'বাসা-ভাড়া' ||
                                   categorySlug === '%E0%A6%AC%E0%A6%BE%E0%A6%B8%E0%A6%BE-%E0%A6%AD%E0%A6%BE%E0%A7%9C%E0%A6%BE';

    // Check if this is the fire service category
    const isFireServiceCategory = categoryName === 'ফায়ার সার্ভিস' ||
                                  categorySlug === 'ফায়ার-সার্ভিস' ||
                                  categorySlug === '%E0%A6%AB%E0%A6%BE%E0%A7%9F%E0%A6%BE%E0%A6%B0-%E0%A6%B8%E0%A6%BE%E0%A6%B0%E0%A7%8D%E0%A6%AD%E0%A6%BF%E0%A6%B8';

    // Check if this is the hospital category
    const isHospitalCategory = categoryName === 'হাসপাতাল' ||
                              categorySlug === 'হাসপাতাল' ||
                              categorySlug === '%E0%A6%B9%E0%A6%BE%E0%A6%B8%E0%A6%AA%E0%A6%BE%E0%A6%A4%E0%A6%BE%E0%A6%B2';

    // Check if this is the bus service category
    const isBusServiceCategory = categoryName === 'বাস সেবা' ||
                                categorySlug === 'বাস-সেবা' ||
                                categorySlug === '%E0%A6%AC%E0%A6%BE%E0%A6%B8-%E0%A6%B8%E0%A7%87%E0%A6%AC%E0%A6%BE';

    // Check if this is the job category
    const isJobCategory = categoryName === 'চাকরি তথ্য' ||
                         categorySlug === 'চাকরি-তথ্য' ||
                         categorySlug === '%E0%A6%9A%E0%A6%BE%E0%A6%95%E0%A6%B0%E0%A6%BF-%E0%A6%A4%E0%A6%A5%E0%A7%8D%E0%A6%AF';

    // Check if this is the entrepreneur category
    const isEntrepreneurCategory = categoryName === 'উদ্যোক্তা কর্নার' ||
                                   categorySlug === 'উদ্যোক্তা-কর্নার' ||
                                   categorySlug === '%E0%A6%89%E0%A6%A6%E0%A7%8D%E0%A6%AF%E0%A7%8B%E0%A6%95%E0%A7%8D%E0%A6%A4%E0%A6%BE-%E0%A6%95%E0%A6%B0%E0%A7%8D%E0%A6%A8%E0%A6%BE%E0%A6%B0';

    // Check if this is the market rates category
    const isMarketRatesCategory = categoryName === 'আজকের বাজার দর' ||
                                  categorySlug === 'আজকের-বাজার-দর' ||
                                  categorySlug === '%E0%A6%86%E0%A6%9C%E0%A6%95%E0%A7%87%E0%A6%B0-%E0%A6%AC%E0%A6%BE%E0%A6%9C%E0%A6%BE%E0%A6%B0-%E0%A6%A6%E0%A6%B0';

    // Check if this is the properties category
    const isPropertiesCategory = categoryName === 'ফ্ল্যাট ও জমি' ||
                                 categorySlug === 'ফ্ল্যাট-ও-জমি' ||
                                 categorySlug === '%E0%A6%AB%E0%A7%8D%E0%A6%B2%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%9F-%E0%A6%93-%E0%A6%9C%E0%A6%AE%E0%A6%BF';

    // Check if this is the electricity office category
    const isElectricityOfficeCategory = categoryName === 'বিদ্যুৎ অফিস' ||
                                        categorySlug === 'বিদ্যুৎ-অফিস' ||
                                        categorySlug === '%E0%A6%AC%E0%A6%BF%E0%A6%A6%E0%A7%8D%E0%A6%AF%E0%A7%81%E0%A6%A4%E0%A7%8D-%E0%A6%85%E0%A6%AB%E0%A6%BF%E0%A6%B8';

    // Check if this is the train service category
    const isTrainServiceCategory = categoryName === 'ট্রেন সেবা' ||
                                   categorySlug === 'ট্রেন-সেবা' ||
                                   categorySlug === '%E0%A6%9F%E0%A7%8D%E0%A6%B0%E0%A7%87%E0%A6%A8-%E0%A6%B8%E0%A7%87%E0%A6%AC%E0%A6%BE';

    // Check if this is the courier service category
    const isCourierServiceCategory = categoryName === 'কুরিয়ার সেবা' ||
                                     categorySlug === 'কুরিয়ার-সেবা' ||
                                     categorySlug === '%E0%A6%95%E0%A7%81%E0%A6%B0%E0%A6%BF%E0%A7%9F%E0%A6%BE%E0%A6%B0-%E0%A6%B8%E0%A7%87%E0%A6%AC%E0%A6%BE';

    // Check if this is the diagnostic center category
    const isDiagnosticCenterCategory = categoryName === 'ডায়াগনস্টিক সেন্টার' ||
                                       categorySlug === 'ডায়াগনস্টিক-সেন্টার' ||
                                       categorySlug === '%E0%A6%A1%E0%A6%BE%E0%A7%9F%E0%A6%BE%E0%A6%97%E0%A6%A8%E0%A6%B8%E0%A7%8D%E0%A6%9F%E0%A6%BF%E0%A6%95-%E0%A6%B8%E0%A7%87%E0%A6%A8%E0%A7%8D%E0%A6%9F%E0%A6%BE%E0%A6%B0';

    // Check if this is the teacher category
    const isTeacherCategory = categoryName === 'শিক্ষক তালিকা' ||
                              categorySlug === 'শিক্ষক-তালিকা' ||
                              categorySlug === '%E0%A6%B6%E0%A6%BF%E0%A6%95%E0%A7%8D%E0%A6%B7%E0%A6%95-%E0%A6%A4%E0%A6%BE%E0%A6%B2%E0%A6%BF%E0%A6%95%E0%A6%BE';

    // Check if this is the municipal services category
    const isMunicipalServicesCategory = categoryName === 'পৌর সেবা' ||
                                        categorySlug === 'পৌর-সেবা' ||
                                        categorySlug === '%E0%A6%AA%E0%A7%8C%E0%A6%B0-%E0%A6%B8%E0%A7%87%E0%A6%AC%E0%A6%BE';

    // Check if this is the restaurant category
    const isRestaurantCategory = categoryName === 'রেস্টুরেন্ট' ||
                                 categorySlug === 'রেস্টুরেন্ট' ||
                                 categorySlug === '%E0%A6%B0%E0%A7%87%E0%A6%B8%E0%A7%8D%E0%A6%9F%E0%A7%81%E0%A6%B0%E0%A7%87%E0%A6%A8%E0%A7%8D%E0%A6%9F';

    // Check if this is the hotels category
    const isHotelsCategory = categoryName === 'হোটেল' ||
                             categorySlug === 'হোটেল' ||
                             categorySlug === '%E0%A6%B9%E0%A7%8B%E0%A6%9F%E0%A7%87%E0%A6%B2';

    // Check if this is the police stations category
    const isPoliceStationsCategory = categoryName === 'থানা পুলিশ' ||
                                     categorySlug === 'থানা-পুলিশ' ||
                                     categorySlug === '%E0%A6%A5%E0%A6%BE%E0%A6%A8%E0%A6%BE-%E0%A6%AA%E0%A7%81%E0%A6%B2%E0%A6%BF%E0%A6%B6';

    // Check if this is the blood services category
    const isBloodServicesCategory = categoryName === 'রক্ত সেবা' ||
                                    categorySlug === 'রক্ত-সেবা' ||
                                    categorySlug === '%E0%A6%B0%E0%A6%95%E0%A7%8D%E0%A6%A4-%E0%A6%B8%E0%A7%87%E0%A6%AC%E0%A6%BE';

    // Check if this is the products/shopping category
    const isProductsCategory = categoryName === 'কেনাকাটা' ||
                               categorySlug === 'কেনাকাটা' ||
                               categorySlug === '%E0%A6%95%E0%A7%87%E0%A6%A8%E0%A6%BE%E0%A6%95%E0%A6%BE%E0%A6%9F%E0%A6%BE';

    // Render specialized components
    if (isTouristPlacesCategory) {
        return <TouristPlacesDisplay />;
    }

    if (isHouseRentalsCategory) {
        return <HouseRentalsDisplay />;
    }

    if (isFireServiceCategory) {
        return <FireServicesDisplay />;
    }

    if (isHospitalCategory) {
        return <HospitalsDisplay />;
    }

    if (isBusServiceCategory) {
        return <BusServicesDisplay />;
    }

    if (isJobCategory) {
        return <JobsDisplay />;
    }

    if (isEntrepreneurCategory) {
        return <EntrepreneursDisplay />;
    }

    if (isMarketRatesCategory) {
        return <MarketRatesDisplay />;
    }

    if (isPropertiesCategory) {
        return <PropertiesDisplay />;
    }

    if (isElectricityOfficeCategory) {
        return <ElectricityOfficeDisplay />;
    }

    if (isTrainServiceCategory) {
        return <TrainServicesDisplay />;
    }

    if (isCourierServiceCategory) {
        return <CourierServicesDisplay />;
    }

    if (isDiagnosticCenterCategory) {
        return <DiagnosticCentersDisplay />;
    }

    if (isTeacherCategory) {
        return <TeachersDisplay />;
    }

    if (isMunicipalServicesCategory) {
        return <MunicipalServicesDisplay />;
    }

    if (isRestaurantCategory) {
        return <RestaurantsDisplay />;
    }

    if (isHotelsCategory) {
        return <HotelsDisplay />;
    }

    if (isPoliceStationsCategory) {
        return <PoliceStationsDisplay />;
    }

    if (isBloodServicesCategory) {
        return <BloodServicesDisplay />;
    }

    if (isProductsCategory) {
        return <ProductsDisplay />;
    }

    return <CategoryDetailPage />;
}
