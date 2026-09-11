import React from 'react';
import PageWrapper from '../../../src/components/layout/PageWrapper';
import BusServicePage from '../../../src/features/busService/pages/BusServicePage';

export const metadata = {
  title: 'বাস সেবা ও সময়সূচী | দিনাজপুর স্মার্ট সিটি',
  description: 'দিনাজপুর থেকে ঢাকা, চট্টগ্রাম, সিলেট ও রংপুর রুটের সকল বাসের কাউন্টার নম্বর ও সময়সূচী।'
};

export default function BusServicesRoutePage() {
  return (
    <PageWrapper showSidebar={false}>
      <BusServicePage />
    </PageWrapper>
  );
}
