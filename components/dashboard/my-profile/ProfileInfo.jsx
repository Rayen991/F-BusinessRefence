// 'use client'

// import { useState } from "react";

// const ProfileInfo = () => {
//     const [profile, setProfile] = useState(null);

//     // upload profile
//     const uploadProfile = (e) => {
//         setProfile(e.target.files[0]);
//     };

//     return (
//         <div className="row">
//             <div className="col-lg-12">
//                 <div className="wrap-custom-file">
//                     <input
//                         type="file"
//                         id="image1"
//                         accept="image/png, image/gif, image/jpeg"
//                         onChange={uploadProfile}
//                     />
//                     <label
//                         style={
//                             profile !== null
//                                 ? {
//                                       backgroundImage: `url(${URL.createObjectURL(
//                                           profile
//                                       )})`,
//                                   }
//                                 : undefined
//                         }
//                         htmlFor="image1"
//                     >
//                         <span>
//                             <i className="flaticon-download"></i> Upload Photo{" "}
//                         </span>
//                     </label>
//                 </div>
//                 <p>*minimum 260px x 260px</p>
//             </div>
//             {/* End .col */}

//             <div className="col-lg-6 col-xl-6">
//                 <div className="my_profile_setting_input form-group">
//                     <label htmlFor="formGroupExampleInput1">Name</label>
//                     <input
//                         type="text"
//                         className="form-control"
//                         id="formGroupExampleInput1"
//                         placeholder="alitfn"
//                     />
//                 </div>
//             </div>
//             {/* End .col */}

//             <div className="col-lg-6 col-xl-6">
//                 <div className="my_profile_setting_input form-group">
//                     <label htmlFor="formGroupExampleEmail">Address mail</label>
//                     <input
//                         type="email"
//                         className="form-control"
//                         id="formGroupExampleEmail"
//                         placeholder="creativelayers@gmail.com"
//                     />
//                 </div>
//             </div>
//             {/* End .col */}

//             <div className="col-lg-6 col-xl-6">
//                 <div className="my_profile_setting_input form-group">
//                     <label htmlFor="formGroupExampleInput3">Enterprise Name</label>
//                     <input
//                         type="text"
//                         className="form-control"
//                         id="formGroupExampleInput3"
//                     />
//                 </div>
//             </div>
//             {/* End .col */}

//             <div className="col-lg-6 col-xl-6">
//                 <div className="my_profile_setting_input form-group">
//                     <label htmlFor="formGroupExampleInput4">Quebec Business Number(NEQ)</label>
//                     <input
//                         type="text"
//                         className="form-control"
//                         id="formGroupExampleInput4"
//                     />
//                 </div>
//             </div>
//             {/* End .col */}

//             <div className="col-lg-6 col-xl-6">
//                 <div className="my_profile_setting_input form-group">
//                     <label htmlFor="formGroupExampleInput5">Job statue</label>
//                     <input
//                         type="text"
//                         className="form-control"
//                         id="formGroupExampleInput5"
//                     />
//                 </div>
//             </div>
//             {/* End .col */}

//             <div className="col-lg-6 col-xl-6">
//                 <div className="my_profile_setting_input form-group">
//                     <label htmlFor="formGroupExampleInput6">Category</label>
//                     <input
//                         type="text"
//                         className="form-control"
//                         id="formGroupExampleInput6"
//                     />
//                 </div>
//             </div>
//             {/* End .col */}

//             <div className="col-lg-6 col-xl-6">
//                 <div className="my_profile_setting_input form-group">
//                     <label htmlFor="formGroupExampleInput7">Location</label>
//                     <input
//                         type="text"
//                         className="form-control"
//                         id="formGroupExampleInput7"
//                     />
//                 </div>
//             </div>
//             {/* End .col */}

//             {/* <div className="col-lg-6 col-xl-6">
//                 <div className="my_profile_setting_input form-group">
//                     <label htmlFor="formGroupExampleInput8">Phone</label>
//                     <input
//                         type="text"
//                         className="form-control"
//                         id="formGroupExampleInput8"
//                     />
//                 </div>
//             </div> */}
//             {/* End .col */}

//             <div className="col-lg-6 col-xl-6">
//                 <div className="my_profile_setting_input form-group">
//                     <label htmlFor="formGroupExampleInput9">Fax Number</label>
//                     <input
//                         type="text"
//                         className="form-control"
//                         id="formGroupExampleInput9"
//                     />
//                 </div>
//             </div>
//             {/* End .col */}

//             <div className="col-lg-6 col-xl-6">
//                 <div className="my_profile_setting_input form-group">
//                     <label htmlFor="formGroupExampleInput10">Mobile</label>
//                     <input
//                         type="text"
//                         className="form-control"
//                         id="formGroupExampleInput10"
//                     />
//                 </div>
//             </div>
//             {/* End .col */}

//             <div className="col-lg-6 col-xl-6">
//                 <div className="my_profile_setting_input form-group">
//                     <label htmlFor="formGroupExampleInput11">Language</label>
//                     <input
//                         type="text"
//                         className="form-control"
//                         id="formGroupExampleInput11"
//                     />
//                 </div>
//             </div>
//             {/* End .col */}

//             <div className="col-lg-6 col-xl-6">
//                 <div className="my_profile_setting_input form-group">
//                     <label htmlFor="formGroupExampleInput12">
//                         Company Name
//                     </label>
//                     <input
//                         type="text"
//                         className="form-control"
//                         id="formGroupExampleInput12"
//                     />
//                 </div>
//             </div>
//             {/* End .col */}

//             <div className="col-lg-6 col-xl-6">
//                 <div className="my_profile_setting_input form-group">
//                     <label htmlFor="formGroupExampleInput13">Address</label>
//                     <input
//                         type="text"
//                         className="form-control"
//                         id="formGroupExampleInput13"
//                     />
//                 </div>
//             </div>
//             {/* End .col */}

//             {/* <div className="col-xl-12">
//                 <div className="my_profile_setting_textarea">
//                     <label htmlFor="exampleFormControlTextarea1">
//                         About me
//                     </label>
//                     <textarea
//                         className="form-control"
//                         id="exampleFormControlTextarea1"
//                         rows="7"
//                     ></textarea>
//                 </div>
//             </div> */}
//             {/* End .col */}

//             <div className="col-xl-12 text-right">
//                 <div className="my_profile_setting_input">
//                     <button className="btn btn1">View Public Profile</button>
//                     <button className="btn btn2">Update Profile</button>
//                 </div>
//             </div>
//             {/* End .col */}
//         </div>
//     );
// };

// export default ProfileInfo;
"use client";

import { useState, useEffect } from "react";

const ProfileInfo = () => {
  // Static initial user data
  const initialUserData = {
    name: "alitfn",
    email: "creativelayers@gmail.com",
    enterpriseName: "",
    neq: "",
    jobStatus: "",
    category: "",
    location: "",
    faxNumber: "",
    mobile: "",
    language: "",
    companyName: "",
    address: "",
    profileImage: null,
  };

  const [userData, setUserData] = useState(initialUserData);
  const [profileImage, setProfileImage] = useState(null);

  // Load saved data from localStorage on component mount
  useEffect(() => {
    const savedData = localStorage.getItem("userProfileData");
    if (savedData) {
      const parsedData = JSON.parse(savedData);
      setUserData(parsedData);

      // Handle the profile image if it was saved as a base64 string
      if (parsedData.profileImage) {
        // Note: In a real app, you might want to handle this differently
        // as localStorage has size limitations for images
      }
    }
  }, []);

  // Handle input changes
  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setUserData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  // Handle profile image upload
  const uploadProfile = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfileImage(file);

      // Convert image to base64 for localStorage storage
      const reader = new FileReader();
      reader.onloadend = () => {
        setUserData((prev) => ({
          ...prev,
          profileImage: reader.result,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  // Update profile handler
  const updateProfile = () => {
    // Save to localStorage
    localStorage.setItem("userProfileData", JSON.stringify(userData));
    alert("Profile updated successfully!");
  };

  return (
    <div className="row">
      <div className="col-lg-12">
        <div className="wrap-custom-file">
          <input
            type="file"
            id="image1"
            accept="image/png, image/gif, image/jpeg"
            onChange={uploadProfile}
          />
          <label
            style={
              profileImage || userData.profileImage
                ? {
                    backgroundImage: `url(${
                      profileImage
                        ? URL.createObjectURL(profileImage)
                        : userData.profileImage
                    })`,
                  }
                : undefined
            }
            htmlFor="image1"
          >
            <span>
              <i className="flaticon-download"></i> Upload Photo{" "}
            </span>
          </label>
        </div>
        <p>*minimum 260px x 260px</p>
      </div>
      {/* End .col */}

      <div className="col-lg-6 col-xl-6">
        <div className="my_profile_setting_input form-group">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            className="form-control"
            id="name"
            placeholder="alitfn"
            value={userData.name}
            onChange={handleInputChange}
          />
        </div>
      </div>
      {/* End .col */}

      <div className="col-lg-6 col-xl-6">
        <div className="my_profile_setting_input form-group">
          <label htmlFor="email">Address mail</label>
          <input
            type="email"
            className="form-control"
            id="email"
            placeholder="creativelayers@gmail.com"
            value={userData.email}
            onChange={handleInputChange}
          />
        </div>
      </div>
      {/* End .col */}

      <div className="col-lg-6 col-xl-6">
        <div className="my_profile_setting_input form-group">
          <label htmlFor="enterpriseName">Enterprise Name</label>
          <input
            type="text"
            className="form-control"
            id="enterpriseName"
            value={userData.enterpriseName}
            onChange={handleInputChange}
          />
        </div>
      </div>
      {/* End .col */}

      <div className="col-lg-6 col-xl-6">
        <div className="my_profile_setting_input form-group">
          <label htmlFor="neq">Quebec Business Number(NEQ)</label>
          <input
            type="text"
            className="form-control"
            id="neq"
            value={userData.neq}
            onChange={handleInputChange}
          />
        </div>
      </div>
      {/* End .col */}

      <div className="col-lg-6 col-xl-6">
        <div className="my_profile_setting_input form-group">
          <label htmlFor="jobStatus">Job status</label>
          <input
            type="text"
            className="form-control"
            id="jobStatus"
            value={userData.jobStatus}
            onChange={handleInputChange}
          />
        </div>
      </div>
      {/* End .col */}

      <div className="col-lg-6 col-xl-6">
        <div className="my_profile_setting_input form-group">
          <label htmlFor="category">Category</label>
          <input
            type="text"
            className="form-control"
            id="category"
            value={userData.category}
            onChange={handleInputChange}
          />
        </div>
      </div>
      {/* End .col */}

      <div className="col-lg-6 col-xl-6">
        <div className="my_profile_setting_input form-group">
          <label htmlFor="location">Location</label>
          <input
            type="text"
            className="form-control"
            id="location"
            value={userData.location}
            onChange={handleInputChange}
          />
        </div>
      </div>
      {/* End .col */}

      <div className="col-lg-6 col-xl-6">
        <div className="my_profile_setting_input form-group">
          <label htmlFor="faxNumber">Fax Number</label>
          <input
            type="text"
            className="form-control"
            id="faxNumber"
            value={userData.faxNumber}
            onChange={handleInputChange}
          />
        </div>
      </div>
      {/* End .col */}

      <div className="col-lg-6 col-xl-6">
        <div className="my_profile_setting_input form-group">
          <label htmlFor="mobile">Mobile</label>
          <input
            type="text"
            className="form-control"
            id="mobile"
            value={userData.mobile}
            onChange={handleInputChange}
          />
        </div>
      </div>
      {/* End .col */}

      <div className="col-lg-6 col-xl-6">
        <div className="my_profile_setting_input form-group">
          <label htmlFor="language">Language</label>
          <input
            type="text"
            className="form-control"
            id="language"
            value={userData.language}
            onChange={handleInputChange}
          />
        </div>
      </div>
      {/* End .col */}

      <div className="col-lg-6 col-xl-6">
        <div className="my_profile_setting_input form-group">
          <label htmlFor="companyName">Company Name</label>
          <input
            type="text"
            className="form-control"
            id="companyName"
            value={userData.companyName}
            onChange={handleInputChange}
          />
        </div>
      </div>
      {/* End .col */}

      <div className="col-lg-6 col-xl-6">
        <div className="my_profile_setting_input form-group">
          <label htmlFor="address">Address</label>
          <input
            type="text"
            className="form-control"
            id="address"
            value={userData.address}
            onChange={handleInputChange}
          />
        </div>
      </div>
      {/* End .col */}

      <div className="col-xl-12 text-right">
        <div className="my_profile_setting_input">
          <button className="btn btn1">View Public Profile</button>
          <button className="btn btn2" onClick={updateProfile}>
            Update Profile
          </button>
        </div>
      </div>
      {/* End .col */}
    </div>
  );
};

export default ProfileInfo;
