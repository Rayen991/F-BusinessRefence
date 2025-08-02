// "use client";
// import dynamic from "next/dynamic";

// import BreadCrumb2 from "@/components/blog-details/BreadCrumb2";
// import Comments from "@/components/blog-details/Comments";
// import Pagination from "@/components/blog-details/Pagination";
// import Ratings from "@/components/blog-details/Ratings";
// import RelatedPost from "@/components/blog-details/RelatedPost";
// import ReviewBox from "@/components/blog-details/ReviewBox";
// import BlogSidebar from "@/components/common/blog/BlogSidebar";
// import CopyrightFooter from "@/components/common/footer/CopyrightFooter";
// import Footer from "@/components/common/footer/Footer";
// import Social from "@/components/common/footer/Social";
// import Header from "@/components/common/header/DefaultHeader";
// import MobileMenu from "@/components/common/header/MobileMenu";
// import PopupSignInUp from "@/components/common/PopupSignInUp";
// import blogs from "@/data/blogs";
// import { useState, useEffect } from "react";
// import { useParams } from "next/navigation";
// import Image from "next/image";
// import Link from "next/link";

// // export const metadata = {
// //   title: "Event Details || FindHouse - Real Estate React Template",
// //   description: "FindHouse - Real Estate React Template",
// // };

// const BlogDetailsDynamic = () => {
//   const params = useParams();
//   const eventId = params.id;
//   const id = params.id;
//   const blog = blogs.find((item) => item.id == id) || blogs[0];

//   const [event, setEvent] = useState(null);
//   const [company, setCompany] = useState(null);
//   const [profileImage, setProfileImage] = useState(null);
//   const [liked, setLiked] = useState(false);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   const formatTimeTo12Hour = (timeString) => {
//     if (!timeString) return "";
//     const [hour, minute] = timeString.split(":");
//     const date = new Date();
//     date.setHours(Number.parseInt(hour, 10));
//     date.setMinutes(Number.parseInt(minute, 10));

//     const options = {
//       hour: "numeric",
//       minute: "2-digit",
//       hour12: true,
//     };

//     return new Intl.DateTimeFormat("en-US", options).format(date);
//   };

//   const fetchEvent = async (id) => {
//     try {
//       const { data, error } = await supabase
//         .from("events")
//         .select("*")
//         .eq("id", id)
//         .single();

//       if (error) {
//         console.error("Error fetching event:", error);
//         setError("Event not found");
//         return null;
//       }

//       setEvent(data);
//       return data;
//     } catch (err) {
//       console.error("Unexpected error:", err);
//       setError("Failed to load event");
//       return null;
//     }
//   };

//   const fetchCompany = async (entrepriseId) => {
//     try {
//       const { data, error } = await supabase
//         .from("company")
//         .select("*")
//         .eq("id", entrepriseId)
//         .single();

//       if (error) {
//         console.error("Error fetching company:", error);
//       } else if (data) {
//         setCompany(data);
//         console.log("✅ Company loaded:", data);
//       }
//     } catch (err) {
//       console.error("Unexpected error:", err);
//     }
//   };

//   const fetchCompanyProfileImage = async (entrepriseId) => {
//     try {
//       const { data: profile } = await supabase
//         .from("media")
//         .select("url")
//         .eq("entreprise_id", entrepriseId)
//         .eq("name", "Profile Image")
//         .single();

//       if (profile) {
//         setProfileImage(profile.url);
//       }
//     } catch (error) {
//       console.error("Error loading company profile image:", error);
//     }
//   };

//   useEffect(() => {
//     const loadEventData = async () => {
//       setLoading(true);
//       const eventData = await fetchEvent(eventId);

//       if (eventData?.entreprise_id) {
//         await Promise.all([
//           fetchCompany(eventData.entreprise_id),
//           fetchCompanyProfileImage(eventData.entreprise_id),
//         ]);
//       }

//       setLoading(false);
//     };

//     if (eventId) {
//       loadEventData();
//     }
//   }, [eventId]);

//   const toggleLike = () => {
//     setLiked(!liked);
//     // Optional: Store in localStorage or call backend API
//   };

//   const handleJoinEvent = () => {
//     if (event?.event_link_url) {
//       let url = event.event_link_url;
//       if (!url.startsWith("http://") && !url.startsWith("https://")) {
//         url = "https://" + url;
//       }
//       window.open(url, "_blank");
//     }
//   };

//   if (loading) {
//     return (
//       <>
//         <Header />
//         <MobileMenu />
//         <PopupSignInUp />
//         <section className="blog_post_container bgc-f7">
//           <div className="container">
//             <div className="row">
//               <div className="col-lg-12">
//                 <div className="text-center py-5">
//                   <div className="spinner-border" role="status">
//                     <span className="sr-only">Loading...</span>
//                   </div>
//                   <p className="mt-3">Loading event details...</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>
//       </>
//     );
//   }

//   if (error || !event) {
//     return (
//       <>
//         <Header />
//         <MobileMenu />
//         <PopupSignInUp />
//         <section className="blog_post_container bgc-f7">
//           <div className="container">
//             <div className="row">
//               <div className="col-lg-12">
//                 <div className="text-center py-5">
//                   <h3>Event Not Found</h3>
//                   <p>{error || "The requested event could not be found."}</p>
//                   <Link href="/listing-grid-v2" className="btn btn-thm">
//                     Back to Events
//                   </Link>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>
//       </>
//     );
//   }

//   return (
//     <>
//       {/* Main Header Nav */}
//       <Header />
//       {/* Mobile Menu */}
//       <MobileMenu />
//       {/* Modal */}
//       <PopupSignInUp />

//       {/* Main Blog Post Content */}
//       <section className="blog_post_container bgc-f7">
//         <div className="container">
//           <div className="row">
//             <div className="col-xl-6">
//               <BreadCrumb2 />
//             </div>
//           </div>

//           <div className="row">
//             <div className="col-lg-12">
//               <div className="main_blog_post_content">
//                 <div className="mbp_thumb_post">
//                   <div className="blog_sp_tag">
//                     <a href="#">{event.event_type}</a>
//                   </div>

//                   <div className="d-flex justify-content-left align-items-center">
//                     <h3 className="blog_sp_title mb-0">{event.title}</h3>
//                     <span
//                       className={`flaticon-heart cursor-pointer fs-4 ${
//                         liked ? "text-danger" : "text-muted"
//                       }`}
//                       onClick={toggleLike}
//                       style={{
//                         marginLeft: "10px",
//                         fontSize: "20px",
//                         cursor: "pointer",
//                       }}
//                       title="Add to Favorites"
//                     ></span>
//                   </div>

//                   <ul className="blog_sp_post_meta">
//                     <li className="list-inline-item">
//                       {profileImage ? (
//                         <Image
//                           width={40}
//                           height={40}
//                           className="img-fluid rounded"
//                           src={profileImage || "/placeholder.svg"}
//                           alt="Company Logo"
//                         />
//                       ) : (
//                         <div
//                           className="bg-light rounded d-flex align-items-center justify-content-center"
//                           style={{ width: 40, height: 40 }}
//                         >
//                           <span className="text-muted">No Logo</span>
//                         </div>
//                       )}
//                     </li>
//                     <li className="list-inline-item">
//                       <a href="#">{company?.name || "Loading..."}</a>
//                     </li>
//                     <li className="list-inline-item">
//                       <span className="flaticon-calendar"></span>
//                     </li>
//                     <li className="list-inline-item">
//                       <a href="#">
//                         {event.date} - {formatTimeTo12Hour(event.time)}
//                       </a>
//                     </li>
//                     <li className="list-inline-item">
//                       <span className="flaticon-pin"></span>
//                     </li>
//                     <li className="list-inline-item">
//                       <a href="#">
//                         {event.lieu} ({event.event_type})
//                       </a>
//                     </li>
//                     <li className="list-inline-item">
//                       <span className="flaticon-heart"></span>
//                     </li>
//                     <li className="list-inline-item">
//                       <a href="#">24 People</a>
//                     </li>
//                   </ul>

//                   {event.image_url && (
//                     <div className="thumb">
//                       <Image
//                         width={692}
//                         height={414}
//                         className="w-100 h-100 cover"
//                         src={event.image_url || "/placeholder.svg"}
//                         alt={event.title}
//                       />
//                     </div>
//                   )}

//                   <div className="details">
//                     <div className="mb-4">
//                       <h5 className="mb-3">Hosted by</h5>
//                       <div className="d-flex align-items-center">
//                         {profileImage && (
//                           <Image
//                             width={50}
//                             height={50}
//                             className="rounded-circle me-3"
//                             src={profileImage || "/placeholder.svg"}
//                             alt="Company Logo"
//                           />
//                         )}
//                         <div>
//                           <h6 className="mb-0">{company?.name}</h6>
//                           <small className="text-muted">Event Organizer</small>
//                         </div>
//                       </div>
//                     </div>

//                     <div className="mb-4">
//                       <h5 className="mb-3">People Going</h5>
//                       <p className="text-muted">
//                         24 People are attending this event
//                       </p>
//                     </div>

//                     <h4 className="mb15">Description</h4>
//                     <p className="mb30">{event.description}</p>

//                     {company && (
//                       <>
//                         <h4 className="mb15">Contact Us</h4>
//                         <p className="mb30">
//                           For general inquiries, email us at{" "}
//                           <a href={`mailto:${company.email}`}>
//                             {company.email}
//                           </a>{" "}
//                           or call{" "}
//                           <a href={`tel:${company.contact_number}`}>
//                             {company.contact_number}
//                           </a>
//                           .
//                         </p>
//                       </>
//                     )}

//                     {event.event_link_url && (
//                       <button
//                         type="button"
//                         className="btn btn-thm mt-3"
//                         style={{ width: "20%" }}
//                         onClick={handleJoinEvent}
//                       >
//                         Join Us
//                       </button>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Our Footer */}
//       <section className="footer_one">
//         <div className="container">
//           <div className="row">
//             <Footer />
//           </div>
//         </div>
//       </section>

//       {/* Our Footer Bottom Area */}
//       <section className="footer_middle_area pt40 pb40">
//         <div className="container">
//           <CopyrightFooter />
//         </div>
//       </section>
//     </>
//   );
// };

// export default dynamic(() => Promise.resolve(BlogDetailsDynamic), {
//   ssr: false,
// });

"use client";
import dynamic from "next/dynamic";

import BreadCrumb2 from "@/components/blog-details/BreadCrumb2";
import Comments from "@/components/blog-details/Comments";
import Pagination from "@/components/blog-details/Pagination";
import Ratings from "@/components/blog-details/Ratings";
import RelatedPost from "@/components/blog-details/RelatedPost";
import ReviewBox from "@/components/blog-details/ReviewBox";
import BlogSidebar from "@/components/common/blog/BlogSidebar";
import CopyrightFooter from "@/components/common/footer/CopyrightFooter";
import Footer from "@/components/common/footer/Footer";
import Social from "@/components/common/footer/Social";
import Header from "@/components/common/header/DefaultHeader";
import MobileMenu from "@/components/common/header/MobileMenu";
import PopupSignInUp from "@/components/common/PopupSignInUp";
import blogs from "@/data/blogs";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

// export const metadata = {
//   title: "Event Details || FindHouse - Real Estate React Template",
//   description: "FindHouse - Real Estate React Template",
// };

const BlogDetailsDynamic = () => {
  const params = useParams();
  const eventId = params.id;
  const id = params.id;
  const blog = blogs.find((item) => item.id == id) || blogs[0];

  const [event, setEvent] = useState(null);
  const [company, setCompany] = useState(null);
  const [profileImage, setProfileImage] = useState(null);
  const [liked, setLiked] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

    const toggleLike = () => {
    setLiked(!liked);
    // Optional: Store in localStorage or call backend API
  };

  return (
    <>
      {/* <!-- Main Header Nav --> */}
      <Header />

      {/* <!--  Mobile Menu --> */}
      <MobileMenu />

      {/* <!-- Modal --> */}
      <PopupSignInUp />

      {/* <!-- Main Blog Post Content --> */}
      <section className="blog_post_container bgc-f7">
        <div className="container">
          <div className="row">
            <div className="col-xl-6">
              <BreadCrumb2 />
            </div>
          </div>
          {/* End .row */}

          <div className="row">
            <div className="col-lg-12">
              <div className="main_blog_post_content">
                <div className="mbp_thumb_post">
                  <div className="blog_sp_tag">
                    <a href="#">{blog?.postMeta}</a>
                  </div>
                  <div className="d-flex justify-content-left align-items-center">
                    <h3 className="blog_sp_title mb-0">{blog?.title}</h3>
                    <span
                      className={`flaticon-heart cursor-pointer fs-4 ${
                        liked ? "text-danger" : "text-muted"
                      }`}
                      onClick={toggleLike}
                      style={{
                        marginLeft: "10px",
                        fontSize: "20px",
                        cursor: "pointer",
                      }}
                      title="Add to Favorites"
                    ></span>
                  </div>

                  <ul className="blog_sp_post_meta">
                    <li className="list-inline-item">
                      <a href="#">
                        <Image
                          width={240}
                          height={240}
                          className="img-fluid rounded"
                          src="/assets/images/agency/MEA.png"
                          alt="pposter1.png"
                        />
                      </a>
                    </li>
                    <li className="list-inline-item">
                      <a href="#">Mega Agency</a>
                    </li>
                    <li className="list-inline-item">
                      <span className="flaticon-calendar"></span>
                    </li>
                    <li className="list-inline-item">
                      <a href="#">January 16, 2020</a>
                    </li>
                    <li className="list-inline-item">
                      <span className="flaticon-pin"></span>
                    </li>
                    <li className="list-inline-item">
                      <a href="#"> online (zoom)</a>
                    </li>
                    <li className="list-inline-item">
                      <span className="flaticon-heart"></span>
                    </li>
                    <li className="list-inline-item">
                      <a href="#">15</a>
                    </li>
                  </ul>
                  <div className="thumb">
                    <Image
                      width={692}
                      height={414}
                      className="w-100 h-100 cover"
                      src={blog?.img}
                      alt={blog?.img}
                    />
                  </div>

                  <div className="details">
                    <h4 className="mb15">Description</h4>
                    <p className="mb30">
                      The Black Business Expo 2025 is a celebration of
                      Black-owned businesses and their contributions to the
                      community. This one-day event is designed to showcase
                      products and services, foster networking opportunities,
                      and inspire growth and collaboration
                    </p>
                    <p className="mb30">
                      Whether you're a business owner, a community supporter, or
                      simply curious about what Black-owned enterprises have to
                      offer, this event is for you!
                    </p>
                    <h4 className="mb15">Contact Us</h4>
                    <p>
                      For general inquiries, email us at
                      info@blackbusinessexpo.com or call (514) 123-4567.
                    </p>
                    <button
                      type="submit"
                      className="btn btn-thm mt-5"
                      style={{ width: "20%" }}
                    >
                      Join Us
                    </button>
                    {/* <div className="mbp_blockquote">
                      <div className="blockquote">
                        <span className="font-italic">
                          <i className="fa fa-quote-left"></i>
                        </span>
                        <br />
                        <em className="mb-0">
                          Duis mollis et sem sed sollicitudin. Donec non odio
                          neque. Aliquam hendrerit sollicitudin purus, quis
                          rutrum mi accumsan nec.
                        </em>
                      </div>
                    </div> */}
                    {/* <p className="mb25">
                      Curabitur massa magna, tempor in blandit id, porta in
                      ligula. Aliquam laoreet nisl massa, at interdum mauris
                      sollicitudin et. Mauris risus lectus, tristique at nisl
                      at, pharetra tristique enim.
                    </p>
                    <p className="mb25">
                      Nullam this is a link nibh facilisis, at malesuada orci
                      congue. Nullam tempus sollicitudin cursus. Nulla elit
                      mauris, volutpat eu varius malesuada, pulvinar eu ligula.
                      Ut et adipiscing erat. Curabitur adipiscing erat vel
                      libero tempus congue. Nam pharetra interdum vestibulum.
                      Aenean gravida mi non aliquet porttitor. Praesent dapibus,
                      nisi a faucibus tincidunt, quam dolor condimentum metus,
                      in convallis libero ligula ut eros.
                    </p> */}
                  </div>
                  {/* <ul className="blog_post_share">
                    <li>
                      <p>Share</p>
                    </li>
                    <Social />
                  </ul> */}
                  {/* End .blog_post_share */}
                </div>
                {/* End .mbp_thumb_post */}

                {/* <div className="mbp_pagination_tab">
                  <Pagination />
                </div> */}
                {/* End mbp_pagination_tab */}

                {/* <div className="product_single_content mb30">
                  <div className="mbp_pagination_comments">
                    <div className="total_review">
                      <h4>896 Reviews</h4>
                      <ul className="review_star_list mb0 pl10">
                        <Ratings />
                      </ul>
                      <a className="tr_outoff pl10" href="#">
                        ( 4.5 out of 5 )
                      </a>
                      <a className="write_review float-end fn-xsd" href="#">
                        Write a Review
                      </a>
                    </div> */}
                {/* End .total_review */}

                {/* <Comments />
                    <div className="custom_hr"></div>
                  </div>
                </div> */}
                {/* End .product_single_content  */}

                {/* <div className="bsp_reveiw_wrt">
                  <h4>Write a Review</h4>

                  <ul className="review_star">
                    <li className="list-inline-item">
                      <span className="sspd_review">
                        <ul>
                          <Ratings />
                        </ul>
                      </span>
                    </li>
                    <li className="list-inline-item pr15">
                      <p>Your Rating & Review</p>
                    </li>
                  </ul>
                  <ReviewBox />
                </div> */}
                {/* End .bsp_reveiw_wrt */}
              </div>
              {/* End .main_blog_post_content */}
              {/* 
              <div className="row">
                <div className="col-lg-12 mb20">
                  <h4>Related Posts</h4>
                </div>
                <RelatedPost />
              </div> */}
            </div>
            {/* End .col */}

            {/* <div className="col-lg-4">
              <BlogSidebar />
            </div> */}
            {/* End Sidebar column */}
          </div>
          {/* End .row */}
        </div>
        {/* End .container */}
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

export default dynamic(() => Promise.resolve(BlogDetailsDynamic), {
  ssr: false,
});
