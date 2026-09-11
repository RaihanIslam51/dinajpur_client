import React from 'react';
import type { Metadata } from 'next';
import CategoryDisplay from '@/Components/Category/CategoryDisplay';

export const metadata: Metadata = {
    title: 'সব ক্যাটাগরি | দিনাজপুর',
    description: 'দিনাজপুর শহরের সমস্ত জরুরি সেবা, তথ্য এবং যোগাযোগ নম্বরের ক্যাটাগরি সমূহ।',
};

export default function CategoriesPage() {
    return (
        <div className="min-h-screen bg-white">
            <CategoryDisplay />
        </div>
    );
}
