"use client";

import { useState, useEffect } from "react";
import Header from "../common/header/DefaultHeader";

const BusinessManagement = () => {
  const initialEventData = {
    title: "",
    hostedBy: "",
    description: "",
    isOnline: true,
    date: "",
    time: "",
    eventLink: "",
    location: "",
    eventImage: null,
  };

  const [eventData, setEventData] = useState(initialEventData);
  const [eventImage, setEventImage] = useState(null);

  useEffect(() => {
    const savedData = localStorage.getItem("eventData");
    if (savedData) {
      const parsed = JSON.parse(savedData);
      setEventData({ ...initialEventData, ...parsed });
    }
  }, []);

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setEventData((prev) => ({ ...prev, [id]: value }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setEventImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setEventData((prev) => ({ ...prev, eventImage: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleToggle = (mode) => {
    setEventData((prev) => ({ ...prev, isOnline: mode === "online" }));
  };

  const saveEvent = () => {
    localStorage.setItem("eventData", JSON.stringify(eventData));
    alert("Event saved!");
  };

  return (
    <>
      {/* <!-- Main Header Nav --> */}
      <Header />
      <div className="row">
        {/* Image Upload */}
        <div className="col-lg-12 mb-3">
          <div className="mb-3 text-center">
            <input
              type="file"
              accept="image/*"
              id="eventImage"
              style={{ display: "none" }}
              onChange={handleImageUpload}
            />
            <label
              htmlFor="eventImage"
              className="upload-label"
              style={{ cursor: "pointer", width: "40%" }}
            >
              <div
                style={{
                  width: "100%",
                  height: 150,
                  border: "1px dashed #ccc",
                  borderRadius: 10,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  backgroundImage: eventImage
                    ? `url(${URL.createObjectURL(eventImage)})`
                    : eventData.eventImage
                    ? `url(${eventData.eventImage})`
                    : "none",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  cursor: "pointer",
                }}
              >
                {!eventImage && !eventData.eventImage && "+"}
              </div>
            </label>
          </div>
        </div>

        {/* Title */}
        <div className="col-lg-6 col-xl-6">
          <div className="my_profile_setting_input form-group">
            <label>Title</label>
            <input
              type="text"
              className="form-control"
              id="title"
              value={eventData.title}
              onChange={handleInputChange}
            />
          </div>
        </div>

        {/* Hosted By */}
        <div className="col-lg-6 col-xl-6">
          <div className="my_profile_setting_input form-group">
            <label>Hosted by</label>
            <input
              type="text"
              className="form-control"
              id="hostedBy"
              value={eventData.hostedBy}
              onChange={handleInputChange}
            />
          </div>
        </div>

        {/* Description */}
        <div className="col-lg-12">
          <div className="my_profile_setting_input form-group">
            <label>Description</label>
            <textarea
              className="form-control"
              id="description"
              placeholder="Description"
              value={eventData.description}
              onChange={handleInputChange}
              rows={4}
            />
          </div>
        </div>

        {/* Toggle Online / In person */}
        <div className="form-group d-flex justify-start mb-3">
          <button
            type="button"
            className="btn btn-outline-secondary me-4"
            onClick={() => handleToggle("online")}
            style={{
              backgroundColor: eventData.isOnline ? "#CDE724" : "#fff",
              border: "1px solid #ccc",
              padding: "10px 20px",
              borderRadius: "20px",
              color: "#000",
              width: "200px",
            }}
          >
            Online
          </button>
          <button
            type="button"
            className="btn btn-outline-secondary me-4"
            onClick={() => handleToggle("inPerson")}
            style={{
              backgroundColor: !eventData.isOnline ? "#CDE724" : "#fff",
              border: "1px solid #ccc",
              padding: "10px 20px",
              borderRadius: "20px",
              color: "#000",
              width: "200px",
            }}
          >
            In person
          </button>
        </div>

        {/* Date and Time */}
        <div className="col-lg-12">
          <div className="form-group d-flex gap-2 mb-3">
            <input
              type="date"
              className="form-control"
              id="date"
              value={eventData.date}
              onChange={handleInputChange}
            />
            <input
              type="time"
              className="form-control"
              id="time"
              value={eventData.time}
              onChange={handleInputChange}
            />
          </div>
        </div>

        {/* Event Link URL */}
        {eventData.isOnline && (
          <div className="col-lg-6 col-xl-6">
            <div className="my_profile_setting_input form-group">
              <input
                type="text"
                className="form-control"
                id="eventLink"
                placeholder="Event link URL"
                value={eventData.eventLink}
                onChange={handleInputChange}
              />
            </div>
          </div>
        )}

        {/* Location */}
        <div className="col-lg-6 col-xl-6">
          <div className="my_profile_setting_input form-group">
            <input
              type="text"
              className="form-control"
              id="location"
              placeholder="Location"
              value={eventData.location}
              onChange={handleInputChange}
            />
          </div>
        </div>

        {/* Save Button */}
        <div className="col-xl-12 text-right">
          <div className="my_profile_setting_input">
            {/* <button className="btn btn1">View Public Profile</button> */}
            <button className="btn btn2">Add Event</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default BusinessManagement;
