import { useState } from "react";
import { Flex, Tooltip, message } from "antd";
import "./CopyCard.scss";
import defaultCopyIcon from "../../Assets/Icons/CopyIcon.svg";
import CustomNotification from "../CustomNotification/CustomNotification";

const CopyCard = ({
  copyText,
  className = "",
  classNameText = "",
  rightIcon = defaultCopyIcon,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!copyText) {
      return;
    }
    try {
      await navigator.clipboard.writeText(copyText);
      setCopied(true);
      CustomNotification.show("Copied to clipboard!", 200);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      CustomNotification.show("Failed to copy.", 400);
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
