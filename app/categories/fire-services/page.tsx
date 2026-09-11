import FireServicesDisplay from '@/Components/FireServices/FireServicesDisplay';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'জরুরি সেবা ক্যাটাগরি | দিনাজপুর স্মার্ট সিটি',
    description: 'দিনাজপুর জেলা ও পার্শ্ববর্তী অঞ্চলের সকল জরুরি সাহায্য ও হটলাইন সেবার ক্যাটাগরি ডিরেক্টরি।',
};

export default function CategoriesFireServicesPage() {
    return <FireServicesDisplay />;
}
