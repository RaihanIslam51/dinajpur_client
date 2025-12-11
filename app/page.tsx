
import Banner from './../Components/Home/HomeMain/Banner/Banner';
import Topcategory from './../Components/Home/Topcategory/Topcategory';
import Featured from './../Components/Home/Featured/Featured';
import Allcategory from './../Components/Home/Allcategory/Allcategory';

// Disable caching for this page
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default function Home() {
  return (
   <div className="min-h-screen pt-15 bg-gray-50  container mx-auto">
  <div className=" text-black">
    <Banner/>
    <Topcategory />
    <Featured />
    <Allcategory />
  </div>
</div>

  );
}
