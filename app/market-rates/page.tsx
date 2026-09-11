import React from 'react';
import PageWrapper from '../../src/components/layout/PageWrapper';
import MarketRatePage from '../../src/features/marketRate/pages/MarketRatePage';

export const metadata = {
  title: 'আজকের বাজার দর | দিনাজপুর স্মার্ট সিটি',
  description: 'দিনাজপুরের প্রধান বাজারগুলোর নিত্যপ্রয়োজনীয় পণ্যের খুচরা বাজার দর।'
};

export default function DirectMarketRatesRoutePage() {
  return (
    <PageWrapper showSidebar={false}>
      <MarketRatePage />
    </PageWrapper>
  );
}
