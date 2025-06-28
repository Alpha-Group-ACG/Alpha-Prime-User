import { useState } from "react";
import { Flex, Tooltip, message } from "antd";
import { CopyToClipboard } from "react-copy-to-clipboard";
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

  const handleCopy = () => {
    if (!copyText) {
      return;
    }
    setCopied(true);
    CustomNotification.show("Copied to clipboard!", 200);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyError = () => {
    CustomNotification.show("Failed to copy.", 400);
  };

  return (
    <Flex
      className={`copy-card-container ${className}`}
      align="center"
      gap="small"
    >
      <Tooltip title={copied ? "Copied!" : "Copy"} trigger="hover">
        <CopyToClipboard text={copyText} onCopy={handleCopy} onError={handleCopyError}>
          <img
            src={rightIcon}
            alt="copy"
            className="copy-icon"
            style={{ cursor: "pointer" }}
          />
        </CopyToClipboard>
      </Tooltip>
    </Flex>
  );
};

export default CopyCard;
