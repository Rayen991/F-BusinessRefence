'use client'

import Link from "next/link";
import Slider from "react-slick";
import properties from "../../data/properties";
import Image from "next/image";
import Ratings from "../blog-details/Ratings";

const FeaturedProperties = () => {
  const settings = {
    dots: true,
    arrows: false,
    slidesToShow: 3,
    slidesToScroll: 3,
    autoplay: false,
    speed: 1200,
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 4,
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 3,
        },
      },
    ],
  };

  // Add random ratings between 1-5 for demonstration purposes
  const propertiesWithRatings = properties?.slice(0, 12)?.map(item => ({
    ...item,
    rating: Math.floor(Math.random() * 5) + 1 // Random rating between 1-5
  }));

  let content = propertiesWithRatings?.map((item) => (
    <div className="item" key={item.id}>
      <div className="feat_property">
        <div className="thumb">
          <Image
            width={343}
            height={220}
            className="img-whp w-100 h-100 cover"
            src={item.img}
            alt="fp1.jpg"
          />
          <div className="thmb_cntnt">
            <ul className="tag mb0">
              {item.saleTag.map((val, i) => (
                <li className="list-inline-item" key={i}>
                  <a href="#">{val}</a>
                </li>
              ))}
            </ul>
            {/* End .tag */}

            <ul className="icon mb0">
              {/* <li className="list-inline-item">
                <a href="#">
                  <span className="flaticon-transfer-1"></span>
                </a>
              </li> */}
              <li className="list-inline-item">
                <a href="#">
                  <span className="flaticon-heart"></span>
                </a>
              </li>
            </ul>
            {/* End .icon */}

            {/* <Link href={`/listing-details-v1/${item.id}`} className="fp_price">
              ${item.price}
              <small>/mo</small>
            </Link> */}
          </div>
        </div>
        {/* End .thumb */}

        <div className="details">
          <div className="tc_content">
            {/* <p className="text-thm">{item.type}</p> */}
            <h4>
              <Link href={`/listing-details-v1/${item.id}`}>{item.title}</Link>
            </h4>
            <p>
              <span className="flaticon-placeholder"></span>
              {item.location}
            </p>

            <ul className="list-inline">
              <Ratings stars={item.rating || 4} />
            </ul>

            {/* <ul className="prop_details mb0">
              {item.itemDetails.map((val, i) => (
                <li className="list-inline-item" key={i}>
                  <a href="#">
                    {val.name}: {val.number}
                  </a>
                </li>
              ))}
            </ul> */}
          </div>
          {/* End .tc_content */}

          {/* <div className="fp_footer">
            <ul className="fp_meta float-start mb0">
              <li className="list-inline-item">
                <Link href="/agent-v2">
                  <Image
                    width={40}
                    height={40}
                    src={item.posterAvatar}
                    alt="pposter1.png"
                  />
                </Link>
              </li>
              <li className="list-inline-item">
                <Link href="/agent-v2">{item.posterName}</Link>
              </li>
            </ul>
            <div className="fp_pdate float-end">{item.postedYear}</div>
          </div> */}
          {/* End .fp_footer */}
        </div>
        {/* End .details */}
      </div>
    </div>
  ));

  return (
    <>
      <Slider {...settings} arrows={false}>
        {content}
      </Slider>
    </>
  );
};

export default FeaturedProperties;

// "use client";

// import { useState, useEffect } from "react";
// import Link from "next/link";
// import Slider from "react-slick";
// import Image from "next/image";
// import { useRouter } from "next/navigation";
// import { supabase } from "@/lib/supabase";

// const FeaturedProperties = ({
//   selectedCategory = "All",
//   selectedFilter = "nearby",
//   userLocation = null,
// }) => {
//   const router = useRouter();
//   const [companies, setCompanies] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [favorites, setFavorites] = useState([]);
//   const [user, setUser] = useState(null);

//   const settings = {
//     dots: true,
//     arrows: false,
//     slidesToShow: 3,
//     slidesToScroll: 3,
//     autoplay: false,
//     speed: 1200,
//     responsive: [
//       {
//         breakpoint: 1200,
//         settings: {
//           slidesToShow: 2,
//           slidesToScroll: 4,
//         },
//       },
//       {
//         breakpoint: 576,
//         settings: {
//           slidesToShow: 1,
//           slidesToScroll: 3,
//         },
//       },
//     ],
//   };

//   // Get current user
//   useEffect(() => {
//     const getUser = async () => {
//       const {
//         data: { user },
//       } = await supabase.auth.getUser();
//       setUser(user);
//     };
//     getUser();
//   }, []);

//   // Calculate average rating from reviews
//   const getAverageNote = (reviews) => {
//     if (!reviews || reviews.length === 0) return 0;
//     const sum = reviews.reduce((acc, review) => acc + (review.rating || 0), 0);
//     return sum / reviews.length;
//   };

//   // Calculate distance between two points (Haversine formula)
//   const haversineDistance = (coords1, coords2) => {
//     if (!coords1 || !coords2) return 0;

//     const toRad = (x) => (x * Math.PI) / 180;
//     const R = 6371; // Earth's radius in km

//     const dLat = toRad(coords2.latitude - coords1.latitude);
//     const dLon = toRad(coords2.longitude - coords1.longitude);
//     const lat1 = toRad(coords1.latitude);
//     const lat2 = toRad(coords2.latitude);

//     const a =
//       Math.sin(dLat / 2) * Math.sin(dLat / 2) +
//       Math.sin(dLon / 2) * Math.sin(dLon / 2) * Math.cos(lat1) * Math.cos(lat2);
//     const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

//     return R * c;
//   };

//   const fetchCategoriesAndCompanies = async () => {
//     try {
//       setLoading(true);
//       setError(null);

//       // Fetch companies with relations
//       const { data: companiesData1, error: comp1Error } = await supabase.from(
//         "company"
//       ).select(`
//         *,
//         media (url, name),
//         service (id, nom, description, media),
//         categorie (id, name),
//         team (id, full_name, job, picture),
//         reviews (id, rating, comment, user_id, profiles (display_name, picture, role (role_name))),
//         event(*)
//       `);

//       if (comp1Error) throw comp1Error;

//       // Add profile pictures manually
//       const companiesWithProfilePictures = await Promise.all(
//         companiesData1.map(async (company) => {
//           const { data: profiles, error: profileError } = await supabase
//             .from("profiles")
//             .select("picture, is_company")
//             .eq("company_id", company.id)
//             .limit(1);

//           if (profileError) {
//             console.log(
//               `Error fetching profile for company ${company.id}:`,
//               profileError.message
//             );
//             return { ...company, profilePicture: null, is_company: false };
//           }

//           return {
//             ...company,
//             profilePicture: profiles.length > 0 ? profiles[0].picture : null,
//             is_company: profiles.length > 0 ? profiles[0].is_company : false,
//           };
//         })
//       );

//       // Filter companies where is_company is true
//       const filteredCompanies = companiesWithProfilePictures.filter(
//         (company) => company.is_company === true
//       );

//       setCompanies(filteredCompanies);
//     } catch (error) {
//       console.error("Error in fetchCategoriesAndCompanies:", error);
//       setError(error.message || "Failed to fetch companies");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const toggleFavorite = (companyId) => {
//     setFavorites((prevFavorites) => {
//       if (prevFavorites.includes(companyId)) {
//         return prevFavorites.filter((id) => id !== companyId);
//       } else {
//         return [...prevFavorites, companyId];
//       }
//     });
//   };

//   // Handle view company with profile views tracking - same logic as mobile app
//   const handleViewCompany = async (company) => {
//     try {
//       // 1. Find the profile associated with the company
//       const { data: profile, error } = await supabase
//         .from("profiles")
//         .select("id")
//         .eq("company_id", company.id)
//         .single();

//       if (error) {
//         console.error("Error fetching profile linked to this company:", error);
//         // Navigate anyway even if profile view tracking fails
//         router.push(`/agency-details/${company.id}`);
//         return;
//       }

//       // Don't record if user is viewing their own profile
//       if (user && profile.id === user.id) {
//         router.push(`/agency-details/${company.id}`);
//         return;
//       }

//       // 2. Insert a visit record
//       if (user) {
//         await supabase.from("profile_views").insert([
//           {
//             viewer_id: user.id,
//             profile_id: profile.id,
//             viewed_at: new Date().toISOString(),
//           },
//         ]);
//       }

//       // 3. Navigate to agency details
//       router.push(`/agency-details/${company.id}`);
//     } catch (err) {
//       console.error("General error when visiting profile:", err);
//       // Navigate anyway even if there's an error
//       router.push(`/agency-details/${company.id}`);
//     }
//   };

//   useEffect(() => {
//     fetchCategoriesAndCompanies();
//   }, []);

//   // Filter and sort companies based on selected filters
//   const getFilteredAndSortedCompanies = () => {
//     let filtered = companies.filter((company) => {
//       // Category filter - exact same logic as mobile app
//       if (
//         selectedCategory !== "All" &&
//         company.categorie?.name !== selectedCategory
//       ) {
//         return false;
//       }
//       return true; // for other filters, we handle after filter()
//     });

//     // Sort based on selected filter - exact same logic as mobile app
//     filtered = filtered.sort((a, b) => {
//       switch (selectedFilter) {
//         case "toprated":
//           const avgA = getAverageNote(a.reviews);
//           const avgB = getAverageNote(b.reviews);
//           return avgB - avgA;
//         case "recentlyjoined":
//           return new Date(b.created_at) - new Date(a.created_at);
//         case "nearby":
//           if (!userLocation) return 0;
//           const distA = haversineDistance(userLocation, {
//             latitude: a.latitude,
//             longitude: a.longitude,
//           });
//           const distB = haversineDistance(userLocation, {
//             latitude: b.latitude,
//             longitude: b.longitude,
//           });
//           return distA - distB;
//         default:
//           return 0;
//       }
//     });

//     // Limit to 3 for nearby filter - exact same logic as mobile app
//     if (selectedFilter === "nearby") {
//       filtered = filtered.slice(0, 3);
//     }

//     return filtered;
//   };

//   if (loading) {
//     return (
//       <div className="text-center py-5">
//         <div className="spinner-border text-primary" role="status">
//           <span className="visually-hidden">Loading...</span>
//         </div>
//         <p className="mt-2 text-muted">Loading services...</p>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="text-center py-5">
//         <p className="text-danger">Error: {error}</p>
//         <button
//           onClick={fetchCategoriesAndCompanies}
//           className="btn btn-primary mt-2"
//         >
//           Retry
//         </button>
//       </div>
//     );
//   }

//   const filteredCompanies = getFilteredAndSortedCompanies();

//   if (filteredCompanies.length === 0) {
//     return (
//       <div className="text-center py-5">
//         <p className="text-muted">No services available</p>
//       </div>
//     );
//   }

//   const content = filteredCompanies.map((company) => {
//     const averageRating = getAverageNote(company.reviews);

//     return (
//       <div className="item" key={company.id}>
//         <div
//           className="feat_property"
//           style={{ height: "420px", display: "flex", flexDirection: "column" }}
//         >
//           <div className="thumb" style={{ height: "220px", flexShrink: 0 }}>
//             <Image
//               width={343}
//               height={220}
//               className="img-whp w-100 h-100 cover"
//               src={
//                 company.profilePicture ||
//                 company.media?.[0]?.url ||
//                 "/placeholder.svg?height=220&width=343"
//               }
//               alt={company.name}
//               style={{ objectFit: "cover" }}
//               onError={(e) => {
//                 e.currentTarget.src = "/placeholder.svg?height=220&width=343";
//               }}
//             />
//             <div className="thmb_cntnt">
//               <ul className="tag mb0">
//                 <li
//                   className="list-inline-item"
//                   style={{ width: "100%", padding: "0 10px" }}
//                 >
//                   <a href="#" className="text-capitalize">
//                     {company.categorie?.name || "Service"}
//                   </a>
//                 </li>
//               </ul>
//               <ul className="icon mb0">
//                 <li className="list-inline-item">
//                   <a
//                     href="#"
//                     onClick={(e) => {
//                       e.preventDefault();
//                       toggleFavorite(company.id);
//                     }}
//                   >
//                     <span
//                       className={
//                         favorites.includes(company.id)
//                           ? "flaticon-heart text-danger"
//                           : "flaticon-heart"
//                       }
//                     ></span>
//                   </a>
//                 </li>
//               </ul>
//             </div>
//           </div>
//           <div
//             className="details"
//             style={{
//               flex: 1,
//               display: "flex",
//               flexDirection: "column",
//               height: "200px",
//             }}
//           >
//             <div
//               className="tc_content"
//               style={{
//                 flex: 1,
//                 display: "flex",
//                 flexDirection: "column",
//                 padding: "15px",
//               }}
//             >
//               <h4
//                 style={{
//                   fontSize: "16px",
//                   lineHeight: "1.3",
//                   marginBottom: "8px",
//                   height: "42px",
//                   overflow: "hidden",
//                   display: "-webkit-box",
//                   WebkitLineClamp: 2,
//                   WebkitBoxOrient: "vertical",
//                 }}
//               >
//                 <a
//                   href="#"
//                   onClick={(e) => {
//                     e.preventDefault();
//                     handleViewCompany(company);
//                   }}
//                   style={{ textDecoration: "none", color: "inherit" }}
//                 >
//                   {company.name}
//                 </a>
//               </h4>

//               <p
//                 style={{
//                   fontSize: "13px",
//                   marginBottom: "8px",
//                   height: "32px",
//                   overflow: "hidden",
//                   display: "-webkit-box",
//                   WebkitLineClamp: 2,
//                   WebkitBoxOrient: "vertical",
//                   color: "#666",
//                 }}
//               >
//                 <span className="flaticon-placeholder"></span>
//                 {company.address || "Location not specified"}
//               </p>

//               {/* Star Rating Display - Fixed height */}
//               <div
//                 className="d-flex align-items-center mb-2"
//                 style={{ height: "24px" }}
//               >
//                 {Array(5)
//                   .fill()
//                   .map((_, i) => (
//                     <span
//                       key={i}
//                       className={`${
//                         i < Math.round(averageRating)
//                           ? "text-warning"
//                           : "text-muted"
//                       }`}
//                       style={{ fontSize: "14px" }}
//                     >
//                       ★
//                     </span>
//                   ))}
//                 <span className="ms-2 text-muted" style={{ fontSize: "11px" }}>
//                   ({averageRating.toFixed(1)}) - {company.reviews?.length || 0}
//                 </span>
//               </div>

//               {/* Action buttons - Fixed at bottom */}
//               <div
//                 className="border-top pt-2 mt-auto"
//                 style={{ height: "40px" }}
//               >
//                 <div className="d-flex justify-content-between align-items-center h-100">
//                   <button
//                     className="btn btn-sm btn-link text-decoration-none d-flex align-items-center p-0"
//                     onClick={() => handleViewCompany(company)}
//                     style={{ color: "#666", fontSize: "11px" }}
//                   >
//                     <span
//                       className="flaticon-eye me-1"
//                       style={{ fontSize: "12px" }}
//                     ></span>
//                     View
//                   </button>
//                   <button
//                     className={`btn btn-sm btn-link text-decoration-none d-flex align-items-center p-0`}
//                     onClick={() => toggleFavorite(company.id)}
//                     style={{
//                       color: favorites.includes(company.id) ? "red" : "#666",
//                       fontSize: "11px",
//                     }}
//                   >
//                     <span
//                       className="flaticon-heart me-1"
//                       style={{ fontSize: "12px" }}
//                     ></span>
//                     Favorites
//                   </button>
//                   <Link
//                     href={`/company-location/${company.id}`}
//                     className="btn btn-sm btn-link text-decoration-none d-flex align-items-center p-0"
//                     style={{ color: "#666", fontSize: "11px" }}
//                   >
//                     <span
//                       className="flaticon-placeholder me-1"
//                       style={{ fontSize: "12px" }}
//                     ></span>
//                     Map
//                   </Link>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   });

//   return (
//     <>
//       <Slider {...settings} arrows={false}>
//         {content}
//       </Slider>
//     </>
//   );
// };

// export default FeaturedProperties;
