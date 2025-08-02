"use client";

import { useState } from "react";
import { Upload, X, ImageIcon } from "lucide-react";

export default function PhotosStep({ data, updateData, onNext, onPrev }) {
  const [dragActive, setDragActive] = useState(false);

  const handleAddPhoto = (url, caption = "") => {
    const newPhoto = {
      id: Date.now().toString(),
      url,
      caption,
    };
    updateData("photos", [...data.photos, newPhoto]);
  };

  const handleRemovePhoto = (photoId) => {
    const updatedPhotos = data.photos.filter((photo) => photo.id !== photoId);
    updateData("photos", updatedPhotos);
  };

  const handleUpdateCaption = (photoId, caption) => {
    const updatedPhotos = data.photos.map((photo) =>
      photo.id === photoId ? { ...photo, caption } : photo
    );
    updateData("photos", updatedPhotos);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    handleAddPhoto("/placeholder.svg?height=200&width=300", "Uploaded image");
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      for (let i = 0; i < e.target.files.length; i++) {
        handleAddPhoto(
          "/placeholder.svg?height=200&width=300",
          `Image ${i + 1}`
        );
      }
    }
  };

  const addSamplePhotos = () => {
    const samplePhotos = [
      {
        url: "/placeholder.svg?height=200&width=300",
        caption: "Business exterior",
      },
      {
        url: "/placeholder.svg?height=200&width=300",
        caption: "Interior view",
      },
      { url: "/placeholder.svg?height=200&width=300", caption: "Team photo" },
    ];
    samplePhotos.forEach((photo) => handleAddPhoto(photo.url, photo.caption));
  };

  return (
    <div>
      <div className="mb-4">
        <h5 className="fw-semibold mb-3">Business Photos</h5>
        <p className="text-muted mb-4">
          Add photos to showcase your business, products, or services
        </p>
      </div>

      {/* Upload Area */}
      <div
        className={`photo-upload-area mb-4 ${dragActive ? "drag-active" : ""}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <Upload size={48} className="text-muted mb-3" />
        <h6 className="mb-2">Upload Photos</h6>
        <p className="text-muted mb-3">
          Drag and drop your images here, or click to browse
        </p>
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleFileInput}
          className="d-none"
          id="photo-upload"
        />
        <div className="d-flex gap-2 justify-content-center">
          <label htmlFor="photo-upload" className="btn btn-primary">
            Choose Files
          </label>
          <button
            className="btn btn-outline-secondary"
            onClick={addSamplePhotos}
          >
            Add Sample Photos
          </button>
        </div>
      </div>

      {/* Photo Gallery */}
      {data.photos.length > 0 && (
        <div className="mb-4">
          <h6 className="fw-medium mb-3">Your Photos ({data.photos.length})</h6>
          <div className="row g-3 photo-gallery">
            {data.photos.map((photo) => (
              <div key={photo.id} className="col-md-4">
                <div className="card">
                  <div className="position-relative">
                    <img
                      src={photo.url || "/placeholder.svg"}
                      alt={photo.caption}
                    />
                    <button
                      className="btn btn-danger btn-sm position-absolute top-0 end-0 m-2"
                      onClick={() => handleRemovePhoto(photo.id)}
                    >
                      <X size={16} />
                    </button>
                  </div>
                  <div className="card-body p-2">
                    <input
                      type="text"
                      className="form-control form-control-sm"
                      value={photo.caption}
                      onChange={(e) =>
                        handleUpdateCaption(photo.id, e.target.value)
                      }
                      placeholder="Add a caption..."
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {data.photos.length === 0 && (
        <div className="text-center py-5">
          <ImageIcon size={64} className="text-muted mb-3" />
          <p className="text-muted">No photos added yet</p>
        </div>
      )}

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
