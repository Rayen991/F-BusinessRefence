// import Team from "../agent-view/agent-v2/Team";
// import Comments from "../blog-details/Comments";
// import Ratings from "../blog-details/Ratings";
// import ReviewBox from "../blog-details/ReviewBox";
// import DescriptionsText from "./DescriptionsText";
// import Listings from "./Listings";

// const TabDetailsContent = () => {
//   return (
//     <>
//       <ul className="nav nav-tabs" id="myTab" role="tablist">
//         <li className="nav-item">
//           <a
//             className="nav-link active"
//             data-bs-toggle="tab"
//             href="#description"
//             role="tab"
//             aria-controls="description"
//             aria-selected="true"
//           >
//             Description
//           </a>
//         </li>
//         {/* End Description tab */}

//         <li className="nav-item">
//           <a
//             className="nav-link"
//             data-bs-toggle="tab"
//             href="#listing"
//             role="tab"
//             aria-controls="listing"
//             aria-selected="false"
//           >
//             Gallery
//           </a>
//         </li>
//         {/* End Listing tab */}

//         <li className="nav-item">
//           <a
//             className="nav-link"
//             data-bs-toggle="tab"
//             href="#agetns"
//             role="tab"
//             aria-controls="listing"
//             aria-selected="false"
//           >
//             Team
//           </a>
//         </li>
//         {/* End Listing tab */}

//         <li className="nav-item">
//           <a
//             className="nav-link"
//             data-bs-toggle="tab"
//             href="#review"
//             role="tab"
//             aria-controls="review"
//             aria-selected="false"
//           >
//             Reviews
//           </a>
//         </li>
//         {/* End Reviews tab */}
//       </ul>
//       {/* End .nav nav-tabs */}

//       <div className="tab-content" id="myTabContent2">
//         <div
//           className="tab-pane fade show active"
//           id="description"
//           role="tabpanel"
//         >
//           <div className="product_single_content">
//             <div className="mbp_pagination_comments">
//               <div className="mbp_first media">
//                 <div className="media-body agent-desc">
//                   <DescriptionsText />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//         {/* End Description details content*/}

//         <div
//           className="tab-pane fade row pl15 pl0-1199 pr15 pr0-1199"
//           id="listing"
//           role="tabpanel"
//         >
//           <Listings />
//         </div>
//         {/* End Listing details content*/}

//         <div
//           className="tab-pane fade row pl15 pl0-1199 pr15 pr0-1199"
//           id="agetns"
//           role="tabpanel"
//         >
//           <div className="row  mt30">
//             <Team />
//           </div>
//         </div>
//         {/* End Listing details content*/}

//         <div className="tab-pane fade" id="review" role="tabpanel">
//           <div className="product_single_content">
//             <div className="mbp_pagination_comments">
//               <div className="total_review">
//                 <h4>896 Reviews</h4>
//                 <ul className="review_star_list mb0 pl10">
//                   <Ratings />
//                 </ul>
//                 <a className="tr_outoff pl10" href="#">
//                   ( 4.5 out of 5 )
//                 </a>
//                 <a className="write_review float-end fn-xsd" href="#">
//                   Write a Review
//                 </a>
//               </div>
//               {/* End .total_review */}
//               <Comments />
//               <div className="custom_hr"></div>

//               <div className="mbp_comment_form style2">
//                 <h4>Write a Review</h4>
//                 <ul className="review_star">
//                   <li className="list-inline-item">
//                     <span className="sspd_review">
//                       <ul>
//                         <Ratings />
//                       </ul>
//                     </span>
//                   </li>
//                   <li className="list-inline-item pr15">
//                     <p>Your Rating & Review</p>
//                   </li>
//                 </ul>
//                 <ReviewBox />
//               </div>
//             </div>
//           </div>
//         </div>
//         {/* End Reviews details content*/}
//       </div>
//       {/* End tab-content */}
//     </>
//   );
// };

// export default TabDetailsContent;
"use client";

import { useState } from "react";
import Team from "../../components/agent-view/agent-v2/Team";
import Comments from "../../components/blog-details/Comments";
import Ratings from "../../components/blog-details/Ratings";
import ReviewBox from "../../components/blog-details/ReviewBox";
import DescriptionsText from "./DescriptionsText";
import Listings from "./Listings";

const TabDetailsContent = ({ company, hasTeam, refreshCompany }) => {
  const [activeTab, setActiveTab] = useState("description");

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
  };

  const calculateAverageRating = (reviews) => {
    if (!reviews || reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, review) => acc + (review.rating || 0), 0);
    return (sum / reviews.length).toFixed(1);
  };

  return (
    <>
      <ul className="nav nav-tabs" id="myTab" role="tablist">
        <li className="nav-item">
          <a
            className={`nav-link ${
              activeTab === "description" ? "active" : ""
            }`}
            onClick={() => handleTabClick("description")}
            href="#description"
            role="tab"
            aria-controls="description"
            aria-selected={activeTab === "description"}
            style={{ cursor: "pointer" }}
          >
            Description
          </a>
        </li>
        <li className="nav-item">
          <a
            className={`nav-link ${activeTab === "listing" ? "active" : ""}`}
            onClick={() => handleTabClick("listing")}
            href="#listing"
            role="tab"
            aria-controls="listing"
            aria-selected={activeTab === "listing"}
            style={{ cursor: "pointer" }}
          >
            Gallery
          </a>
        </li>
        {hasTeam && (
          <li className="nav-item">
            <a
              className={`nav-link ${activeTab === "agents" ? "active" : ""}`}
              onClick={() => handleTabClick("agents")}
              href="#agents"
              role="tab"
              aria-controls="agents"
              aria-selected={activeTab === "agents"}
              style={{ cursor: "pointer" }}
            >
              Team
            </a>
          </li>
        )}
        <li className="nav-item">
          <a
            className={`nav-link ${activeTab === "review" ? "active" : ""}`}
            onClick={() => handleTabClick("review")}
            href="#review"
            role="tab"
            aria-controls="review"
            aria-selected={activeTab === "review"}
            style={{ cursor: "pointer" }}
          >
            Reviews
          </a>
        </li>
      </ul>

      <div className="tab-content" id="myTabContent2">
        {/* Description Tab */}
        <div
          className={`tab-pane fade ${
            activeTab === "description" ? "show active" : ""
          }`}
          id="description"
          role="tabpanel"
        >
          <div className="product_single_content">
            <div className="mbp_pagination_comments">
              <div className="mbp_first media">
                <div className="media-body agent-desc">
                  <DescriptionsText company={company} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Gallery Tab */}
        <div
          className={`tab-pane fade row pl15 pl0-1199 pr15 pr0-1199 ${
            activeTab === "listing" ? "show active" : ""
          }`}
          id="listing"
          role="tabpanel"
        >
          <Listings company={company} />
        </div>

        {/* Team Tab */}
        {hasTeam && (
          <div
            className={`tab-pane fade row pl15 pl0-1199 pr15 pr0-1199 ${
              activeTab === "agents" ? "show active" : ""
            }`}
            id="agents"
            role="tabpanel"
          >
            <div className="row mt30">
              <Team company={company} />
            </div>
          </div>
        )}

        {/* Reviews Tab */}
        <div
          className={`tab-pane fade ${
            activeTab === "review" ? "show active" : ""
          }`}
          id="review"
          role="tabpanel"
        >
          <div className="product_single_content">
            <div className="mbp_pagination_comments">
              <div className="total_review">
                <h4>{company.reviews?.length || 0} Reviews</h4>
                <ul className="review_star_list mb0 pl10">
                  <Ratings
                    stars={Math.round(calculateAverageRating(company.reviews))}
                  />
                </ul>
                <a className="tr_outoff pl10" href="#">
                  ( {calculateAverageRating(company.reviews)} out of 5 )
                </a>
                <a className="write_review float-end fn-xsd" href="#">
                  Write a Review
                </a>
              </div>
              <Comments reviews={company.reviews} />
              <div className="custom_hr"></div>
              <div className="mbp_comment_form style2">
                <h4>Write a Review</h4>
                <ul className="review_star">
                  <li className="list-inline-item">
                    <span className="sspd_review">
                      <ul>
                        <Ratings stars={5} />
                      </ul>
                    </span>
                  </li>
                  <li className="list-inline-item pr15">
                    <p>Your Rating & Review</p>
                  </li>
                </ul>
                <ReviewBox
                  companyId={company.id}
                  onReviewSubmit={refreshCompany}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TabDetailsContent;
