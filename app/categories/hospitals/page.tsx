import React from 'react';
import PageWrapper from '../../../src/components/layout/PageWrapper';
import HospitalPage from '../../../src/features/hospital/pages/HospitalPage';

export const metadata = {
  title: 'হাসপাতাল ডিরেক্টরি | দিনাজপুর স্মার্ট সিটি',
  description: 'দিনাজপুর শহরের সরকারি, বেসরকারি ও বিশেষায়িত হাসপাতাল, বেড সংখ্যা, আইসিইউ এবং জরুরি হেল্পলাইন।'
};

export default function CategoryHospitalsRoutePage() {
  return (
    <PageWrapper showSidebar={false}>
      <HospitalPage />
    </PageWrapper>
  );
}
