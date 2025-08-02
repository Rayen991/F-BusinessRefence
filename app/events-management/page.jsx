import dynamic from "next/dynamic";
import EvenetManagement from "@/components/events-management";
import Footer from "@/components/common/footer/Footer";
import CopyrightFooter from "@/components/common/footer/CopyrightFooter";

export const metadata = {
  title: "Events management || FindHouse - Real Estate React Template",
  description: "FindHouse - Real Estate React Template",
};

const index = () => {
  return (
    <>
      <section className="blog_post_container bgc-f7">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <EvenetManagement />
            </div>
          </div>
        </div>
      </section>

      {/* <!-- Our Footer --> */}
      <section className="footer_one">
        <div className="container">
          <div className="row">
            <Footer />
          </div>
        </div>
      </section>

      {/* <!-- Our Footer Bottom Area --> */}
      <section className="footer_middle_area pt40 pb40">
        <div className="container">
          <CopyrightFooter />
        </div>
      </section>
    </>
  );
};

export default dynamic(() => Promise.resolve(index), { ssr: false });
