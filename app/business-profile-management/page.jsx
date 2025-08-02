import dynamic from "next/dynamic";
import BusinessRegistrationStepper from "@/components/business-profile-management";

export const metadata = {
  title: "Business profile management || FindHouse - Real Estate React Template",
  description: "FindHouse - Real Estate React Template",
};

const index = () => {
  return (
    <>
      <BusinessRegistrationStepper />
    </>
  );
};

export default dynamic(() => Promise.resolve(index), { ssr: false });
