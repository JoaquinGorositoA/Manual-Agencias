import React, { useState } from "react";

export default function VideoCarousel({ videos }) {
  const [current, setCurrent] = useState(0);

  const nextVideo = () => setCurrent((current + 1) % videos.length);
  const prevVideo = () => setCurrent((current - 1 + videos.length) % videos.length);

  // --- STYLES ---
  const arrowBase = {
    position: "absolute",
    top: "50%",
    transform: "translateY(-50%)",
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    background: "rgba(255,255,255,0.9)",
    border: "1px solid #ddd",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    transition: "all 0.2s ease",
    boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
    zIndex: 10,
  };

  return (
    <div
      style={{
        position: "relative",
        width: "360px",
        margin: "2.5rem auto",
        textAlign: "center",
      }}
    >
      {/* LEFT ARROW */}
      <button
        onClick={prevVideo}
        style={{ ...arrowBase, left: "-50px" }}
        aria-label="Anterior"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path
            d="M15 19l-7-7 7-7"
            stroke="#333"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* VIDEO */}
      <div
        style={{
          width: "100%",
          borderRadius: "16px",
          overflow: "hidden",
          boxShadow: "0 8px 20px rgba(0,0,0,0.20)",
          backgroundColor: "transparent",
        }}
      >
        <video
          src={videos[current]}
          controls
          style={{
            width: "100%",
            backgroundColor: "transparent",
            display: "block",
          }}
        />
      </div>

      {/* RIGHT ARROW */}
      <button
        onClick={nextVideo}
        style={{ ...arrowBase, right: "-50px" }}
        aria-label="Siguiente"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path
            d="M9 5l7 7-7 7"
            stroke="#333"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* Indicator */}
      <div style={{ marginTop: "10px", fontSize: "14px", color: "#555" }}>
        {current + 1} / {videos.length}
      </div>
    </div>
  );
}
