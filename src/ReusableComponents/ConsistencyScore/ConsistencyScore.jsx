import React from "react";
import "./ConsistencyScore.scss";

const ConsistencyScore = ({ score = 60 }) => {
  const passed = score >= 50;

  return (
    <div className="consistency-score-container">
      {/* <div className="consistency-score-header">
        <div className={`badge ${passed ? "passed" : "failed"}`}>
          {passed ? "Passed" : "Failed"}
        </div>
      </div> */}

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${score}%` }} />
      </div>
    </div>
  );
};

export default ConsistencyScore;
