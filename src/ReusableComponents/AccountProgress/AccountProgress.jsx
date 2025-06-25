import React from "react";
import "./AccountProgress.scss";
import { FormatUSD } from "../../utils/helpers/string";

const AccountProgress = ({ current = 480.46, target = 2500, timer = null }) => {
  const progress = Math.min((current / target) * 100, 100).toFixed(2);

  return (
    <div className="account-progress-container">
      {timer && (
        <div className="timer">
          Timer Reset In: <span>{timer}</span>
        </div>
      )}

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
        <div className="progress-thumb" style={{ left: `${progress}%` }}></div>
      </div>

      <div className="labels">
        <span>{FormatUSD(current)}</span>
        <span>{FormatUSD(target)}</span>
      </div>
    </div>
  );
};

export default AccountProgress;
