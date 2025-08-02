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

const BusinessProfileInfo = () => {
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
    businessHours: {
      start: "09:00",
      end: "17:00",
    },
    workingDays: {
      monday: true,
      tuesday: true,
      wednesday: true,
      thursday: true,
      friday: true,
      saturday: false,
      sunday: false,
    },
    description: "",
  };

  const [userData, setUserData] = useState(initialUserData);
  const [profileImage, setProfileImage] = useState(null);

  // Load saved data from localStorage on component mount
  useEffect(() => {
    const savedData = localStorage.getItem("userProfileData");
    if (savedData) {
      const parsedData = JSON.parse(savedData);
      setUserData((prev) => ({
        ...initialUserData,
        ...parsedData,
        // Ensure nested objects are properly initialized if they don't exist
        businessHours:
          parsedData.businessHours || initialUserData.businessHours,
        workingDays: parsedData.workingDays || initialUserData.workingDays,
        description: parsedData.description || "",
      }));

      // Handle the profile image if it was saved as a base64 string
      if (parsedData.profileImage) {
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
  // Handle business hours change
  const handleBusinessHoursChange = (e) => {
    const { name, value } = e.target;
    setUserData((prev) => ({
      ...prev,
      businessHours: {
        ...prev.businessHours,
        [name]: value,
      },
    }));
  };

  // Handle working days change
  const handleWorkingDaysChange = (e) => {
    const { name, checked } = e.target;
    setUserData((prev) => ({
      ...prev,
      workingDays: {
        ...prev.workingDays,
        [name]: checked,
      },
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
          <label htmlFor="enterpriseName">Company Name</label>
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
          <label htmlFor="faxNumber">contact Number</label>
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
      {/* Business Hours Section */}
      <div className="col-lg-6 col-xl-6">
        <div className="my_profile_setting_input form-group">
          <label>Business Hours</label>
          <div className="row">
            <div className="col-md-6">
              <label htmlFor="startHour">Start Time</label>
              <input
                type="time"
                className="form-control"
                id="startHour"
                name="start"
                value={userData.businessHours.start}
                onChange={handleBusinessHoursChange}
              />
            </div>
            <div className="col-md-6">
              <label htmlFor="endHour">End Time</label>
              <input
                type="time"
                className="form-control"
                id="endHour"
                name="end"
                value={userData.businessHours.end}
                onChange={handleBusinessHoursChange}
              />
            </div>
          </div>
        </div>
      </div>
      {/* End .col */}

      {/* Working Days Section */}
      <div className="col-lg-6 col-xl-6">
        <div className="my_profile_setting_input form-group">
          <label>Working Days</label>
          <div className="working-days-container">
            {Object.keys(userData.workingDays).map((day) => (
              <div key={day} className="form-check form-check-inline">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id={`day-${day}`}
                  name={day}
                  checked={userData.workingDays[day]}
                  onChange={handleWorkingDaysChange}
                />
                <label className="form-check-label" htmlFor={`day-${day}`}>
                  {day.charAt(0).toUpperCase() + day.slice(1)}
                </label>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* End .col */}

      {/* Description Section */}
      <div className="col-lg-12">
        <div className="my_profile_setting_input form-group">
          <label htmlFor="description">Business Description</label>
          <textarea
            className="form-control"
            id="description"
            rows="5"
            value={userData.description}
            onChange={handleInputChange}
            placeholder="Tell us about your business..."
          ></textarea>
        </div>
      </div>
      {/* End .col */}

      <div className="col-xl-12 text-right">
        <div className="my_profile_setting_input">
          {/* <button className="btn btn1">View Public Profile</button> */}
          <button className="btn btn2" onClick={updateProfile}>
            Update Profile
          </button>
        </div>
      </div>
      {/* End .col */}
    </div>
  );
};

export default BusinessProfileInfo;
