"use client";

export default function RegistrationFormStep({
  data,
  updateData,
  onNext,
  onPrev,
}) {
  const handleInputChange = (field, value) => {
    updateData("businessInfo", {
      ...data.businessInfo,
      [field]: value,
    });
  };

  const isFormValid = () => {
    return (
      data.businessInfo.name &&
      data.businessInfo.description &&
      data.businessInfo.address &&
      data.businessInfo.phone &&
      data.businessInfo.email
    );
  };

  return (
    <div>
      <div className="mb-4">
        <h5 className="fw-semibold mb-3">Business Information</h5>
        <p className="text-muted mb-4">Tell us about your business</p>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-md-6">
          <label htmlFor="businessName" className="form-label">
            Entreprise Name *
          </label>
          <input
            type="text"
            className="form-control"
            id="businessName"
            value={data.businessInfo.name}
            onChange={(e) => handleInputChange("name", e.target.value)}
            placeholder="Enter your business name"
          />
        </div>
        <div className="col-md-6">
          <label htmlFor="neq" className="form-label">
            Quebec Business Number (NEQ)
          </label>
          <input
            type="number"
            className="form-control"
            id="neq"
            value={data.businessInfo.neq || ""}
            onChange={(e) => handleInputChange("neq", e.target.value)}
            placeholder="Enter your NEQ"
            min="0"
            step="1"
          />
        </div>
        <div className="col-md-6">
          <label htmlFor="category" className="form-label">
            Category *
          </label>
          <input
            type="text"
            className="form-control"
            id="category"
            value={data.businessInfo.category || ""}
            onChange={(e) => handleInputChange("category", e.target.value)}
            placeholder="e.g. Restaurant, Retail, Services"
          />
        </div>

        <div className="col-md-6">
          <label htmlFor="jobStatus" className="form-label">
            Job Status
          </label>
          <input
            type="text"
            className="form-control"
            id="jobStatus"
            value={data.businessInfo.jobStatus || ""}
            onChange={(e) => handleInputChange("jobStatus", e.target.value)}
            placeholder="e.g. Hiring, Not Hiring, Seasonal"
          />
        </div>
        <div className="col-md-6">
          <label htmlFor="email" className="form-label">
            Email Address *
          </label>
          <input
            type="email"
            className="form-control"
            id="email"
            value={data.businessInfo.email}
            onChange={(e) => handleInputChange("email", e.target.value)}
            placeholder="business@example.com"
          />
        </div>

        <div className="col-md-6">
          <label htmlFor="phone" className="form-label">
            Contact Number *
          </label>
          <input
            type="tel"
            className="form-control"
            id="phone"
            value={data.businessInfo.phone}
            onChange={(e) => handleInputChange("phone", e.target.value)}
            placeholder="+1 (555) 123-4567"
          />
        </div>

        <div className="col-md-6">
          <label htmlFor="website" className="form-label">
            Website
          </label>
          <input
            type="url"
            className="form-control"
            id="website"
            value={data.businessInfo.website}
            onChange={(e) => handleInputChange("website", e.target.value)}
            placeholder="https://www.yourbusiness.com"
          />
        </div>

        <div className="col-12">
          <label htmlFor="address" className="form-label">
            Business Address *
          </label>
          <input
            type="text"
            className="form-control"
            id="address"
            value={data.businessInfo.address}
            onChange={(e) => handleInputChange("address", e.target.value)}
            placeholder="123 Main St, City, State, ZIP"
          />
        </div>

        <div className="col-12">
          <label htmlFor="description" className="form-label">
            Business Description *
          </label>
          <textarea
            className="form-control"
            id="description"
            rows="4"
            value={data.businessInfo.description}
            onChange={(e) => handleInputChange("description", e.target.value)}
            placeholder="Describe your business, what you do, and what makes you unique..."
          ></textarea>
        </div>
      </div>

      <div className="d-flex justify-content-between">
        <button className="btn btn-outline-secondary" onClick={onPrev}>
          Previous
        </button>
        <button
          className="btn btn-primary"
          onClick={onNext}
          disabled={!isFormValid()}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
