import React from "react";
import { Button } from "antd";
import "./StatusButton.scss";

const STATUS_STYLE_MAP = {
  "In Progress": {
    borderColor: "#DBAE29",
    backgroundColor: "rgba(219, 174, 41, 0.10)",
  },
  "In Review": {
    borderColor: "#DBAE29",
    backgroundColor: "rgba(219, 174, 41, 0.10)",
  },
  in_progress: {
    borderColor: "#DBAE29",
    backgroundColor: "rgba(219, 174, 41, 0.10)",
  },
  Approved: {
    borderColor: "#39912F",
    backgroundColor: "rgba(57, 145, 47, 0.10)",
  },
  New: {
    borderColor: "#2976DB",
    backgroundColor: "rgba(41, 118, 219, 0.10)",
  },
  Dismissed: {
    borderColor: "#CB2F2E",
    backgroundColor: "rgba(203, 47, 46, 0.10)",
  },
  Reject: {
    borderColor: "#CB2F2E",
    backgroundColor: "rgba(203, 47, 46, 0.10)",
  },
  Flagged: {
    borderColor: "#D27033",
    backgroundColor: "rgba(210, 112, 51, 0.10)",
  },
  Success: {
    borderColor: "#39912F",
    backgroundColor: "rgba(57, 145, 47, 0.10)",
  },
  Accepted: {
    borderColor: "#39912F",
    backgroundColor: "rgba(57, 145, 47, 0.10)",
  },
  Rejected: {
    borderColor: "#CB2F2E",
    backgroundColor: "rgba(203, 47, 46, 0.10)",
  },
  Accept: {
    borderColor: "#39912F",
    backgroundColor: "rgba(57, 145, 47, 0.10)",
  },
  Active: {
    borderColor: "#39912F",
    backgroundColor: "rgba(57, 145, 47, 0.10)",
  },

  Passed: {
    borderColor: "#39912F",
    backgroundColor: "rgba(57, 145, 47, 0.10)",
  },
  Pass: {
    borderColor: "#39912F",
    backgroundColor: "rgba(57, 145, 47, 0.10)",
  },
  Failed: {
    borderColor: "#CB2F2E",
    backgroundColor: "rgba(203, 47, 46, 0.10)",
  },
  Inactive: {
    borderColor: "#CB2F2E",
    backgroundColor: "rgba(203, 47, 46, 0.10)",
  },
  Successful: {
    borderColor: "#39912F",
    backgroundColor: "rgba(57, 145, 47, 0.10)",
  },
  blocked_for_payout: {
    borderColor: "#CB2F2E",
    backgroundColor: "rgba(203, 47, 46, 0.10)",
  },
};

const StatusButton = ({
  text = "Status",
  onClick,
  borderRadius = 43,
  controlHeight = 30,
  width = "fit-content",
  style = {},
  leftIcon,
  rightIcon,
  ...restProps
}) => {
  const statusKey = Object.keys(STATUS_STYLE_MAP).find(
    (key) => key.toLowerCase() === String(text).trim().toLowerCase()
  );

  const { borderColor, backgroundColor } = STATUS_STYLE_MAP[statusKey] || {
    borderColor: "#6B7280",
    backgroundColor: "rgba(107, 114, 128, 0.15)",
  };

  const mergedStyle = {
    border: `1px solid ${borderColor}`,
    "--status-clr": borderColor,
    borderRadius,
    height: controlHeight,
    width: width,
    color: "var(--status-clr)",
    // color: borderColor,
    backgroundColor: backgroundColor,
    ...style,
  };

  return (
    <div
      className="custom-status-button"
      style={{
        width: width,
        height: controlHeight,
        // background: backgroundColor,
      }}
    >
      <Button style={mergedStyle} onClick={onClick} {...restProps}>
        {leftIcon && <span className="icon">{leftIcon}</span>}
        {String(text)
          .replace(/_/g, " ")
          .replace(/\b\w/g, (c) => c.toUpperCase())}
        {rightIcon && <span className="icon">{rightIcon}</span>}
      </Button>
    </div>
  );
};

export default StatusButton;
