import React, { useEffect, useState } from "react";
import { Modal, Flex, message, Drawer } from "antd";
import { CloseOutlined } from "@ant-design/icons";
import { CopyToClipboard } from "react-copy-to-clipboard";
import NormalButton from "../../../ReusableComponents/Button/NormalButton/NormalButton";
import { ReactComponent as CheckedIcon } from "../../../Assets/Icons/CheckedIcon.svg";
import { useSelector } from "react-redux";
import { updateAccountMetrics } from "../../../utils/apis/metrics";
import CustomNotification from "../../../ReusableComponents/CustomNotification/CustomNotification";
import "./ShareModal.scss";

const ShareModal = ({ isModalOpen, setIsModalOpen, onClose }) => {
  const { idToken } = useSelector((state) => state.auth);
  const accountMetrics = useSelector((state) => state.accountMetrics);
  const login_id = accountMetrics?.data?.metrics?.login_id;
  const is_public = accountMetrics?.data?.metrics?.is_public;

  const [isPublic, setIsPublic] = useState(is_public || false);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  // Update state if metrics change
  useEffect(() => {
    setIsPublic(is_public || false);
  }, [is_public]);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const metricsUrl = login_id
    ? `${window.location.origin}/public-account-stats/${login_id}`
    : "";

  const handleCancel = () => {
    setCopied(false);
    if (onClose) onClose();
    setIsModalOpen(false);
  };

  const handleCopy = () => {
    setCopied(true);
    CustomNotification.show("Copied to clipboard!", 200);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleToggleLink = async () => {
    if (!login_id) return;
    setLoading(true);
    try {
      const response = await updateAccountMetrics(idToken, login_id, {
        is_public: !isPublic,
        public_permissions: !isPublic ? [1] : [],
      });
      console.log(response, "responseresponse");
      setIsPublic(response?.is_public || !isPublic);
      CustomNotification.show(
        response?.data?.is_public ? response?.message : "Link disabled.",
        200
      );
    } catch (error) {
      CustomNotification.show("Failed to update link status.", 400);
    } finally {
      setLoading(false);
    }
  };

  const modalContent = (
    <>
      <p className="changeable-text">
        {!isPublic
          ? "Link not generated before. To share, generate link."
          : "Link generated. Click Copy Link and share."}
      </p>

      {!isPublic && (
        <Flex className="general-button">
          <NormalButton
            text={loading ? "Generating..." : "Generate"}
            width="120px"
            onClick={handleToggleLink}
            disabled={loading}
          />
        </Flex>
      )}

      {isPublic && (
        <>
          <Flex className="generate-link-box">
            <p>{metricsUrl.slice(0, 30) + "..."}</p>
            <CopyToClipboard text={metricsUrl} onCopy={handleCopy}>
              <div>
                <NormalButton
                  text={copied ? "Copied" : "Copy"}
                  suffixIcon={copied ? <CheckedIcon /> : null}
                />
              </div>
            </CopyToClipboard>
          </Flex>
          <Flex className="general-button" style={{ marginTop: 16 }}>
            <NormalButton
              text={loading ? "Disabling..." : "Disable Link"}
              width="120px"
              className="disabled-link"
              onClick={handleToggleLink}
              disabled={loading}
              danger
            />
          </Flex>
        </>
      )}
    </>
  );

  return isMobile ? (
    <Drawer
      open={isModalOpen}
      onClose={handleCancel}
      title={
        <Flex justify="space-between" align="center">
          <span>Share</span>
          <CloseOutlined
            onClick={handleCancel}
            style={{ fontSize: 18, cursor: "pointer", color: "#999" }}
          />
        </Flex>
      }
      placement="bottom"
      height="auto"
      className="share-modal"
      closable={false}
    >
      {modalContent}
    </Drawer>
  ) : (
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
      {modalContent}
    </Modal>
  );
};

export default ShareModal;
