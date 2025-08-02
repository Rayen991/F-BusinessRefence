"use client";

import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react";

const socialPlatforms = [
  {
    key: "facebook",
    name: "Facebook",
    icon: Facebook,
    placeholder: "https://facebook.com/yourbusiness",
    color: "text-primary",
  },
  {
    key: "instagram",
    name: "Instagram",
    icon: Instagram,
    placeholder: "https://instagram.com/yourbusiness",
    color: "text-danger",
  },
  {
    key: "twitter",
    name: "Twitter",
    icon: Twitter,
    placeholder: "https://twitter.com/yourbusiness",
    color: "text-info",
  },
  {
    key: "linkedin",
    name: "LinkedIn",
    icon: Linkedin,
    placeholder: "https://linkedin.com/company/yourbusiness",
    color: "text-primary",
  },
];

export default function SocialMediaStep({ data, updateData, onNext, onPrev }) {
  const handleSocialMediaChange = (platform, value) => {
    updateData("socialMedia", {
      ...data.socialMedia,
      [platform]: value,
    });
  };

  return (
    <div>
      <div className="mb-4">
        <h5 className="fw-semibold mb-3">Social Media Accounts</h5>
        <p className="text-muted mb-4">
          Connect your social media accounts to help customers find you online
        </p>
      </div>

      <div className="row g-3 mb-4">
        {socialPlatforms.map((platform) => {
          const IconComponent = platform.icon;
          return (
            <div key={platform.key} className="col-md-6">
              <div className="card">
                <div className="card-header bg-white pb-2">
                  <h6 className="card-title d-flex align-items-center gap-2 mb-0">
                    <IconComponent size={20} className={platform.color} />
                    {platform.name}
                  </h6>
                </div>
                <div className="card-body">
                  <label htmlFor={platform.key} className="form-label">
                    Profile URL
                  </label>
                  <input
                    type="url"
                    className="form-control"
                    id={platform.key}
                    value={data.socialMedia[platform.key]}
                    onChange={(e) =>
                      handleSocialMediaChange(platform.key, e.target.value)
                    }
                    placeholder={platform.placeholder}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="alert alert-info">
        <div className="d-flex align-items-start gap-3">
          <div
            className="bg-info rounded-circle p-1"
            style={{ width: "8px", height: "8px", marginTop: "6px" }}
          ></div>
          <div>
            <h6 className="alert-heading">Pro Tip</h6>
            <p className="mb-0 small">
              Having active social media accounts helps build trust with
              customers and improves your online visibility. You can always add
              or update these links later.
            </p>
          </div>
        </div>
      </div>

      <div className="d-flex justify-content-between">
        <button className="btn btn-outline-secondary" onClick={onPrev}>
          Previous
        </button>
        <button className="btn btn-primary" onClick={onNext}>
          Continue
        </button>
      </div>
    </div>
  );
}
