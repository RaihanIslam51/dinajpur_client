import JobsDisplay from '@/Components/Jobs/JobsDisplay';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'চাকরি তথ্য ক্যাটাগরি | দিনাজপুর স্মার্ট সিটি',
    description: 'দিনাজপুর জেলা ও পার্শ্ববর্তী অঞ্চলের সকল আধুনিক চাকরির বিজ্ঞপ্তি ও ক্যারিয়ার ক্যাটাগরি ডিরেক্টরি।',
};

export default function CategoriesJobsPage() {
    return <JobsDisplay />;
}
