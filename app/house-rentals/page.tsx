import React from 'react';
import PageWrapper from '../../src/components/layout/PageWrapper';
import HouseRentalPage from '../../src/features/houseRental/pages/HouseRentalPage';

export const metadata = {
  title: 'বাসা ভাড়া | দিনাজপুর স্মার্ট সিটি',
  description: 'দিনাজপুরের বিভিন্ন এলাকার ফ্ল্যাট, সাবলেট ও মেস ভাড়ার তালিকা।'
};

export default function DirectHouseRentalsRoutePage() {
  return (
    <PageWrapper showSidebar={false}>
      <HouseRentalPage />
    </PageWrapper>
  );
}
