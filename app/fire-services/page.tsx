import FireServicesDisplay from '@/Components/FireServices/FireServicesDisplay';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'জরুরি সেবা ও ফায়ার সার্ভিস | দিনাজপুর স্মার্ট সিটি',
    description: 'দিনাজপুর জেলা ফায়ার সার্ভিস, এ্যাম্বুলেন্স হটলাইন, জাতীয় জরুরি সেবা ৯৯৯, বিদ্যুৎ ও গ্যাসে জরুরি সহায়তার নম্বর নির্দেশিকা।',
};

export default function FireServicesPage() {
    return <FireServicesDisplay />;
}
