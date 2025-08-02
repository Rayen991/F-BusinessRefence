"use client";
import Slider from "react-slick";
import { useRouter } from "next/navigation";
import Link from "next/link";
const WhyChoose = ({ style = "" }) => {
  const router = useRouter();

  const settings = {
    dots: true,
    arrows: false,
    slidesToShow: 4,
    slidesToScroll: 4,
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
  const whyCooseContent = [
    {
      id: 1,
      icon: "flaticon-high-five",
      title: "Shipping",
      // descriptions: `Aliquam dictum elit vitae mauris facilisis at dictum urna
      // dignissim donec vel lectus vel felis.`,
    },
    {
      id: 2,
      icon: "flaticon-home-1",
      title: "Shopping",
      // descriptions: `Aliquam dictum elit vitae mauris facilisis at dictum urna
      // dignissim donec vel lectus vel felis.`,
    },
    {
      id: 3,
      icon: "flaticon-profit",
      title: "Finance",
      // descriptions: `Aliquam dictum elit vitae mauris facilisis at dictum urna
      // dignissim donec vel lectus vel felis.`,
    },
    {
      id: 4,
      icon: "flaticon-high-five",
      title: "Shipping",
      // descriptions: `Aliquam dictum elit vitae mauris facilisis at dictum urna
      // dignissim donec vel lectus vel felis.`,
    },
    {
      id: 5,
      icon: "flaticon-home-1",
      title: "Shopping",
      // descriptions: `Aliquam dictum elit vitae mauris facilisis at dictum urna
      // dignissim donec vel lectus vel felis.`,
    },
    {
      id: 6,
      icon: "flaticon-profit",
      title: "Finance",
      // descriptions: `Aliquam dictum elit vitae mauris facilisis at dictum urna
      // dignissim donec vel lectus vel felis.`,
    },
    {
      id: 7,
      icon: "flaticon-high-five",
      title: "Shipping",
      // descriptions: `Aliquam dictum elit vitae mauris facilisis at dictum urna
      // dignissim donec vel lectus vel felis.`,
    },
    {
      id: 8,
      icon: "flaticon-home-1",
      title: "Shopping",
      // descriptions: `Aliquam dictum elit vitae mauris facilisis at dictum urna
      // dignissim donec vel lectus vel felis.`,
    },
    {
      id: 9,
      icon: "flaticon-profit",
      title: "Finance",
      // descriptions: `Aliquam dictum elit vitae mauris facilisis at dictum urna
      // dignissim donec vel lectus vel felis.`,
    },
    {
      id: 10,
      icon: "flaticon-high-five",
      title: "Shipping",
      // descriptions: `Aliquam dictum elit vitae mauris facilisis at dictum urna
      // dignissim donec vel lectus vel felis.`,
    },
    {
      id: 11,
      icon: "flaticon-home-1",
      title: "Shopping",
      // descriptions: `Aliquam dictum elit vitae mauris facilisis at dictum urna
      // dignissim donec vel lectus vel felis.`,
    },
    {
      id: 12,
      icon: "flaticon-profit",
      title: "Finance",
      // descriptions: `Aliquam dictum elit vitae mauris facilisis at dictum urna
      // dignissim donec vel lectus vel felis.`,
    },
    {
      id: 13,
      icon: "flaticon-high-five",
      title: "Shipping",
      // descriptions: `Aliquam dictum elit vitae mauris facilisis at dictum urna
      // dignissim donec vel lectus vel felis.`,
    },
    {
      id: 14,
      icon: "flaticon-home-1",
      title: "Shopping",
      // descriptions: `Aliquam dictum elit vitae mauris facilisis at dictum urna
      // dignissim donec vel lectus vel felis.`,
    },
    {
      id: 15,
      icon: "flaticon-profit",
      title: "Finance",
      // descriptions: `Aliquam dictum elit vitae mauris facilisis at dictum urna
      // dignissim donec vel lectus vel felis.`,
    },
  ];

  let content = whyCooseContent?.slice(0, 15)?.map((item) => (
    <Link
      href="/listing-map-v1"
      className="col-md-4 col-lg-4 col-xl-4 px-2"
      key={item.id}
    >
      <div
        className={`why_chose_us ${style}`}
        style={{
          height: "100%", // Make all cards same height
          width: "95%",
          padding: "30px", // Increased internal padding
          marginBottom: "20px", // Added bottom margin
        }}
      >
        <div className="icon">
          <span className={item.icon}></span>
        </div>
        <div className="details">
          <h4>{item.title}</h4>
          <p>{item.descriptions}</p>
        </div>
      </div>
    </Link>
  ));

  return (
    // <>
    //   {whyCooseContent.map((item) => (
    //     <div className="col-md-6 col-lg-4 col-xl-4" key={item.id}>
    //       <div className={`why_chose_us ${style}`}>
    //         <div className="icon">
    //           <span className={item.icon}></span>
    //         </div>
    //         <div className="details">
    //           <h4>{item.title}</h4>
    //           <p>{item.descriptions}</p>
    //         </div>
    //       </div>
    //     </div>
    //   ))}
    // </>
    <>
      <Slider {...settings} arrows={false}>
        {content}
      </Slider>
    </>
  );
};

export default WhyChoose;

// "use client";

// import { useState, useEffect } from "react";
// import Slider from "react-slick";
// import { useRouter } from "next/navigation";
// import Link from "next/link";
// import { supabase } from "@/lib/supabase";

// const WhyChoose = ({ style = "" }) => {
//   const router = useRouter();
//   const [categories, setCategories] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   const settings = {
//     dots: true,
//     arrows: false,
//     slidesToShow: 4,
//     slidesToScroll: 4,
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

//   const fetchCategoriesAndCompanies = async () => {
//     try {
//       setLoading(true);
//       setError(null);

//       // 1. Fetch categories from Supabase
//       const { data: categoriesData, error: catError } = await supabase
//         .from("categorie")
//         .select("*");

//       if (catError) throw catError;

//       // 2. Fetch companies with their categories
//       const { data: companiesData, error: compError } = await supabase
//         .from("company")
//         .select("id, categorie(id, name)");

//       if (compError) throw compError;

//       // 3. Filter companies to get only active ones (is_company = true)
//       const companiesWithProfile = await Promise.all(
//         companiesData.map(async (company) => {
//           const { data: profiles } = await supabase
//             .from("profiles")
//             .select("picture, is_company")
//             .eq("company_id", company.id)
//             .limit(1);

//           const isCompany = profiles.length > 0 && profiles[0].is_company;
//           return { ...company, is_company: isCompany };
//         })
//       );

//       const activeCompanies = companiesWithProfile.filter((c) => c.is_company);

//       // 4. Build category count map
//       const categoryCountMap = activeCompanies.reduce((acc, comp) => {
//         const catId = comp.categorie.id;
//         acc[catId] = (acc[catId] || 0) + 1;
//         return acc;
//       }, {});

//       // 5. Format categories with counts
//       const formattedCategories = categoriesData.map((cat) => ({
//         key: cat.id.toString(),
//         value: cat.name,
//         image: cat.icon_url || "/placeholder.svg?height=80&width=80",
//         count: categoryCountMap[cat.id] || 0,
//         id: cat.id,
//       }));

//       // 6. Sort by count descending
//       formattedCategories.sort((a, b) => b.count - a.count);

//       // 7. Filter out categories with 0 companies (optional)
//       const categoriesWithCompanies = formattedCategories.filter(
//         (cat) => cat.count > 0
//       );

//       setCategories(categoriesWithCompanies);
//     } catch (error) {
//       console.error("Error fetching categories:", error);
//       setError(error.message || "Failed to fetch categories");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchCategoriesAndCompanies();
//   }, []);

//   const handleCategoryPress = (categoryName, categoryId) => {
//     router.push(
//       `/categories/${categoryId}?name=${encodeURIComponent(categoryName)}`
//     );
//   };

//   if (loading) {
//     return (
//       <div className="text-center py-8">
//         <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
//         <p className="mt-2 text-gray-600">Loading categories...</p>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="text-center py-8">
//         <p className="text-red-600">Error: {error}</p>
//         <button
//           onClick={fetchCategoriesAndCompanies}
//           className="mt-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
//         >
//           Retry
//         </button>
//       </div>
//     );
//   }

//   if (categories.length === 0) {
//     return (
//       <div className="text-center py-8">
//         <p className="text-gray-600">No categories available</p>
//       </div>
//     );
//   }

//   const content = categories?.slice(0, 15)?.map((item) => (
//     <div
//       className="col-md-4 col-lg-4 col-xl-4 px-2"
//       key={item.key}
//       onClick={() => handleCategoryPress(item.value, item.key)}
//       style={{ cursor: "pointer" }}
//     >
//       <div
//         className={`why_chose_us ${style}`}
//         style={{
//           height: "100%",
//           width: "95%",
//           padding: "30px",
//           marginBottom: "20px",
//           transition: "transform 0.2s ease-in-out",
//         }}
//         onMouseEnter={(e) => {
//           e.currentTarget.style.transform = "translateY(-5px)";
//         }}
//         onMouseLeave={(e) => {
//           e.currentTarget.style.transform = "translateY(0)";
//         }}
//       >
//         <div
//           style={{
//             display: "flex",
//             justifyContent: "center",
//             alignItems: "center",
//             height: "100%",
//             width: "100%",
//           }}
//         >
//           {item.image && item.image.endsWith(".svg") ? (
//             <img
//               src={item.image || "/placeholder.svg"}
//               alt={item.value}
//               style={{ width: "60px", height: "60px", objectFit: "contain" }}
//               onError={(e) => {
//                 e.currentTarget.src = "/placeholder.svg?height=60&width=60";
//               }}
//             />
//           ) : (
//             <span className="flaticon-home-1"></span>
//           )}
//         </div>
//         <div className="details">
//           <h4 style={{ marginBottom: "10px" }}>
//             {item.value.replace(" / ", " /\n")}
//           </h4>
//           <p
//             style={{
//               color: "#666",
//               fontSize: "14px",
//               margin: "0",
//             }}
//           >
//             {item.count} {item.count === 1 ? "company" : "companies"}
//           </p>
//         </div>
//       </div>
//     </div>
//   ));

//   return (
//     <div>
//       {/* <div
//         style={{
//           marginBottom: "20px",
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//         }}
//       >
//         <h3 style={{ margin: "0", fontSize: "24px", fontWeight: "bold" }}>
//           Categories
//         </h3>
//         <Link
//           href="/categories"
//           style={{ color: "#007bff", textDecoration: "none" }}
//         >
//           View All
//         </Link>
//       </div> */}
//       <Slider {...settings} arrows={false}>
//         {content}
//       </Slider>
//     </div>
//   );
// };

// export default WhyChoose;
