import React, { useState } from "react";
import { Modal, Flex, message } from "antd";
import { CloseOutlined } from "@ant-design/icons";
import NormalButton from "../../../ReusableComponents/Button/NormalButton/NormalButton";
import { ReactComponent as CheckedIcon } from "../../../Assets/Icons/CheckedIcon.svg";

const ShareModal = ({ isModalOpen, setIsModalOpen, onClose }) => {
  const [linkGenerated, setLinkGenerated] = useState(false);
  const [generateClickedOnce, setGenerateClickedOnce] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCancel = () => {
    setLinkGenerated(false);
    setGenerateClickedOnce(false);
    setCopied(false);
    if (onClose) onClose();
    setIsModalOpen(false);  
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText("https://www.figma.com/design");
      setCopied(true);
      message.success("Copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      message.error("Failed to copy.");
    }
  };

  return (
    <Modal
      open={isModalOpen}
      footer={null}
      className="share-modal"
      closable={false}
      onCancel={handleCancel}
      title={
        <Flex justify="space-between" align="center">
          <span>Share</span>
          <CloseOutlined
            onClick={handleCancel}
            style={{ fontSize: 18, cursor: "pointer", color: "#999" }}
          />
        </Flex>
      }
    >
      <p className="changeable-text">
        {!linkGenerated
          ? "Link not generated before. To share, generate link."
          : generateClickedOnce
          ? "Link is already generated. Click Copy Link and share."
          : "Link generated. Click Copy Link and share."}
      </p>

      {!generateClickedOnce && (
        <Flex className="general-button">
          <NormalButton
            text="Generate"
            width="120px"
            onClick={() =>
              !linkGenerated
                ? setLinkGenerated(true)
                : setGenerateClickedOnce(true)
            }
          />
        </Flex>
      )}

      {linkGenerated && (
        <Flex className="generate-link-box">
          <p>https://www.figma.com/design</p>
          <NormalButton
            text={copied ? "Copied" : "Copy"}
            onClick={handleCopy}
            suffixIcon={copied ? <CheckedIcon /> : null}
          />
        </Flex>
      )}
    </Modal>
  );
};

export default ShareModal;
