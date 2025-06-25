import React from "react";
import "./ConsistencyScore.scss";

const ConsistencyScore = ({ score = null }) => {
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
