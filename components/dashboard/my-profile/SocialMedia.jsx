// const SocialMedia = () => {
//   return (
//     <div className="row">
//       <div className="col-lg-6 col-xl-6">
//         <div className="my_profile_setting_input form-group">
//           <label htmlFor="formGroupExampleSkype">Facebbok</label>
//           <input
//             type="text"
//             className="form-control"
//             id="formGroupExampleSkype"
//             placeholder="alitfn"
//           />
//         </div>
//       </div>
//       {/* End .col */}

//       <div className="col-lg-6 col-xl-6">
//         <div className="my_profile_setting_input form-group">
//           <label htmlFor="formGroupExampleWebsite">Instagram</label>
//           <input
//             type="text"
//             className="form-control"
//             id="formGroupExampleWebsite"
//             placeholder="creativelayers@gmail.com"
//           />
//         </div>
//       </div>
//       {/* End .col */}

//       <div className="col-lg-6 col-xl-6">
//         <div className="my_profile_setting_input form-group">
//           <label htmlFor="formGroupExampleFaceBook">linkedin </label>
//           <input
//             type="text"
//             className="form-control"
//             id="formGroupExampleFaceBook"
//           />
//         </div>
//       </div>
//       {/* End .col */}

//       <div className="col-lg-6 col-xl-6">
//         <div className="my_profile_setting_input form-group">
//           <label htmlFor="formGroupExampleTwitter">Twitter</label>
//           <input
//             type="text"
//             className="form-control"
//             id="formGroupExampleTwitter"
//           />
//         </div>
//       </div>
//       {/* End .col */}

//       <div className="col-lg-6 col-xl-6">
//         <div className="my_profile_setting_input form-group">
//           <label htmlFor="formGroupExampleLinkedin">Tiktok</label>
//           <input
//             type="text"
//             className="form-control"
//             id="formGroupExampleLinkedin"
//           />
//         </div>
//       </div>
//       {/* End .col */}

//       <div className="col-lg-6 col-xl-6">
//         <div className="my_profile_setting_input form-group">
//           <label htmlFor="formGroupExampleInstagram">YouTube</label>
//           <input
//             type="text"
//             className="form-control"
//             id="formGroupExampleInstagram"
//           />
//         </div>
//       </div>
//       {/* End .col */}

//       <div className="col-lg-6 col-xl-6">
//         <div className="my_profile_setting_input form-group">
//           <label htmlFor="formGroupExampleGooglePlus">Others</label>
//           <input
//             type="text"
//             className="form-control"
//             id="formGroupExampleGooglePlus"
//           />
//         </div>
//       </div>
//       {/* End .col */}

//       {/* <div className="col-lg-6 col-xl-6">
//         <div className="my_profile_setting_input form-group">
//           <label htmlFor="formGroupExampleYoutube">Youtube</label>
//           <input
//             type="text"
//             className="form-control"
//             id="formGroupExampleYoutube"
//           />
//         </div>
//       </div> */}
//       {/* End .col */}

//       {/* <div className="col-lg-6 col-xl-6">
//         <div className="my_profile_setting_input form-group">
//           <label htmlFor="formGroupExamplePinterest">Pinterest</label>
//           <input
//             type="text"
//             className="form-control"
//             id="formGroupExamplePinterest"
//           />
//         </div>
//       </div> */}
//       {/* End .col */}

//       {/* <div className="col-lg-6 col-xl-6">
//         <div className="my_profile_setting_input form-group">
//           <label htmlFor="formGroupExampleVimeo">Vimeo</label>
//           <input
//             type="text"
//             className="form-control"
//             id="formGroupExampleVimeo"
//           />
//         </div>
//       </div> */}
//       {/* End .col */}

//       <div className="col-xl-12 text-right">
//         <div className="my_profile_setting_input">
//           <button className="btn btn2">Update Profile</button>
//         </div>
//       </div>
//       {/* End .col */}
//     </div>
//   );
// };

// export default SocialMedia;
"use client";

import { useState, useEffect } from "react";

const SocialMedia = () => {
  // Initial social media data
  const initialSocialData = {
    facebook: "alitfn",
    instagram: "creativelayers@gmail.com",
    linkedin: "",
    twitter: "",
    tiktok: "",
    youtube: "",
    others: "",
  };

  const [socialData, setSocialData] = useState(initialSocialData);

  // Load saved data from localStorage on component mount
  useEffect(() => {
    const savedData = localStorage.getItem("userSocialData");
    if (savedData) {
      setSocialData(JSON.parse(savedData));
    }
  }, []);

  // Handle input changes
  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setSocialData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  // Update social media handler
  const updateSocialMedia = () => {
    localStorage.setItem("userSocialData", JSON.stringify(socialData));
    alert("Social media profiles updated successfully!");
  };

  return (
    <div className="row">
      <div className="col-lg-6 col-xl-6">
        <div className="my_profile_setting_input form-group">
          <label htmlFor="facebook">Facebook</label>
          <input
            type="text"
            className="form-control"
            id="facebook"
            placeholder="alitfn"
            value={socialData.facebook}
            onChange={handleInputChange}
          />
        </div>
      </div>
      {/* End .col */}

      <div className="col-lg-6 col-xl-6">
        <div className="my_profile_setting_input form-group">
          <label htmlFor="instagram">Instagram</label>
          <input
            type="text"
            className="form-control"
            id="instagram"
            placeholder="creativelayers@gmail.com"
            value={socialData.instagram}
            onChange={handleInputChange}
          />
        </div>
      </div>
      {/* End .col */}

      <div className="col-lg-6 col-xl-6">
        <div className="my_profile_setting_input form-group">
          <label htmlFor="linkedin">LinkedIn</label>
          <input
            type="text"
            className="form-control"
            id="linkedin"
            value={socialData.linkedin}
            onChange={handleInputChange}
          />
        </div>
      </div>
      {/* End .col */}

      <div className="col-lg-6 col-xl-6">
        <div className="my_profile_setting_input form-group">
          <label htmlFor="twitter">Twitter</label>
          <input
            type="text"
            className="form-control"
            id="twitter"
            value={socialData.twitter}
            onChange={handleInputChange}
          />
        </div>
      </div>
      {/* End .col */}

      <div className="col-lg-6 col-xl-6">
        <div className="my_profile_setting_input form-group">
          <label htmlFor="tiktok">TikTok</label>
          <input
            type="text"
            className="form-control"
            id="tiktok"
            value={socialData.tiktok}
            onChange={handleInputChange}
          />
        </div>
      </div>
      {/* End .col */}

      <div className="col-lg-6 col-xl-6">
        <div className="my_profile_setting_input form-group">
          <label htmlFor="youtube">YouTube</label>
          <input
            type="text"
            className="form-control"
            id="youtube"
            value={socialData.youtube}
            onChange={handleInputChange}
          />
        </div>
      </div>
      {/* End .col */}

      <div className="col-lg-6 col-xl-6">
        <div className="my_profile_setting_input form-group">
          <label htmlFor="others">Others</label>
          <input
            type="text"
            className="form-control"
            id="others"
            value={socialData.others}
            onChange={handleInputChange}
          />
        </div>
      </div>
      {/* End .col */}

      <div className="col-xl-12 text-right">
        <div className="my_profile_setting_input">
          <button className="btn btn2" onClick={updateSocialMedia}>
            Update Profile
          </button>
        </div>
      </div>
      {/* End .col */}
    </div>
  );
};

export default SocialMedia;
