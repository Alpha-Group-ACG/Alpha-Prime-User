import React, { useState, useEffect } from "react";
import "./Achievements.scss";
import { Flex, Modal, Spin } from "antd";
import BorderButton from "../../../ReusableComponents/Button/BorderButton/BorderButton";
import { ReactComponent as FullScreenIcon } from "../../../Assets/Icons/FullScreenIcon.svg";
import NormalButton from "../../../ReusableComponents/Button/NormalButton/NormalButton";
import { getCertificatesList } from "../../../utils/apis/profile";
import { useSelector } from "react-redux";

const Achievements = () => {
  const [fullscreenVisible, setFullscreenVisible] = useState(false);
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(false);
  const { idToken } = useSelector((state) => state.auth);

  useEffect(() => {
    const fetchCertificates = async () => {
      setLoading(true);
      try {
        const data = await getCertificatesList(idToken);
        console.log("data1", data);
        setCertificates(data?.data);
      } catch (error) {
        setCertificates([]);
      } finally {
        setLoading(false);
      }
    };
    if (idToken) fetchCertificates();
  }, [idToken]);

  const openFullscreen = (certificate) => {
    setSelectedCertificate(certificate);
    setFullscreenVisible(true);
  };

  const closeFullscreen = () => {
    setFullscreenVisible(false);
    setSelectedCertificate(null);
  };

  console.log("certificates", certificates);

  return (
    <>
      <Flex className="achievements">
        {loading ? (
          <Spin style={{ margin: "auto" }} />
        ) : certificates.length === 0 ? (
          <p className="no-certificates" style={{ margin: "auto" }}>
            No certificates found.
          </p>
        ) : (
          certificates?.map((cert) => (
            <Flex className="certificates" key={cert.id}>
              <Flex className="certificate-images">
                <Flex
                  className="full-screen-image"
                  onClick={() => openFullscreen(cert)}
                >
                  <FullScreenIcon />
                </Flex>
                <Flex className="down-part">
                  <p>{`${cert.user_email}`}</p>
                </Flex>
              </Flex>
              <BorderButton
                text="Download"
                onClick={() => window.open(cert.download, "_blank")}
              />
            </Flex>
          ))
        )}
      </Flex>

      {/* Fullscreen Modal */}
      <Modal
        open={fullscreenVisible}
        footer={null}
        closable={false}
        onCancel={closeFullscreen}
        width={800}
        wrapClassName="certificate-fullscreen-modal"
        maskStyle={{
          backdropFilter: "blur(6px)",
          backgroundColor: "rgba(0, 0, 0, 0.6)",
        }}
      >
        <Flex className="fullscreen-content">
          <Flex className="fullscreen-Certificate">
            {/* Add actual certificate image here if available: <img src={selectedCertificate?.image} ... /> */}
            <Flex className="down-part">
              <p>{`Certificate #${selectedCertificate?.id}`}</p>
              <p>{`Account: ${selectedCertificate?.account_login_id}`}</p>
              <p>{`Payout: $${selectedCertificate?.payout_amount}`}</p>
              <p>{`Date: ${
                selectedCertificate?.created_at
                  ? new Date(selectedCertificate.created_at).toLocaleString()
                  : ""
              }`}</p>
            </Flex>
          </Flex>
          <Flex className="buttons">
            <BorderButton text="Cancel" onClick={closeFullscreen} />
            <NormalButton
              text="Download"
              onClick={() =>
                window.open(selectedCertificate?.download, "_blank")
              }
            />
          </Flex>
        </Flex>
      </Modal>
    </>
  );
};

export default Achievements;
