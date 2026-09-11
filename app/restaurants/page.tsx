import React from 'react';
import RestaurantsDisplay from '../../Components/Restaurants/RestaurantsDisplay';

export const metadata = {
  title: 'রেস্টুরেন্ট সেবাসমূহ | দিনাজপুর স্মার্ট সিটি',
  description: 'দিনাজপুর শহরের সেরা রেস্টুরেন্ট, বিরিয়ানি ঘর, চাইনিজ ক্যাফে ও কন্টাক্ট নম্বর।'
};

export default function RestaurantsPage() {
  return <RestaurantsDisplay />;
}
