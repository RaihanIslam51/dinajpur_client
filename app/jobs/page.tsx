import JobsDisplay from '@/Components/Jobs/JobsDisplay';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'চাকরি তথ্য | দিনাজপুর স্মার্ট সিটি পোর্টালে চাকরির নতুন বিজ্ঞপ্তি',
    description: 'দিনাজপুর জেলা ও আশেপাশের সকল সরকারি, বেসরকারি, ব্যাংক, আইটি ও এনজিও খাতের চাকরির বিজ্ঞপ্তি এবং আবেদন প্রক্রিয়া।',
};

export default function JobsPage() {
    return <JobsDisplay />;
}
