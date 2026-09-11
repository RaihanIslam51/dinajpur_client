import React from 'react';
import PageWrapper from '../../src/components/layout/PageWrapper';
import BloodServicePage from '../../src/features/bloodService/pages/BloodServicePage';

export const metadata = {
  title: 'রক্ত সেবা ও রক্তদাতা | দিনাজপুর স্মার্ট সিটি',
  description: 'দিনাজপুর শহরের সকল গ্রুপের রক্তদাতা, জরুরি ব্লাড ব্যাংক এবং রক্তদান সংস্থার তথ্য ও হটলাইন।'
};

export default function DirectBloodServicesRoutePage() {
  return (
    <PageWrapper showSidebar={false}>
      <BloodServicePage />
    </PageWrapper>
  );
}
