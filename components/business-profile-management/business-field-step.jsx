"use client";

import {
  Store,
  Utensils,
  Wrench,
  Heart,
  GraduationCap,
  Car,
  Home,
  Briefcase,
  Palette,
  Dumbbell,
} from "lucide-react";

const businessFields = [
  {
    id: "retail",
    name: "Retail & E-commerce",
    icon: Store,
    color: "text-white",
    bgColor: "#CDE724",
  },
  {
    id: "restaurant",
    name: "Restaurant & Food",
    icon: Utensils,
    color: "text-white",
    bgColor: "#051925",
  },
  {
    id: "services",
    name: "Professional Services",
    icon: Briefcase,
    color: "text-white",
    bgColor: "#CDE724",
  },
  {
    id: "health",
    name: "Health & Wellness",
    icon: Heart,
    color: "text-white",
    bgColor: "#051925",
  },
  {
    id: "education",
    name: "Education & Training",
    icon: GraduationCap,
    color: "text-white",
    bgColor: "#CDE724",
  },
  {
    id: "automotive",
    name: "Automotive",
    icon: Car,
    color: "text-white",
    bgColor: "#051925",
  },
  {
    id: "realestate",
    name: "Real Estate",
    icon: Home,
    color: "text-white",
    bgColor: "#CDE724",
  },
  {
    id: "repair",
    name: "Repair & Maintenance",
    icon: Wrench,
    color: "text-white",
    bgColor: "#051925",
  },
  {
    id: "creative",
    name: "Creative & Design",
    icon: Palette,
    color: "text-white",
    bgColor: "#CDE724",
  },
  {
    id: "fitness",
    name: "Fitness & Sports",
    icon: Dumbbell,
    color: "text-white",
    bgColor: "#051925",
  },
];

export default function BusinessFieldStep({ data, updateData, onNext }) {
  const handleFieldSelect = (fieldId) => {
    updateData("businessField", fieldId);
  };

  return (
    <div>
      <div className="mb-4">
        <h5 className="fw-semibold mb-3">
          Which best describes your organisation ?
        </h5>
        <p className="text-muted mb-4">
          Please choose one of the following business fields that best describes
          your organisation.
        </p>
      </div>

      <div className="row g-3 mb-5">
        {businessFields.map((field) => {
          const IconComponent = field.icon;
          return (
            <div key={field.id} className="col-md-4 col-sm-6">
              <div
                className={`card business-field-card h-100 ${
                  data.businessField === field.id ? "selected" : ""
                }`}
                onClick={() => handleFieldSelect(field.id)}
              >
                <div className="card-body text-center p-4">
                  <div
                    className={`business-field-icon ${field.color}`}
                    style={{ backgroundColor: field.bgColor }}
                  >
                    <IconComponent size={24} />
                  </div>
                  <h6 className="card-title mb-0 small">{field.name}</h6>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="d-flex justify-content-end">
        <button
          className="btn btn-primary px-4"
          onClick={onNext}
          disabled={!data.businessField}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
