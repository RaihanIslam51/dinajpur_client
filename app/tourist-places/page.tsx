import React from 'react';
import PageWrapper from '../../src/components/layout/PageWrapper';
import TouristPlacePage from '../../src/features/touristPlace/pages/TouristPlacePage';

export const metadata = {
  title: 'দর্শনীয় স্থানসমূহ | দিনাজপুর স্মার্ট সিটি',
  description: 'দিনাজপুরের প্রখ্যাত ও ঐতিহ্যবাহী দর্শনীয় স্থান, দিঘি, পার্ক ও প্রত্নতাত্ত্বিক নিদর্শন।'
};

export default function DirectTouristPlacesRoutePage() {
  return (
    <PageWrapper showSidebar={false}>
      <TouristPlacePage />
    </PageWrapper>
  );
}
