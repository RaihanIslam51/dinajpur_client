import React from 'react';
import PageWrapper from '../../src/components/layout/PageWrapper';
import ComplaintPage from '../../src/features/complaint/pages/ComplaintPage';

export const metadata = {
  title: 'অভিযোগ করুন | দিনাজপুর স্মার্ট সিটি',
  description: 'দিনাজপুর পৌরসভার নাগরিক ডিজিটাল অভিযোগ পোর্টাল। নাম গোপন রেখে বা নাম প্রকাশ করে আপনার অভিযোগ সরাসরি কর্তৃপক্ষের কাছে পৌঁছান।'
};

export default function ComplaintRoutePage() {
  return (
    <PageWrapper showSidebar={false}>
      <ComplaintPage />
    </PageWrapper>
  );
}
