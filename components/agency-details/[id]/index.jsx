// "use client";
// import Image from "next/image";
// import CopyrightFooter from "../../common/footer/CopyrightFooter";
// import Footer from "../../common/footer/Footer";
// import Header from "../../common/header/DefaultHeader";
// import MobileMenu from "../../common/header/MobileMenu";
// import PopupSignInUp from "../../common/PopupSignInUp";
// import BreadCrumb2 from "../BreadCrumb2";
// import SidebarListings from "../SidebarListings";
// import TabDetailsContent from "../TabDetailsContent";
// import { useRouter } from "next/navigation";
// import { useState } from "react";
// // import MapComponent from "./map/MapComponent";
// import dynamic from "next/dynamic";
// import { Suspense } from "react";
// import "leaflet/dist/leaflet.css";
// import "leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.webpack.css";

// const LazyMap = dynamic(
//   () => import("../map/MapComponent").then((mod) => mod.default),
//   {
//     ssr: false,
//     loading: () => <p>Loading map...</p>,
//   }
// );

// const index = () => {
//   const router = useRouter();
//   const [showMapModal, setShowMapModal] = useState(false);
//   const agencyLocation = [51.505, -0.09]; // Fake coordinates for demo

//   return (
//     <>
//       {/* <!-- Main Header Nav --> */}
//       <Header />

//       {/* <!--  Mobile Menu --> */}
//       <MobileMenu />

//       {/* <!-- Modal --> */}
//       <PopupSignInUp />

//       {showMapModal && (
//         <div className="modal fade show" style={{ display: "block" }}>
//           <div className="modal-dialog modal-lg modal-dialog-centered">
//             <div className="modal-content">
//               <div className="modal-header">
//                 <h5 className="modal-title">Agency Location</h5>
//                 <button
//                   type="button"
//                   className="btn-close"
//                   onClick={() => setShowMapModal(false)}
//                 ></button>
//               </div>
//               <div className="modal-body">
//                 <Suspense fallback={<div>Loading...</div>}>
//                   <LazyMap center={agencyLocation} />
//                 </Suspense>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* <!-- Agent Single Grid View --> */}
//       <section className="our-agent-single bgc-f7 pb30-991 mt85 md-mt0">
//         <div className="container">
//           <div className="row">
//             <div className="col-md-12 col-lg-12">
//               <div className="row">
//                 <div className="col-lg-12">
//                   <BreadCrumb2 />
//                 </div>
//                 {/* End .col-12 */}

//                 <div className="col-lg-12">
//                   <div className="feat_property list agency">
//                     <div className="thumb">
//                       <Image
//                         width={265}
//                         height={232}
//                         className="img-whp contain"
//                         src="/assets/images/agency/MEA.png"
//                         alt="11.jpg"
//                       />
//                       <div className="thmb_cntnt">
//                         <ul className="tag mb0">
//                           <li className="list-inline-item dn"></li>
//                           <li className="list-inline-item">
//                             <a href="#">2 reviews</a>
//                           </li>
//                         </ul>
//                       </div>
//                     </div>

//                     <div className="details">
//                       <div className="tc_content">
//                         <h4>Mega Agency</h4>
//                         <p className="text-thm">Agency</p>
//                         <ul className="prop_details mb0">
//                           <li>
//                             <a href="#">Office: (123) 456-7890</a>
//                           </li>
//                           {/* <li>
//                             <a href="#">Mobile: 891 456 9874</a>
//                           </li> */}
//                           <li>
//                             <a href="#">web-site: www.megaagency.ca</a>
//                           </li>
//                           <li>
//                             <a href="#">Email: Info@megaagency.ca</a>
//                           </li>
//                         </ul>
//                       </div>

//                       <div className="fp_footer">
//                         {/* <div className="d-flex gap-2 mb-3">
//                           <button
//                             className="btn btn-thm"
//                             onClick={() => router.push("/my-message")}
//                           >
//                             Send Message
//                           </button>
//                           <button
//                             className="btn btn-thm"
//                             onClick={() => setShowMapModal(true)}
//                           >
//                             View Location
//                           </button>
//                         </div> */}
//                         <ul className="fp_meta float-start mb0">
//                           <li className="list-inline-item">
//                             <a href="#">
//                               <i className="fa fa-facebook"></i>
//                             </a>
//                           </li>
//                           <li className="list-inline-item">
//                             <a href="#">
//                               <i className="fa fa-twitter"></i>
//                             </a>
//                           </li>
//                           <li className="list-inline-item">
//                             <a href="#">
//                               <i className="fa fa-instagram"></i>
//                             </a>
//                           </li>
//                           <li className="list-inline-item">
//                             <a href="#">
//                               <i className="fa fa-pinterest"></i>
//                             </a>
//                           </li>
//                           <li className="list-inline-item">
//                             <a href="#">
//                               <i className="fa fa-google"></i>
//                             </a>
//                           </li>
//                         </ul>
//                         {/* <div className="fp_pdate float-end text-thm">
//                           View My Listings <i className="fa fa-angle-right"></i>
//                         </div> */}
//                       </div>
//                     </div>
//                   </div>
//                   {/* End .feat_property */}

//                   <div className="shop_single_tab_content style2 mt30">
//                     <TabDetailsContent />
//                   </div>
//                 </div>
//                 {/* End .col-12 */}
//               </div>
//             </div>
//             {/* End .col-md-12 col-lg-8 content left side */}

//             {/* <div className="col-lg-4 col-xl-4">
//               <SidebarListings />
//             </div> */}
//             {/* End .col-lg-4 col-xl-4 content left side */}
//           </div>
//           {/* End .row */}
//         </div>
//         {/* End .container */}
//         <div className="container-fluid p0 mt50">
//           <div className="row">
//             <div className="col-lg-12">
//               <div className="h600" id="map-canvas">
//                 <div className="gmap_canvas pe-none">
//                   <iframe
//                     title="map"
//                     className="gmap_iframe"
//                     src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d193309.02147838814!2d-74.53513266718751!3d40.79602810000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sbd!4v1663993365939!5m2!1sen!2sbd"
//                   ></iframe>
//                   {/* End iframe */}

//                   <Image
//                     width={32}
//                     height={50}
//                     className="location-finder"
//                     src="/assets/images/location.png"
//                     alt="location"
//                   />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* <!-- Our Footer --> */}
//       <section className="footer_one">
//         <div className="container">
//           <div className="row">
//             <Footer />
//           </div>
//         </div>
//       </section>

//       {/* <!-- Our Footer Bottom Area --> */}
//       <section className="footer_middle_area pt40 pb40">
//         <div className="container">
//           <CopyrightFooter />
//         </div>
//       </section>
//     </>
//   );
// };

// export default index;

"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import CopyrightFooter from "../../common/footer/CopyrightFooter";
import Footer from "../../common/footer/Footer";
import Header from "../../common/header/DefaultHeader";
import MobileMenu from "../../common/header/MobileMenu";
import PopupSignInUp from "../../common/PopupSignInUp";
import BreadCrumb2 from "../BreadCrumb2";
import TabDetailsContent from "../TabDetailsContent";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import "leaflet/dist/leaflet.css";
import "leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.webpack.css";
import { supabase } from "@/lib/supabase";

const LazyMap = dynamic(
  () => import("../map/MapComponent").then((mod) => mod.default),
  {
    ssr: false,
    loading: () => <p>Loading map...</p>,
  }
);

export default function AgencyDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const companyId = params.id;

  const [company, setCompany] = useState(null);
  const [profileData, setProfileData] = useState(null);
  const [companyProfile, setCompanyProfile] = useState(null);
  const [latestEvent, setLatestEvent] = useState(null);
  const [hasTeam, setHasTeam] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showMapModal, setShowMapModal] = useState(false);
  const [like, setLike] = useState(false);
  const [user, setUser] = useState(null);

  // Get current user
  useEffect(() => {
    const getUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setUser(user);
    };
    getUser();
  }, []);

  // Fetch company data - same logic as mobile app
  const fetchCompany = async () => {
    try {
      const { data, error } = await supabase
        .from("company")
        .select(
          `
          *, 
          reviews(id, rating, comment, user_id, profiles(display_name, picture)),
          categorie(id, name),
          media(url, name),
          service(id, nom, description, media),
          team(id, full_name, job, picture),
          event(*)
        `
        )
        .eq("id", companyId)
        .single();

      if (error) throw error;

      setCompany(data);
    } catch (err) {
      console.error("Error fetching company:", err);
      setError(err.message);
    }
  };

  // Fetch company profile - same logic as mobile app
  const fetchCompanyProfile = async () => {
    try {
      const { data, error } = await supabase
        .from("profiles")
        .select("id, picture, display_name")
        .eq("company_id", companyId)
        .single();

      if (error) {
        console.error("Error fetching associated profile:", error);
      } else {
        setCompanyProfile(data);
        setProfileData(data);
      }
    } catch (err) {
      console.error("Error in fetchCompanyProfile:", err);
    }
  };

  // Check if company has team - same logic as mobile app
  const fetchTeam = async () => {
    try {
      const { data, error } = await supabase
        .from("team")
        .select("id")
        .eq("company_id", companyId)
        .limit(1);

      if (error) {
        console.log("Error loading team:", error);
      } else {
        setHasTeam(data && data.length > 0);
      }
    } catch (err) {
      console.error("Error fetching team:", err);
    }
  };

  // Fetch latest event - same logic as mobile app
  const fetchLatestEvent = async () => {
    try {
      const { data, error } = await supabase
        .from("event")
        .select("*")
        .eq("entreprise_id", companyId)
        .order("created_at", { ascending: false })
        .limit(1);

      if (error) {
        console.error("Error fetching event:", error);
      } else {
        setLatestEvent(data[0]);
      }
    } catch (error) {
      console.error("Error fetching latest event:", error);
    }
  };

  // Toggle favorite - same logic as mobile app
  const toggleFavorite = async () => {
    if (!user?.id || !companyId) return;

    try {
      if (like) {
        const { error } = await supabase
          .from("favorites")
          .delete()
          .eq("user_id", user.id)
          .eq("company_id", companyId);

        if (error) {
          alert(`Error deleting favorite: ${error.message}`);
        } else {
          setLike(false);
        }
      } else {
        const { error } = await supabase.from("favorites").insert({
          user_id: user.id,
          company_id: companyId,
          created_at: new Date().toISOString(),
        });

        if (error) {
          alert(`Error adding favorite: ${error.message}`);
        } else {
          setLike(true);
        }
      }
    } catch (err) {
      alert(`An error occurred: ${err.message}`);
    }
  };

  // Format time to 12 hour - same logic as mobile app
  const formatTimeTo12Hour = (timeString) => {
    if (!timeString) return "";

    const [hour, minute] = timeString.split(":");
    const date = new Date();
    date.setHours(Number.parseInt(hour, 10));
    date.setMinutes(Number.parseInt(minute, 10));

    const options = {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    };

    return new Intl.DateTimeFormat("en-US", options).format(date);
  };

  // Calculate average rating
  const calculateAverageRating = (reviews) => {
    if (!reviews || reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, review) => acc + (review.rating || 0), 0);
    return (sum / reviews.length).toFixed(1);
  };

  useEffect(() => {
    if (companyId) {
      setLoading(true);
      Promise.all([
        fetchCompany(),
        fetchCompanyProfile(),
        fetchTeam(),
        fetchLatestEvent(),
      ]).finally(() => {
        setLoading(false);
      });
    }
  }, [companyId]);

  if (loading) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center">
        <div className="text-center">
          <div className="spinner-border text-primary mb-3" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p>Loading agency details...</p>
        </div>
      </div>
    );
  }

  if (error || !company) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center">
        <div className="text-center">
          <p className="text-danger h5">Error: {error || "Agency not found"}</p>
          <button
            onClick={() => router.back()}
            className="btn btn-primary mt-3"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const agencyLocation = [
    company.latitude || 51.505,
    company.longitude || -0.09,
  ];

  return (
    <>
      {/* Main Header Nav */}
      <Header />
      {/* Mobile Menu */}
      <MobileMenu />
      {/* Modal */}
      <PopupSignInUp />

      {showMapModal && (
        <div className="modal fade show" style={{ display: "block" }}>
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Agency Location</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowMapModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <Suspense fallback={<div>Loading...</div>}>
                  <LazyMap center={agencyLocation} />
                </Suspense>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Agent Single Grid View */}
      <section className="our-agent-single bgc-f7 pb30-991 mt85 md-mt0">
        <div className="container">
          <div className="row">
            <div className="col-md-12 col-lg-12">
              <div className="row">
                <div className="col-lg-12">
                  <BreadCrumb2 companyName={company.name} />
                </div>
                <div className="col-lg-12">
                  <div className="feat_property list agency">
                    <div className="thumb">
                      <Image
                        width={265}
                        height={232}
                        className="img-whp contain"
                        src={
                          profileData?.picture ||
                          company.media?.[0]?.url ||
                          "/placeholder.svg?height=232&width=265"
                        }
                        alt={company.name}
                        onError={(e) => {
                          e.currentTarget.src =
                            "/placeholder.svg?height=232&width=265";
                        }}
                      />
                      <div className="thmb_cntnt">
                        <ul className="tag mb0">
                          <li className="list-inline-item dn"></li>
                          <li className="list-inline-item">
                            <a href="#">
                              {company.reviews?.length || 0} reviews
                            </a>
                          </li>
                        </ul>
                        {/* Heart icon for favorites */}
                        <div className="position-absolute top-0 end-0 p-3">
                          <button
                            className="btn btn-sm btn-light rounded-circle"
                            onClick={toggleFavorite}
                            style={{ width: "40px", height: "40px" }}
                          >
                            <i
                              className={`fa fa-heart ${
                                like ? "text-danger" : "text-muted"
                              }`}
                            ></i>
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="details">
                      <div className="tc_content">
                        <h4>{company.name}</h4>
                        <p className="text-thm">
                          {company.categorie?.name || "Agency"}
                        </p>

                        {/* Star Rating */}
                        <div className="d-flex align-items-center mb-2">
                          {Array(5)
                            .fill()
                            .map((_, i) => (
                              <span
                                key={i}
                                className={`${
                                  i <
                                  Math.round(
                                    calculateAverageRating(company.reviews)
                                  )
                                    ? "text-warning"
                                    : "text-muted"
                                }`}
                                style={{ fontSize: "16px" }}
                              >
                                ★
                              </span>
                            ))}
                          <span className="ms-2 text-muted">
                            ({calculateAverageRating(company.reviews)}) -{" "}
                            {company.reviews?.length || 0} Reviews
                          </span>
                        </div>

                        <ul className="prop_details mb0">
                          {company.phone && (
                            <li>
                              <a href={`tel:${company.phone}`}>
                                Office: {company.phone}
                              </a>
                            </li>
                          )}
                          {company.website && (
                            <li>
                              <a
                                href={company.website}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                Website: {company.website}
                              </a>
                            </li>
                          )}
                          {company.email && (
                            <li>
                              <a href={`mailto:${company.email}`}>
                                Email: {company.email}
                              </a>
                            </li>
                          )}
                        </ul>
                      </div>
                      <div className="fp_footer">
                        <div className="d-flex gap-2 mb-3">
                          <button
                            className="btn btn-thm"
                            onClick={() => router.push("/my-message")}
                          >
                            Send Message
                          </button>
                          <button
                            className="btn btn-thm"
                            onClick={() => setShowMapModal(true)}
                          >
                            View Location
                          </button>
                        </div>

                        {/* Social Media Links */}
                        <ul className="fp_meta float-start mb0">
                          {company.facebook && (
                            <li className="list-inline-item">
                              <a
                                href={company.facebook}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <i className="fa fa-facebook"></i>
                              </a>
                            </li>
                          )}
                          {company.twitter && (
                            <li className="list-inline-item">
                              <a
                                href={company.twitter}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <i className="fa fa-twitter"></i>
                              </a>
                            </li>
                          )}
                          {company.instagram && (
                            <li className="list-inline-item">
                              <a
                                href={company.instagram}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <i className="fa fa-instagram"></i>
                              </a>
                            </li>
                          )}
                          {company.linkedin && (
                            <li className="list-inline-item">
                              <a
                                href={company.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <i className="fa fa-linkedin"></i>
                              </a>
                            </li>
                          )}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Latest Event Card - same as mobile app */}
                  {latestEvent && (
                    <div
                      className="card mt-4"
                      style={{ backgroundColor: "#191a13", color: "white" }}
                    >
                      <div className="card-body">
                        <h5 className="card-title" style={{ color: "#d1e231" }}>
                          {latestEvent.title}
                        </h5>
                        <p className="card-text">
                          <i className="fa fa-calendar me-2"></i>
                          {latestEvent.date} -{" "}
                          {formatTimeTo12Hour(latestEvent.time)}
                        </p>
                        <p className="card-text">
                          <i className="fa fa-map-marker me-2"></i>
                          {latestEvent.lieu}
                        </p>
                        <p className="card-text text-muted">
                          {latestEvent.description}
                        </p>
                        <div className="d-flex gap-2 mt-3">
                          {latestEvent.event_link_url && (
                            <a
                              href={latestEvent.event_link_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn btn-warning"
                            >
                              RSVP Now
                            </a>
                          )}
                          <button
                            className="btn btn-warning"
                            onClick={() =>
                              router.push(`/event-details/${latestEvent.id}`)
                            }
                          >
                            View Details
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Tab Content */}
                  <div className="shop_single_tab_content style2 mt30">
                    <TabDetailsContent
                      company={company}
                      hasTeam={hasTeam}
                      refreshCompany={fetchCompany}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className="container-fluid p0 mt50">
          <div className="row">
            <div className="col-lg-12">
              <div className="h600" id="map-canvas">
                <div className="gmap_canvas pe-none">
                  <iframe
                    title="map"
                    className="gmap_iframe"
                    src={`https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d193309.02147838814!2d${
                      company.longitude || -74.53513266718751
                    }!3d${
                      company.latitude || 40.79602810000002
                    }!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sbd!4v1663993365939!5m2!1sen!2sbd`}
                  ></iframe>
                  <Image
                    width={32}
                    height={50}
                    className="location-finder"
                    src="/assets/images/location.png"
                    alt="location"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <section className="footer_one">
        <div className="container">
          <div className="row">
            <Footer />
          </div>
        </div>
      </section>

      <section className="footer_middle_area pt40 pb40">
        <div className="container">
          <CopyrightFooter />
        </div>
      </section>
    </>
  );
}
