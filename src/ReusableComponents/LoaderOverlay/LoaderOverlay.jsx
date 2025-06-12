import React from "react";
import "./LoaderOverlay.scss";
import logo from "../../Assets/Images/Logo.png";

function LoaderOverlay({ desc = "Loading...", isLoading }) {
  React.useEffect(() => {
    document.body.style.overflow = isLoading ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isLoading]);

  if (!isLoading) return null;

  return (
    <div className="custom-loader-overlay">
      <div className="custom-loader-container">
        <img src={logo} alt="Platform Logo" className="rotating-logo" />
        <h1>{desc}</h1>
      </div>
    </div>
  );
}

export default LoaderOverlay;
