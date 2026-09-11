import React from 'react';
import type { Metadata } from 'next';
import CategoryDetailClient from './CategoryDetailClient';

interface PageProps {
    params: Promise<{
        slug: string;
    }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const categoryName = decodeURIComponent(slug)
        .replace(/-/g, ' ')
        .trim();
    return {
        title: `${categoryName} - দিনাজপুর`,
        description: `দিনাজপুর শহরের ${categoryName} ক্যাটাগরির সমস্ত তথ্য, জরুরি সেবা এবং যোগাযোগ ব্যবস্থা এক জায়গায়।`,
    };
}

export default async function Page({ params }: PageProps) {
    const { slug } = await params;
    return (
        <div className="min-h-screen bg-white">
            <CategoryDetailClient slug={slug} />
        </div>
    );
}
