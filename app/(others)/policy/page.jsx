import dynamic from "next/dynamic";
import Policy from "@/components/Policy";

export const metadata = {
  title: 'Privacy Policy || FindHouse - Real Estate React Template',
  description:
    'FindHouse - Real Estate React Template',
}

const index = () => {
  return (
    <>
      <Policy />
    </>
  );
};

export default dynamic(() => Promise.resolve(index), { ssr: false });
