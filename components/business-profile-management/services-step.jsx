"use client";

import { useState } from "react";
import { Plus, Trash2, Edit, Upload, X } from "lucide-react";

export default function ServicesStep({ data, updateData, onNext, onPrev }) {
  const [isAddingService, setIsAddingService] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [serviceForm, setServiceForm] = useState({
    name: "",
    description: "",
    photos: ["", "", ""], // Three photo fields
  });

  const handleAddService = () => {
    if (serviceForm.name && serviceForm.description) {
      const newService = {
        id: Date.now().toString(),
        ...serviceForm,
      };
      updateData("services", [...data.services, newService]);
      setServiceForm({ name: "", description: "", photos: ["", "", ""] });
      setIsAddingService(false);
    }
  };

  const handleEditService = (serviceId) => {
    const service = data.services.find((s) => s.id === serviceId);
    if (service) {
      setServiceForm({
        name: service.name,
        description: service.description,
        photos: service.photos || ["", "", ""],
      });
      setEditingService(serviceId);
      setIsAddingService(true);
    }
  };

  const handleUpdateService = () => {
    if (editingService && serviceForm.name && serviceForm.description) {
      const updatedServices = data.services.map((service) =>
        service.id === editingService ? { ...service, ...serviceForm } : service
      );
      updateData("services", updatedServices);
      setServiceForm({ name: "", description: "", photos: ["", "", ""] });
      setIsAddingService(false);
      setEditingService(null);
    }
  };

  const handleDeleteService = (serviceId) => {
    const updatedServices = data.services.filter(
      (service) => service.id !== serviceId
    );
    updateData("services", updatedServices);
  };

  const handlePhotoUpload = (index, file) => {
    // In a real app, you would upload the file and get a URL
    // For demo purposes, we'll use a placeholder
    const newPhotos = [...serviceForm.photos];
    newPhotos[index] = "/placeholder.svg?height=150&width=200";
    setServiceForm({ ...serviceForm, photos: newPhotos });
  };

  const handlePhotoRemove = (index) => {
    const newPhotos = [...serviceForm.photos];
    newPhotos[index] = "";
    setServiceForm({ ...serviceForm, photos: newPhotos });
  };

  const addSamplePhoto = (index) => {
    const newPhotos = [...serviceForm.photos];
    newPhotos[index] = "/placeholder.svg?height=150&width=200";
    setServiceForm({ ...serviceForm, photos: newPhotos });
  };

  const cancelForm = () => {
    setServiceForm({ name: "", description: "", photos: ["", "", ""] });
    setIsAddingService(false);
    setEditingService(null);
  };

  return (
    <div>
      <div className="mb-4">
        <h5 className="fw-semibold mb-3">Your Services</h5>
        <p className="text-muted mb-4">
          Add the services you offer with photos to showcase your work
        </p>
      </div>

      {/* Existing Services */}
      {data.services.length > 0 && (
        <div className="mb-4">
          <h6 className="fw-medium mb-3">Current Services</h6>
          {data.services.map((service) => (
            <div key={service.id} className="card mb-3">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div className="flex-grow-1">
                    <h6 className="card-title">{service.name}</h6>
                    <p className="card-text text-muted small">
                      {service.description}
                    </p>
                  </div>
                  <div className="d-flex gap-2">
                    <button
                      className="btn btn-outline-primary btn-sm"
                      onClick={() => handleEditService(service.id)}
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => handleDeleteService(service.id)}
                    >
                      <Trash2 size={16} />
                    </button>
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
                                height: "100px",
                                objectFit: "cover",
                                width: "100%",
                              }}
                            />
                          </div>
                        )
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add/Edit Service Form */}
      {isAddingService ? (
        <div className="card mb-4">
          <div className="card-header">
            <h6 className="card-title mb-0">
              {editingService ? "Edit Service" : "Add New Service"}
            </h6>
          </div>
          <div className="card-body">
            <div className="mb-3">
              <label htmlFor="serviceName" className="form-label">
                Service Name *
              </label>
              <input
                type="text"
                className="form-control"
                id="serviceName"
                value={serviceForm.name}
                onChange={(e) =>
                  setServiceForm({ ...serviceForm, name: e.target.value })
                }
                placeholder="e.g., Website Design, Hair Cut, Oil Change"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="serviceDescription" className="form-label">
                Description *
              </label>
              <textarea
                className="form-control"
                id="serviceDescription"
                rows="3"
                value={serviceForm.description}
                onChange={(e) =>
                  setServiceForm({
                    ...serviceForm,
                    description: e.target.value,
                  })
                }
                placeholder="Describe what this service includes..."
              ></textarea>
            </div>

            {/* Photo Upload Fields */}
            <div className="mb-3">
              <label className="form-label">Service Photos</label>
              <p className="small text-muted mb-3">
                Upload up to 3 photos to showcase this service
              </p>
              <div className="row g-3">
                {[0, 1, 2].map((index) => (
                  <div key={index} className="col-md-4">
                    <div
                      className="border rounded p-3 text-center"
                      style={{ minHeight: "150px" }}
                    >
                      {serviceForm.photos[index] ? (
                        <div className="position-relative">
                          <img
                            src={
                              serviceForm.photos[index] || "/placeholder.svg"
                            }
                            alt={`Service photo ${index + 1}`}
                            className="img-fluid rounded mb-2"
                            style={{
                              height: "100px",
                              objectFit: "cover",
                              width: "100%",
                            }}
                          />
                          <button
                            type="button"
                            className="btn btn-danger btn-sm position-absolute top-0 end-0"
                            style={{ transform: "translate(25%, -25%)" }}
                            onClick={() => handlePhotoRemove(index)}
                          >
                            <X size={12} />
                          </button>
                        </div>
                      ) : (
                        <div>
                          <Upload size={32} className="text-muted mb-2" />
                          <p className="small text-muted mb-2">
                            Photo {index + 1}
                          </p>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) =>
                              e.target.files[0] &&
                              handlePhotoUpload(index, e.target.files[0])
                            }
                            className="d-none"
                            id={`photo-${index}`}
                          />
                          <div className="d-flex flex-column gap-1">
                            <label
                              htmlFor={`photo-${index}`}
                              className="btn btn-outline-primary btn-sm"
                            >
                              Choose File
                            </label>
                            <button
                              type="button"
                              className="btn btn-outline-secondary btn-sm"
                              onClick={() => addSamplePhoto(index)}
                            >
                              Sample
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="d-flex gap-2">
              <button
                className="btn btn-primary"
                onClick={
                  editingService ? handleUpdateService : handleAddService
                }
                disabled={!serviceForm.name || !serviceForm.description}
              >
                {editingService ? "Update Service" : "Add Service"}
              </button>
              <button
                className="btn btn-outline-secondary"
                onClick={cancelForm}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button
          className="btn btn-outline-primary w-100 mb-4"
          style={{ borderStyle: "dashed" }}
          onClick={() => setIsAddingService(true)}
        >
          <Plus size={16} className="me-2" />
          Add Service
        </button>
      )}

      <div className="d-flex justify-content-between">
        <button className="btn btn-outline-secondary" onClick={onPrev}>
          Previous
        </button>
        <button
          className="btn btn-primary"
          onClick={onNext}
          disabled={data.services.length === 0}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
