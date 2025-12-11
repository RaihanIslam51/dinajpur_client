'use client';
import { usePathname } from 'next/navigation';
import Footer from './Footer';

export default function ConditionalFooter() {
    const pathname = usePathname();
    
    // Hide footer on category pages (including subcategory pages)
    const shouldHideFooter = pathname?.startsWith('/category');
    
    if (shouldHideFooter) {
        return null;
    }
    
    return <Footer />;
}
