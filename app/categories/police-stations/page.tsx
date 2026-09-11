import React from 'react';
import PageWrapper from '../../../src/components/layout/PageWrapper';
import PoliceStationPage from '../../../src/features/policeStation/pages/PoliceStationPage';

export const metadata = {
  title: 'থানা ডিরেক্টরি | দিনাজপুর স্মার্ট সিটি',
  description: 'দিনাজপুর জেলার সকল থানা, ওসি সাহেবের মোবাইল নম্বর, কন্ট্রোল রুম ফোন, ৯৯৯ হটলাইন ও অনলাইন জিডি তথ্য।'
};

export default function CategoryPoliceStationsRoutePage() {
  return (
    <PageWrapper showSidebar={false}>
      <PoliceStationPage />
    </PageWrapper>
  );
}
