import dynamic from "next/dynamic";
import MyBusinessProfile from "@/components/dashboard/business-profile";

export const metadata = {
  title: 'Business Profile || FindHouse - Real Estate React Template',
  description:
    'FindHouse - Real Estate React Template',
}

const index = () => {
  return (
    <>
      <MyBusinessProfile />
    </>
  );
};

export default dynamic(() => Promise.resolve(index), { ssr: false });
