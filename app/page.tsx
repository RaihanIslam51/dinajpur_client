
import Banner from './../Components/Home/HomeMain/Banner/Banner';
import Topcategory from './../Components/Home/Topcategory/Topcategory';
import Featured from './../Components/Home/Featured/Featured';
import Allcategory from './../Components/Home/Allcategory/Allcategory';

// Enable static generation with revalidation
export const revalidate = 600; // Revalidate every 10 minutes

export default function Home() {
  return (
    <div className="min-h-screen pt-16 sm:pt-24 pb-12 bg-white container mx-auto px-0 sm:px-6 lg:px-8">
      <div className="text-black w-full space-y-6 sm:space-y-8">
        {/* Full-width Banner on mobile (0 margin & 0 padding) */}
        <div className="w-full m-0 p-0">
          <Banner />
        </div>
        
        {/* Top Category with px-0 container on mobile */}
        <div className="container mx-auto px-0 sm:px-6 lg:px-8">
          <Topcategory />
        </div>

        {/* Full-width Featured Section on mobile (0 margin & 0 padding) */}
        <div className="w-full m-0 p-0">
          <Featured />
        </div>

        {/* All Category Section with px-0 container on mobile */}
        <div className="container mx-auto px-0 sm:px-6 lg:px-8">
          <Allcategory />
        </div>
      </div>
    </div>
  );
}
