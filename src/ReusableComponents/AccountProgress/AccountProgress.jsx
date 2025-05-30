import React from "react";
import "./AccountProgress.scss";

const AccountProgress = ({ current = 480.46, target = 2500, timer = "16:13:04" }) => {
  const progress = Math.min((current / target) * 100, 100).toFixed(2);

  return (
    <div className="account-progress-container">
      <div className="timer">Timer Reset In: <span>{timer}</span></div>

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
        <div className="progress-thumb" style={{ left: `${progress}%` }}></div>
      </div>

      <div className="labels">
        <span>${current.toFixed(2)}</span>
        <span>${target}</span>
      </div>
    </div>
  );
};

export default AccountProgress;
