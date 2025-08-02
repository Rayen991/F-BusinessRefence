// "use client";

// import Link from "next/link";
// import { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { addLength } from "../../../features/properties/propertiesSlice";
// import properties from "../../../data/properties";
// import Image from "next/image";

// const FeaturedItem = () => {
//   const {
//     keyword,
//     location,
//     status,
//     propertyType,
//     price,
//     bathrooms,
//     bedrooms,
//     garages,
//     yearBuilt,
//     area,
//     amenities,
//   } = useSelector((state) => state.properties);
//   const { statusType, featured, isGridOrList } = useSelector(
//     (state) => state.filter
//   );

//   const dispatch = useDispatch();

//   // keyword filter
//   const keywordHandler = (item) =>
//     item.title.toLowerCase().includes(keyword?.toLowerCase());

//   // location handler
//   const locationHandler = (item) => {
//     return item.location.toLowerCase().includes(location.toLowerCase());
//   };

//   // status handler
//   const statusHandler = (item) =>
//     item.type.toLowerCase().includes(status.toLowerCase());

//   // properties handler
//   const propertiesHandler = (item) =>
//     item.type.toLowerCase().includes(propertyType.toLowerCase());

//   // price handler
//   const priceHandler = (item) =>
//     item.price < price?.max && item.price > price?.min;

//   // bathroom handler
//   const bathroomHandler = (item) => {
//     if (bathrooms !== "") {
//       return item.itemDetails[1].number == bathrooms;
//     }
//     return true;
//   };

//   // bedroom handler
//   const bedroomHandler = (item) => {
//     if (bedrooms !== "") {
//       return item.itemDetails[0].number == bedrooms;
//     }
//     return true;
//   };

//   // garages handler
//   const garagesHandler = (item) =>
//     garages !== ""
//       ? item.garages?.toLowerCase().includes(garages.toLowerCase())
//       : true;

//   // built years handler
//   const builtYearsHandler = (item) =>
//     yearBuilt !== "" ? item?.built == yearBuilt : true;

//   // area handler
//   const areaHandler = (item) => {
//     if (area.min !== 0 && area.max !== 0) {
//       if (area.min !== "" && area.max !== "") {
//         return (
//           parseInt(item.itemDetails[2].number) > area.min &&
//           parseInt(item.itemDetails[2].number) < area.max
//         );
//       }
//     }
//     return true;
//   };

//   // advanced option handler
//   const advanceHandler = (item) => {
//     if (amenities.length !== 0) {
//       return amenities.find((item2) =>
//         item2.toLowerCase().includes(item.amenities.toLowerCase())
//       );
//     }
//     return true;
//   };

//   // status filter
//   const statusTypeHandler = (a, b) => {
//     if (statusType === "recent") {
//       return a.created_at + b.created_at;
//     } else if (statusType === "old") {
//       return a.created_at - b.created_at;
//     } else if (statusType === "all-status") {
//       return a.created_at + b.created_at;
//     }
//   };

//   // featured handler
//   const featuredHandler = (item) => {
//     if (featured !== "") {
//       if (featured === "featured-all") {
//         return item;
//       }
//       return item.featured === featured;
//     }
//     return true;
//   };

//   const upcomingEvents = [
//     {
//       id: 1,
//       agencyImage: "/images/agency/MEA.png",
//       agencyName: "MEA",
//       eventDate: "13/6/2024",
//       eventTime: "10:00 AM",
//       location: "Montreal Convention Center",
//       img: "/images/events/event1.jpg",
//       title: "Black Business Expo",
//       saleTag: ["Free"],
//       featured: true,
//     },
//     {
//       id: 2,
//       agencyImage: "/images/agency/MEA.png",
//       agencyName: "MEA",
//       eventDate: "20/6/2024",
//       eventTime: "11:00 AM",
//       location: "Toronto Exhibition Center",
//       img: "/images/events/event2.jpg",
//       title: "Tech Innovation Summit",
//       saleTag: ["Free"],
//       featured: true,
//     },
//     {
//       id: 3,
//       agencyImage: "/images/agency/MEA.png",
//       agencyName: "MEA",
//       eventDate: "27/6/2024",
//       eventTime: "12:00 PM",
//       location: "Vancouver Trade Fair",
//       img: "/images/events/event3.jpg",
//       title: "Real Estate Networking Event",
//       saleTag: ["Free"],
//       featured: true,
//     },
//     {
//       id: 4,
//       agencyImage: "/images/agency/MEA.png",
//       agencyName: "MEA",
//       eventDate: "04/7/2024",
//       eventTime: "1:00 PM",
//       location: "Calgary Business Hub",
//       img: "/images/events/event4.jpg",
//       title: "Sustainable Living Expo",
//       saleTag: ["Free"],
//       featured: true,
//     },
//     {
//       id: 5,
//       agencyImage: "/images/agency/MEA.png",
//       agencyName: "MEA",
//       eventDate: "11/7/2024",
//       eventTime: "2:00 PM",
//       location: "Ottawa Conference Center",
//       img: "/images/events/event5.jpg",
//       title: "Health and Wellness Fair",
//       saleTag: ["Free"],
//       featured: true,
//     },
//     {
//       id: 6,
//       agencyImage: "/images/agency/MEA.png",
//       agencyName: "MEA",
//       eventDate: "18/7/2024",
//       eventTime: "3:00 PM",
//       location: "Quebec City Expo Center",
//       img: "/images/events/event6.jpg",
//       title: "Cultural Heritage Festival",
//       saleTag: ["Free"],
//       featured: true,
//     },
//     {
//       id: 7,
//       agencyImage: "/images/agency/MEA.png",
//       agencyName: "MEA",
//       eventDate: "25/7/2024",
//       eventTime: "4:00 PM",
//       location: "Halifax Trade Center",
//       img: "/images/events/event7.jpg",
//       title: "Education and Career Fair",
//       saleTag: ["Free"],
//       featured: true,
//     },
//     {
//       id: 8,
//       agencyImage: "/images/agency/MEA.png",
//       agencyName: "MEA",
//       eventDate: "01/8/2024",
//       eventTime: "5:00 PM",
//       location: "Victoria Convention Hall",
//       img: "/images/events/event8.jpg",
//       title: "Art and Design Showcase",
//       saleTag: ["Free"],
//       featured: true,
//     },
//   ];

//   // status handler
//   let content = upcomingEvents
//     ?.slice(0, 8)
//     ?.filter(keywordHandler)
//     ?.filter(locationHandler)
//     ?.filter(statusHandler)
//     ?.filter(propertiesHandler)
//     ?.filter(priceHandler)
//     ?.filter(bathroomHandler)
//     ?.filter(bedroomHandler)
//     ?.filter(garagesHandler)
//     ?.filter(builtYearsHandler)
//     ?.filter(areaHandler)
//     ?.filter(advanceHandler)
//     ?.sort(statusTypeHandler)
//     ?.filter(featuredHandler)
//     .map((item) => (
//       <div className="col-md-6 col-lg-6" key={item.id}>
//         <div className="properti_city home6">
//           <div className="thumb">
//             <Image
//               width={364}
//               height={370}
//               className="img-whp w-100  cover"
//               src={item.img}
//               alt="fp1.jpg"
//             />
//             <div className="thmb_cntnt">
//               <ul className="tag mb0">
//                 {item.saleTag.map((val, i) => (
//                   <li className="list-inline-item" key={i}>
//                     <a href="#">{val}</a>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </div>
//           <div className="overlay">
//             <div className="details">
//               <Link
//                 href={`/listing-details-v1/${item.id}`}
//                 className="fp_price"
//               >
//                 ${item.price}
//                 <small>/mo</small>
//               </Link>
//               <h4>
//                 <Link href={`/listing-details-v2/${item.id}`}>
//                   {item.title}
//                 </Link>
//               </h4>
//               <ul className="prop_details mb0">
//                 {item.itemDetails.map((val, i) => (
//                   <li className="list-inline-item" key={i}>
//                     <a href="#">
//                       {val.name}: {val.number}
//                     </a>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </div>
//         </div>
//       </div>
//     ));

//   // add length of filter items
//   useEffect(() => {
//     dispatch(addLength(content.length));
//   }, [dispatch, content]);

//   return <>{content}</>;
// };

// export default FeaturedItem;

"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { addLength } from "../../../features/properties/propertiesSlice";
import Image from "next/image";

const FeaturedItem = () => {
  const dispatch = useDispatch();

  const upcomingEvents = [
    {
      id: 1,
      agencyImage: "/assets/images/agency/MEA.png",
      agencyName: "MEA",
      eventDate: "13/6/2024",
      eventTime: "10:00 AM",
      location: "Montreal Convention Center",
      img: "/assets/images/property/content-creation.png",
      title: "Black Business Expo",
      saleTag: ["Free"],
      featured: true,
    },
    {
      id: 2,
      agencyImage: "/assets/images/agency/MEA.png",
      agencyName: "MEA",
      eventDate: "20/6/2024",
      eventTime: "11:00 AM",
      location: "Toronto Exhibition Center",
      img: "/assets/images/property/branding.png",
      title: "Tech Innovation Summit",
      saleTag: ["Free"],
      featured: true,
    },
    {
      id: 3,
      agencyImage: "/assets/images/agency/MEA.png",
      agencyName: "MEA",
      eventDate: "27/6/2024",
      eventTime: "12:00 PM",
      location: "Vancouver Trade Fair",
      img: "/assets/images/property/campaigns.png",
      title: "Real Estate Networking Event",
      saleTag: ["Free"],
      featured: true,
    },
    {
      id: 4,
      agencyImage: "/assets/images/agency/MEA.png",
      agencyName: "MEA",
      eventDate: "04/7/2024",
      eventTime: "1:00 PM",
      location: "Calgary Business Hub",
      img: "/assets/images/property/content-creation.png",
      title: "Sustainable Living Expo",
      saleTag: ["Free"],
      featured: true,
    },
    {
      id: 5,
      agencyImage: "/assets/images/agency/MEA.png",
      agencyName: "MEA",
      eventDate: "11/7/2024",
      eventTime: "2:00 PM",
      location: "Ottawa Conference Center",
      img: "/assets/images/property/management.png",
      title: "Health and Wellness Fair",
      saleTag: ["Free"],
      featured: true,
    },
    {
      id: 6,
      agencyImage: "/assets/images/agency/MEA.png",
      agencyName: "MEA",
      eventDate: "18/7/2024",
      eventTime: "3:00 PM",
      location: "Quebec City Expo Center",
      img: "/assets/images/property/networking.png",
      title: "Cultural Heritage Festival",
      saleTag: ["Free"],
      featured: true,
    },
    {
      id: 7,
      agencyImage: "/assets/images/agency/MEA.png",
      agencyName: "MEA",
      eventDate: "25/7/2024",
      eventTime: "4:00 PM",
      location: "Halifax Trade Center",
      img: "/assets/images/property/agency.png",
      title: "Education and Career Fair",
      saleTag: ["Free"],
      featured: true,
    },
    {
      id: 8,
      agencyImage: "/assets/images/agency/MEA.png",
      agencyName: "MEA",
      eventDate: "01/8/2024",
      eventTime: "5:00 PM",
      location: "Victoria Convention Hall",
      img: "/assets/images/property/workshop.png",
      title: "Art and Design Showcase",
      saleTag: ["Free"],
      featured: true,
    },
  ];

  const content = upcomingEvents
    .filter((item) => item.featured)
    .slice(0, 9)
    .map((item) => (
      <div className="col-md-6 col-lg-6" key={item.id}>
        <div className="properti_city home6">
          <div className="thumb">
            <Image
              width={364}
              height={370}
              className="img-whp w-100 cover"
              src={item.img}
              alt={item.title}
            />
            <div className="thmb_cntnt">
              <ul className="tag mb0">
                {item.saleTag.map((val, i) => (
                  <li className="list-inline-item" key={i}>
                    <a href="#">{val}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="overlay">
            <div className="details">
              <h4>
                <Link href={`/blog-details/${item.id}`}>{item.title}</Link>
              </h4>
              <ul
                className="event-details-list mb-1 text-white"
                style={{ listStyle: "none", padding: 0 }}
              >
                <li className="d-flex align-items-center mb-1 text-white">
                  <span className="me-2 text-white">
                    <i className="flaticon-calendar text-white"></i>
                  </span>
                  {item.eventDate} - {item.eventTime}
                </li>
                {/* <li className="d-flex align-items-center mb-1 text-white">
                  <span className="me-2 text-white">
                    <i className="flaticon-clock text-white"></i>
                  </span>
                  {item.eventTime}
                </li> */}
                <li className="d-flex align-items-center mb-1 text-white">
                  <span className="me-2 text-white">
                    <i className="flaticon-pin text-white"></i>
                  </span>
                  {item.location}
                </li>
              </ul>
              {/* <div className="agency d-flex align-items-center mt-2">
                <Image
                  src={item.agencyImage}
                  alt="agency logo"
                  width={140}
                  height={10}
                  className="me-2"
                  style={{
                    borderRadius: "50%",
                    objectFit: "cover",
                  }}
                />
                <span>{item.agencyName}</span>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    ));

  useEffect(() => {
    dispatch(addLength(content.length));
  }, [dispatch, content]);

  return <>{content}</>;
};

export default FeaturedItem;

// "use client";

// import Link from "next/link";
// import { useEffect, useState } from "react";
// import { useDispatch } from "react-redux";
// import { addLength } from "../../../features/properties/propertiesSlice";
// import Image from "next/image";
// import { supabase } from "@/lib/supabase";

// const FeaturedItem = ({ selectedCompany = "All" }) => {
//   const dispatch = useDispatch();
//   const [eventsList, setEventsList] = useState([]);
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

//   const formatDate = (dateString) => {
//     if (!dateString) return "";
//     const date = new Date(dateString);
//     return date.toLocaleDateString("en-US", {
//       year: "numeric",
//       month: "2-digit",
//       day: "2-digit",
//     });
//   };

//   const fetchEvents = async () => {
//     try {
//       setLoading(true);
//       const { data: eventsData, error: eventError } = await supabase
//         .from("event")
//         .select(
//           `
//           id,
//           title, 
//           description, 
//           date, 
//           lieu, 
//           time, 
//           entreprise_id, 
//           company (
//             id,
//             name,
//             categorie (
//               id,
//               name
//             )
//           ),
//           event_type,
//           event_link_url, 
//           image_url
//         `
//         )
//         .order("date", { ascending: true });

//       if (eventError) {
//         console.error("Error loading events:", eventError.message);
//         setError("Failed to load events");
//         return;
//       }

//       console.log("events==", eventsData);
//       setEventsList(eventsData || []);
//     } catch (error) {
//       console.error("Unexpected error:", error);
//       setError("An unexpected error occurred");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchEvents();
//   }, []);

//   // Filter events based on selected company
//   const filteredEvents =
//     selectedCompany !== "All"
//       ? eventsList.filter((event) => event.company?.name === selectedCompany)
//       : eventsList;

//   // Filter upcoming events (future dates)
//   const upcomingEvents = filteredEvents.filter((event) => {
//     const eventDate = new Date(event.date);
//     const today = new Date();
//     return eventDate >= today;
//   });

//   const content = upcomingEvents.slice(0, 9).map((item) => (
//     <div className="col-md-6 col-lg-6" key={item.id}>
//       <div className="properti_city home6">
//         <div className="thumb">
//           <Image
//             width={364}
//             height={370}
//             className="img-whp w-100 cover"
//             src={
//               item.image_url ||
//               "/placeholder.svg?height=370&width=364&query=event"
//             }
//             alt={item.title}
//           />
//           <div className="thmb_cntnt">
//             <ul className="tag mb0">
//               <li className="list-inline-item">
//                 <a href="#">{item.event_type || "Free"}</a>
//               </li>
//             </ul>
//           </div>
//         </div>
//         <div className="overlay">
//           <div className="details">
//             <h4>
//               <Link href={`/events/${item.id}`}>{item.title}</Link>
//             </h4>
//             <ul
//               className="event-details-list mb-1 text-white"
//               style={{ listStyle: "none", padding: 0 }}
//             >
//               <li className="d-flex align-items-center mb-1 text-white">
//                 <span className="me-2 text-white">
//                   <i className="flaticon-calendar text-white"></i>
//                 </span>
//                 {formatDate(item.date)} - {formatTimeTo12Hour(item.time)}
//               </li>
//               <li className="d-flex align-items-center mb-1 text-white">
//                 <span className="me-2 text-white">
//                   <i className="flaticon-pin text-white"></i>
//                 </span>
//                 {item.lieu} ({item.event_type})
//               </li>
//               {item.company && (
//                 <li className="d-flex align-items-center mb-1 text-white">
//                   <span className="me-2 text-white">
//                     <i className="flaticon-user text-white"></i>
//                   </span>
//                   {item.company.name}
//                 </li>
//               )}
//             </ul>
//           </div>
//         </div>
//       </div>
//     </div>
//   ));

//   useEffect(() => {
//     dispatch(addLength(content.length));
//   }, [dispatch, content.length]);

//   if (loading) {
//     return (
//       <div className="col-12">
//         <div className="text-center py-5">
//           <div className="spinner-border" role="status">
//             <span className="sr-only">Loading...</span>
//           </div>
//           <p className="mt-3">Loading events...</p>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="col-12">
//         <div className="text-center py-5">
//           <h4>Error Loading Events</h4>
//           <p>{error}</p>
//           <button className="btn btn-primary" onClick={fetchEvents}>
//             Try Again
//           </button>
//         </div>
//       </div>
//     );
//   }

//   if (content.length === 0) {
//     return (
//       <div className="col-12">
//         <div className="text-center py-5">
//           <h4>No Events Found</h4>
//           <p>There are no upcoming events matching your criteria.</p>
//         </div>
//       </div>
//     );
//   }

//   return <>{content}</>;
// };

// export default FeaturedItem;
