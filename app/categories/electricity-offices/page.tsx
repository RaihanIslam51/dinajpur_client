import ElectricityOfficeDisplay from '@/Components/ElectricityOffices/ElectricityOfficeDisplay';

export const metadata = {
    title: 'বিদ্যুৎ অফিস - ক্যাটাগরি | Dinajpur Smart City',
    description: 'দিনাজপুরের সকল বিদ্যুৎ অফিসের ঠিকানা, কমপ্লেন সেল এবং পাওয়ার আউটজ জরুরি নম্বর।',
};

export default function CategoryElectricityOfficesPage() {
    return <ElectricityOfficeDisplay />;
}
