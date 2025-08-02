"use client";

import { useState } from "react";
import { CheckCircle } from "lucide-react";

// Import step components
import BusinessFieldStep from "./business-field-step";
import RegistrationFormStep from "./registration-form-step";
import ServicesStep from "./services-step";
import PhotosStep from "./photos-step";
import SocialMediaStep from "./social-media-step";
import BusinessHoursStep from "./business-hours-step";
import ReviewStep from "./review-step";
import Header from "../common/header/DefaultHeader";
import MobileMenu from "../common/header/MobileMenu";
import PopupSignInUp from "../common/PopupSignInUp";
import Hero from "../home/Hero";

const steps = [
  { id: 1, title: "Business Field", description: "Choose your industry" },
  { id: 2, title: "Registration", description: "Basic information" },
  { id: 3, title: "Services", description: "Add your services" },
  { id: 4, title: "Photos", description: "Upload images" },
  { id: 5, title: "Social Media", description: "Connect accounts" },
  { id: 6, title: "Business Hours", description: "Set availability" },
  { id: 7, title: "Review", description: "Confirm details" },
];

export default function BusinessRegistrationStepper() {
  const [currentStep, setCurrentStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [businessData, setBusinessData] = useState({
    businessField: "",
    businessInfo: {
      name: "",
      neq: "",
      jobStatus: "",
      category: "",
      description: "",
      address: "",
      phone: "",
      email: "",
      website: "",
    },
    services: [],
    photos: [],
    socialMedia: {
      facebook: "",
      instagram: "",
      twitter: "",
      linkedin: "",
    },
    businessHours: {
      monday: { open: "09:00", close: "17:00", closed: false },
      tuesday: { open: "09:00", close: "17:00", closed: false },
      wednesday: { open: "09:00", close: "17:00", closed: false },
      thursday: { open: "09:00", close: "17:00", closed: false },
      friday: { open: "09:00", close: "17:00", closed: false },
      saturday: { open: "10:00", close: "16:00", closed: false },
      sunday: { open: "10:00", close: "16:00", closed: true },
    },
  });

  const updateBusinessData = (field, value) => {
    setBusinessData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const nextStep = () => {
    if (currentStep < 7) {
      setCompletedSteps((prev) => [
        ...prev.filter((step) => step !== currentStep),
        currentStep,
      ]);
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const goToStep = (step) => {
    setCurrentStep(step);
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <BusinessFieldStep
            data={businessData}
            updateData={updateBusinessData}
            onNext={nextStep}
          />
        );
      case 2:
        return (
          <RegistrationFormStep
            data={businessData}
            updateData={updateBusinessData}
            onNext={nextStep}
            onPrev={prevStep}
          />
        );
      case 3:
        return (
          <ServicesStep
            data={businessData}
            updateData={updateBusinessData}
            onNext={nextStep}
            onPrev={prevStep}
          />
        );
      case 4:
        return (
          <PhotosStep
            data={businessData}
            updateData={updateBusinessData}
            onNext={nextStep}
            onPrev={prevStep}
          />
        );
      case 5:
        return (
          <SocialMediaStep
            data={businessData}
            updateData={updateBusinessData}
            onNext={nextStep}
            onPrev={prevStep}
          />
        );
      case 6:
        return (
          <BusinessHoursStep
            data={businessData}
            updateData={updateBusinessData}
            onNext={nextStep}
            onPrev={prevStep}
          />
        );
      case 7:
        return (
          <ReviewStep
            data={businessData}
            onPrev={prevStep}
            onSubmit={() => {
              console.log("Submitting business data:", businessData);
              alert("Business registration completed!");
            }}
          />
        );
      default:
        return null;
    }
  };

  const progress = (currentStep / 7) * 100;

  return (
    <>
      {/* <!-- Main Header Nav --> */}
      <Header />

      <div className="stepper-container">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              {/* Header */}
              <div className="text-center mb-5">
                <h1 className="display-5 fw-bold mb-3">
                  Business Registration
                </h1>
                <p className="text-muted">
                  Complete all steps to register your business
                </p>
              </div>

              {/* Progress Bar */}
              <div className="mb-5">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span className="small fw-medium text-muted">
                    Step {currentStep} of 7
                  </span>
                  <span className="small fw-medium text-muted">
                    {Math.round(progress)}% Complete
                  </span>
                </div>
                <div className="progress" style={{ height: "8px" }}>
                  <div
                    className="progress-bar"
                    role="progressbar"
                    style={{ width: `${progress}%` }}
                    aria-valuenow={progress}
                    aria-valuemin="0"
                    aria-valuemax="100"
                  ></div>
                </div>
              </div>

              {/* Step Navigation */}
              <div className="mb-5">
                <div className="d-flex justify-content-between align-items-center">
                  {steps.map((step, index) => (
                    <div key={step.id} className="text-center">
                      <div
                        className={`step-indicator ${
                          currentStep === step.id
                            ? "active"
                            : completedSteps.includes(step.id)
                            ? "completed"
                            : "inactive"
                        }`}
                        onClick={() => goToStep(step.id)}
                      >
                        {completedSteps.includes(step.id) ? (
                          <CheckCircle size={20} />
                        ) : (
                          step.id
                        )}
                      </div>
                      <div className="step-title">{step.title}</div>
                      <div className="step-description d-none d-sm-block">
                        {step.description}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Step Content */}
              <div className="card shadow-sm">
                <div className="card-header bg-white">
                  <h4 className="card-title mb-1">
                    {steps[currentStep - 1].title}
                  </h4>
                  <p className="card-text text-muted mb-0">
                    {steps[currentStep - 1].description}
                  </p>
                </div>
                <div className="card-body">{renderStep()}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
