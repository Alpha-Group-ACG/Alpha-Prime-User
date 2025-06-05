import React, { useState } from "react";
import { Flex, Tooltip, message } from "antd";
import "./CopyCard.scss";
import defaultCopyIcon from "../../Assets/Icons/CopyIcon.svg";

const CopyCard = ({
  copyText = "12345",
  className = "",
  classNameText = "",
  rightIcon = defaultCopyIcon, // NEW PROP: fallback to default
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(copyText);
      setCopied(true);
      message.success("Copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      message.error("Failed to copy.");
    }
  };

  return (
    <Flex
      className={`copy-card-container ${className}`}
      align="center"
      gap="small"
    >
      {/* <p className={`copy-text ${classNameText}`}>{copyText}</p> */}
      <Tooltip title={copied ? "Copied!" : "Copy"} trigger="hover">
        <img
          src={rightIcon}
          alt="copy"
          className="copy-icon"
          onClick={handleCopy}
          style={{
            cursor: "pointer",
          }}
        />
      </Tooltip>
    </Flex>
  );
};

export default CopyCard;
