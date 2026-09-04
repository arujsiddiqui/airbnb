import { useEffect, useMemo, useState } from "react";
import {
  FaCamera,
  FaChevronLeft,
  FaChevronRight,
  FaTimes,
} from "react-icons/fa";
import "./Gallery.css";

function Gallery({ property }) {
  const images = useMemo(() => {
    if (property.images?.length) {
      return [
        property.image,
        ...property.images.filter(
          (img) => img !== property.image
        ),
      ];
    }

    return [property.image];
  }, [property]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  const selectedImage = images[currentIndex];

  useEffect(() => {
    // Reset the gallery whenever the user opens a different property.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCurrentIndex(0);
    setIsOpen(false);
  }, [property.id]);

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + images.length) % images.length
    );
  };

  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }

      if (e.key === "ArrowRight") {
        nextImage();
      }

      if (e.key === "ArrowLeft") {
        prevImage();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  // Navigation helpers intentionally stay local to this component.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  return (
    <div className="gallery-container">
      <div className="gallery-grid">

        <div className="main-image-container">
          <img
            src={selectedImage}
            alt={property.place}
            className="main-image"
            loading="lazy"
            onClick={() => setIsOpen(true)}
          />
        </div>

        <div className="side-images">
          {images.slice(1, 5).map((img, index) => (
            <img
              key={index}
              src={img}
              loading="lazy"
              alt={`${property.place}-${index}`}
              className={`side-image ${
                currentIndex === index + 1
                  ? "active"
                  : ""
              }`}
              onClick={() => {
                setCurrentIndex(index + 1);
                setIsOpen(true);
              }}
            />
          ))}
        </div>

      </div>

      <button
        className="show-all-btn"
        onClick={() => setIsOpen(true)}
      >
        <FaCamera />
        <span>Show all photos</span>
      </button>

      {isOpen && (

        <div
          className="gallery-modal"
          onClick={() => setIsOpen(false)}
        >

<div
  className="gallery-content"
  onClick={(e) => e.stopPropagation()}
>

            <div className="image-counter">
              {currentIndex + 1} / {images.length}
            </div>

            <button
              className="close-btn"
              onClick={(e) => {
                e.stopPropagation();
                setIsOpen(false);
              }}
            >
              <FaTimes />
            </button>

            {images.length > 1 && (
              <>
                <button
                  className="nav-btn left"
                  onClick={(e) => {
                    e.stopPropagation();
                    prevImage();
                  }}
                >
                  <FaChevronLeft />
                </button>

                <button
                  className="nav-btn right"
                  onClick={(e) => {
                    e.stopPropagation();
                    nextImage();
                  }}
                >
                  <FaChevronRight />
                </button>
              </>
            )}

         <div
  className="modal-image-wrapper"
  onClick={(e) => {
    e.stopPropagation();
  }}
>
              <img
                src={selectedImage}
                alt={property.place}
                className="modal-image"
              />
            </div>

          <div
  className="modal-thumbnails"
  onClick={(e) => {
    e.stopPropagation();
  }}
>
              {images.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  loading="lazy"
                  alt={`${property.place}-${index}`}
                  className={`modal-thumb ${
                    currentIndex === index
                      ? "active"
                      : ""
                  }`}
                  onClick={() =>
                    setCurrentIndex(index)
                  }
                />
              ))}
            </div>

          </div>

        </div>

      )}
    </div>
  );
}

export default Gallery;