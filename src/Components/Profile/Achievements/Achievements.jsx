import React, { useState } from "react";
import "./Achievements.scss";
import { Flex, Modal } from "antd";
import BorderButton from "../../../ReusableComponents/Button/BorderButton/BorderButton";
import { ReactComponent as FullScreenIcon } from "../../../Assets/Icons/FullScreenIcon.svg";
import NormalButton from "../../../ReusableComponents/Button/NormalButton/NormalButton";

const Achievements = () => {
  const [fullscreenVisible, setFullscreenVisible] = useState(false);
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  const certificates = [
    { id: "Certificate@89734", image: "#", download: "#" },
    { id: "Certificate@89456", image: "#", download: "#" },
    { id: "Certificate@89333", image: "#", download: "#" },
    { id: "Certificate@89211", image: "#", download: "#" },
  ];

  const openFullscreen = (certificate) => {
    setSelectedCertificate(certificate);
    setFullscreenVisible(true);
  };

  const closeFullscreen = () => {
    setFullscreenVisible(false);
    setSelectedCertificate(null);
  };

  return (
    <>
      <Flex className="achievements">
        {certificates.map((cert) => (
          <Flex className="certificates" key={cert.id}>
            <Flex className="certificate-images">
              <Flex
                className="full-screen-image"
                onClick={() => openFullscreen(cert)}
              >
                <FullScreenIcon />
              </Flex>
              <Flex className="down-part">
                <p>{cert.id}</p>
              </Flex>
            </Flex>
            <BorderButton text="Download" />
          </Flex>
        ))}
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
            {/* Add actual certificate image here */}
            {/* <img
              src={selectedCertificate?.image}
              alt={selectedCertificate?.id}
              className="certificate-image"
            /> */}
            <Flex className="down-part">
              <p>{selectedCertificate?.id}</p>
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
