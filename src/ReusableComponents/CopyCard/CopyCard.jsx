import { useState } from "react";
import { Flex, Tooltip, message } from "antd";
import "./CopyCard.scss";
import defaultCopyIcon from "../../Assets/Icons/CopyIcon.svg";

const CopyCard = ({
  copyText,
  className = "",
  classNameText = "",
  rightIcon = defaultCopyIcon,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!copyText) {
      message.warning("No text to copy.");
      return;
    }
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
      <Tooltip title={copied ? "Copied!" : "Copy"} trigger="hover">
        <img
          src={rightIcon}
          alt="copy"
          className="copy-icon"
          onClick={handleCopy}
          style={{ cursor: "pointer" }}
        />
      </Tooltip>
    </Flex>
  );
};

export default CopyCard;
