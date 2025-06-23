import React from "react";
import "./LoaderOverlay.scss";
import { Bouncy } from "ldrs/react";
import "ldrs/react/Bouncy.css";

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
        <Bouncy size="70" speed="1.75" color="#B38A2B" />
        <h1>{desc}</h1>
      </div>
    </div>
  );
}

export default LoaderOverlay;
