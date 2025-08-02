"use client";

import {
  MapPin,
  Phone,
  Mail,
  Globe,
  Clock,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  CheckCircle,
} from "lucide-react";

const businessFieldNames = {
  retail: "Retail & E-commerce",
  restaurant: "Restaurant & Food",
  services: "Professional Services",
  health: "Health & Wellness",
  education: "Education & Training",
  automotive: "Automotive",
  realestate: "Real Estate",
  repair: "Repair & Maintenance",
  creative: "Creative & Design",
  fitness: "Fitness & Sports",
};

export default function ReviewStep({ data, onPrev, onSubmit }) {
  const formatTime = (time) => {
    const [hours, minutes] = time.split(":");
    const hour = Number.parseInt(hours);
    const ampm = hour >= 12 ? "PM" : "AM";
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const socialMediaLinks = Object.entries(data.socialMedia).filter(
    ([_, url]) => url.trim() !== ""
  );

  return (
    <div>
      <div className="text-center mb-5">
        <CheckCircle size={64} className="text-success mb-3" />
        <h4 className="fw-bold mb-2">Review Your Information</h4>
        <p className="text-muted">
          Please review all the details before submitting your business
          registration
        </p>
      </div>

      {/* Business Field */}
      <div className="card mb-4">
        <div className="card-header">
          <h6 className="card-title mb-0">Business Category</h6>
        </div>
        <div className="card-body">
          <span className="badge bg-secondary">
            {businessFieldNames[data.businessField] || data.businessField}
          </span>
        </div>
      </div>

      {/* Business Information */}
      <div className="card mb-4">
        <div className="card-header">
          <h6 className="card-title mb-0">Business Information</h6>
        </div>
        <div className="card-body">
          <div className="mb-3">
            <h5 className="fw-semibold">{data.businessInfo.name}</h5>
            <p className="text-muted">{data.businessInfo.description}</p>
          </div>

          <div className="row g-3">
            <div className="col-md-6">
              <div className="d-flex align-items-center gap-2">
                <MapPin size={16} className="text-muted" />
                <span className="small">{data.businessInfo.address}</span>
              </div>
            </div>
            <div className="col-md-6">
              <div className="d-flex align-items-center gap-2">
                <Phone size={16} className="text-muted" />
                <span className="small">{data.businessInfo.phone}</span>
              </div>
            </div>
            <div className="col-md-6">
              <div className="d-flex align-items-center gap-2">
                <Mail size={16} className="text-muted" />
                <span className="small">{data.businessInfo.email}</span>
              </div>
            </div>
            {data.businessInfo.website && (
              <div className="col-md-6">
                <div className="d-flex align-items-center gap-2">
                  <Globe size={16} className="text-muted" />
                  <span className="small">{data.businessInfo.website}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Services */}
      <div className="card mb-4">
        <div className="card-header">
          <h6 className="card-title mb-0">Services ({data.services.length})</h6>
        </div>
        <div className="card-body">
          {data.services.map((service) => (
            <div key={service.id} className="mb-4 pb-3 border-bottom">
              <div className="d-flex justify-content-between align-items-start mb-2">
                <div className="flex-grow-1">
                  <h6 className="fw-medium mb-1">{service.name}</h6>
                  <p className="small text-muted mb-2">{service.description}</p>
                </div>
              </div>

              {/* Service Photos */}
              {service.photos && service.photos.some((photo) => photo) && (
                <div className="row g-2">
                  {service.photos.map(
                    (photo, index) =>
                      photo && (
                        <div key={index} className="col-4">
                          <img
                            src={photo || "/placeholder.svg"}
                            alt={`${service.name} photo ${index + 1}`}
                            className="img-fluid rounded"
                            style={{
                              height: "80px",
                              objectFit: "cover",
                              width: "100%",
                            }}
                          />
                        </div>
                      )
                  )}
                </div>
              )}

              {(!service.photos || !service.photos.some((photo) => photo)) && (
                <p className="small text-muted mb-0">
                  No photos added for this service
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Photos */}
      <div className="card mb-4">
        <div className="card-header">
          <h6 className="card-title mb-0">Photos ({data.photos.length})</h6>
        </div>
        <div className="card-body">
          {data.photos.length > 0 ? (
            <div className="row g-2">
              {data.photos.slice(0, 8).map((photo) => (
                <div key={photo.id} className="col-3">
                  <img
                    src={photo.url || "/placeholder.svg"}
                    alt={photo.caption}
                    className="img-fluid rounded"
                    style={{ aspectRatio: "1", objectFit: "cover" }}
                  />
                </div>
              ))}
              {data.photos.length > 8 && (
                <div className="col-3">
                  <div
                    className="bg-light rounded d-flex align-items-center justify-content-center"
                    style={{ aspectRatio: "1" }}
                  >
                    <span className="text-muted small">
                      +{data.photos.length - 8} more
                    </span>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <p className="text-muted mb-0">No photos added</p>
          )}
        </div>
      </div>

      {/* Social Media */}
      <div className="card mb-4">
        <div className="card-header">
          <h6 className="card-title mb-0">Social Media</h6>
        </div>
        <div className="card-body">
          {socialMediaLinks.length > 0 ? (
            <div className="d-flex flex-column gap-2">
              {socialMediaLinks.map(([platform, url]) => {
                const icons = {
                  facebook: Facebook,
                  instagram: Instagram,
                  twitter: Twitter,
                  linkedin: Linkedin,
                };
                const IconComponent = icons[platform];
                return (
                  <div
                    key={platform}
                    className="d-flex align-items-center gap-2"
                  >
                    <IconComponent size={16} />
                    <span className="small text-capitalize">{platform}</span>
                    <span className="small text-muted">•</span>
                    <span className="small text-primary">{url}</span>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-muted mb-0">No social media accounts added</p>
          )}
        </div>
      </div>

      {/* Business Hours */}
      <div className="card mb-4">
        <div className="card-header">
          <h6 className="card-title d-flex align-items-center gap-2 mb-0">
            <Clock size={20} />
            Business Hours
          </h6>
        </div>
        <div className="card-body">
          {Object.entries(data.businessHours).map(([day, hours]) => (
            <div
              key={day}
              className="d-flex justify-content-between align-items-center mb-1"
            >
              <span className="text-capitalize fw-medium">{day}</span>
              <span className="small">
                {hours.closed ? (
                  <span className="text-muted">Closed</span>
                ) : (
                  <span>
                    {formatTime(hours.open)} - {formatTime(hours.close)}
                  </span>
                )}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="d-flex justify-content-between">
        <button className="btn btn-outline-secondary" onClick={onPrev}>
          Previous
        </button>
        <button className="btn btn-success" onClick={onSubmit}>
          Submit Registration
        </button>
      </div>
    </div>
  );
}
