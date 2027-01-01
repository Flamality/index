import React, { useState } from "react";
import "./Coursel.css";
import Button from "../buttons/Button/Button";
import ButtonGroup from "../buttons/ButtonGroup/ButtonGroup";
import { FaLeftLong, FaRightLong } from "react-icons/fa6";

export default function LoopCarousel({ items }) {
  // Clone last item at the start, and first item at the end
  const extendedItems = [items[items.length - 1], ...items, items[0]];

  const [currentIndex, setCurrentIndex] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isLocked, setIsLocked] = useState(false);

  const handleNext = () => {
    if (isLocked) return;
    setIsLocked(true);
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev + 1);
  };

  const handlePrev = () => {
    if (isLocked) return;
    setIsLocked(true);
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev - 1);
  };

  const handleTransitionEnd = () => {
    setIsLocked(false);

    // If on the cloned first slide (end), snap to the real first slide
    if (currentIndex === extendedItems.length - 1) {
      setIsTransitioning(false);
      setCurrentIndex(1);
    }

    // If on the cloned last slide (start), snap to the real last slide
    if (currentIndex === 0) {
      setIsTransitioning(false);
      setCurrentIndex(extendedItems.length - 2);
    }
  };

  return (
    <div className="carousel-wrapper">
      <div
        className="carousel-track"
        onTransitionEnd={handleTransitionEnd}
        style={{
          transform: `translateX(-${currentIndex * 100}%)`,
          transition: isTransitioning ? "transform 0.4s ease-in-out" : "none",
        }}
      >
        {extendedItems.map((item, idx) => (
          <div className="carousel-slide" key={idx}>
            {item}
          </div>
        ))}
      </div>
      <div className="carousel-buttons">
        <Button leading={<FaLeftLong />} onClick={handlePrev}></Button>
        <Button leading={<FaRightLong />} onClick={handleNext}></Button>
      </div>
    </div>
  );
}
