import React, { useEffect, useState } from "react";
import "./Verification.scss";
import { Flex, Modal } from "antd";
import BorderButton from "../../../ReusableComponents/Button/BorderButton/BorderButton";
import { ReactComponent as DeelIcon } from "../../../Assets/Icons/VerificationDeel.svg";
import { ReactComponent as BankICon } from "../../../Assets/Icons/VerificationBank.svg";
import { ReactComponent as VisaIcon } from "../../../Assets/Icons/VisaIcon.svg";
import { ReactComponent as PaypalIcon } from "../../../Assets/Icons/PaypalIcon.svg";
import { ReactComponent as EditIcon } from "../../../Assets/Icons/Editicon.svg";
import InputField from "../../../ReusableComponents/InputField/InputField";
import NormalButton from "../../../ReusableComponents/Button/NormalButton/NormalButton";
import {
  paymentGetRequest,
  verificationPostRequest,
} from "../../../utils/apis/payout";
import { useSelector } from "react-redux";

const Verification = () => {
  const [paymentMode, setPaymentMode] = useState("deel");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const showModal = () => {
    setIsModalOpen(true);
  };
  const handleOk = () => {
    setIsModalOpen(false);
  };
  const handleCancel = () => {
    setIsModalOpen(false);
  };
  const { idToken } = useSelector((state) => state.auth);
  const [profileDetails, setProfileDetails] = useState({});

  const fetchProfileDetails = async () => {
    try {
      const response = await paymentGetRequest(idToken, paymentMode);
      if (response && response.data) {
        setProfileDetails(response.data?.data);
      }
    } catch (error) {}
  };
  useEffect(() => {
    fetchProfileDetails();
  }, [paymentMode]);

  const handleDetailChange = (key, value) => {
    setProfileDetails((prev) => ({ ...prev, [key]: value }));
  };
  const handleAddressChange = (key, value) => {
    setProfileDetails((prev) => ({
      ...prev,
      address: {
        ...prev.address,
        [key]: value,
      },
    }));
  };

  const handleSubmit = async () => {
    try {
      setIsSubmitting(true);
      let payload = { ...profileDetails };
      if (paymentMode === "deel") {
        delete payload.id;
        delete payload.user;
        delete payload.default;
      }
      if (paymentMode === "wire") {
        delete payload.id;
        delete payload.user;
        delete payload.default;
        if (payload.address) {
          payload.address = { ...payload.address };
          delete payload.address.id;
          delete payload.address.default;
          delete payload.address.profile;
        }
      }
      await verificationPostRequest(idToken, payload, paymentMode);
      fetchProfileDetails();
    } catch (error) {
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Flex className="verification">
      <Flex className="payment-verification-and-method">
        <Flex className="payment-verification" vertical>
          <Flex className="heading">Payment Verification</Flex>
          <Flex className="verification-method" gap={16}>
            <BorderButton
              text=""
              leftIcon={<DeelIcon />}
              controlHeight={72}
              className={`button-border ${
                paymentMode === "deel" ? "active" : ""
              }`}
              onClick={() => setPaymentMode("deel")}
            />
            <BorderButton
              text=""
              leftIcon={<BankICon />}
              controlHeight={72}
              className={`button-border ${
                paymentMode === "wire" ? "active" : ""
              }`}
              onClick={() => setPaymentMode("wire")}
            />
          </Flex>
        </Flex>
        <Flex className="payment-method">
          <Flex className="heading">
            <p className="headline">Payment Method</p>
            <BorderButton text="Add new Card" onClick={showModal} />
          </Flex>
          <Flex className="inputs">
            <InputField
              label=""
              placeholder=""
              prefixIcon={<VisaIcon />}
              suffixIcon={<EditIcon />}
            />
            <InputField
              label=""
              placeholder=""
              prefixIcon={<PaypalIcon />}
              suffixIcon={<EditIcon />}
            />
          </Flex>
        </Flex>
      </Flex>
      <Flex className="billing-details">
        <Flex className="headline">Billing Details</Flex>
        <Flex className="all-inputs">
          {paymentMode === "deel" && profileDetails.email && (
            <Flex className="inputs">
              <InputField
                label="Email"
                value={profileDetails.email}
                onChange={(e) => handleDetailChange("email", e.target.value)}
              />
            </Flex>
          )}
          {paymentMode === "wire" && (
            <>
              <Flex className="inputs">
                {Object.entries(profileDetails)
                  .filter(
                    ([key, value]) =>
                      !["id", "default", "user", "address"].includes(key)
                  )
                  .map(([key, value]) => (
                    <InputField
                      key={key}
                      label={key
                        .replace(/_/g, " ")
                        .replace(/\b\w/g, (l) => l.toUpperCase())}
                      value={value}
                      onChange={(e) => handleDetailChange(key, e.target.value)}
                    />
                  ))}
              </Flex>
              {profileDetails.address && (
                <Flex className="inputs address">
                  {Object.entries(profileDetails.address)
                    .filter(
                      ([key]) => !["id", "default", "profile"].includes(key)
                    )
                    .reverse()
                    .map(([key, value]) => (
                      <InputField
                        key={key}
                        label={key
                          .replace(/_/g, " ")
                          .replace(/\b\w/g, (l) => l.toUpperCase())}
                        value={value}
                        onChange={(e) =>
                          handleAddressChange(key, e.target.value)
                        }
                      />
                    ))}
                </Flex>
              )}
            </>
          )}
        </Flex>
        <Flex className="save-changes">
          <NormalButton
            onClick={handleSubmit}
            loading={isSubmitting}
            text="Save Changes"
          />
        </Flex>
      </Flex>
      <Modal
        title="Add Card Details"
        wrapClassName="custom-verification-modal"
        maskStyle={{
          backdropFilter: "blur(6px)",
          backgroundColor: "rgba(0, 0, 0, 0.3)", // optional for dark blur
        }}
        closable={{ "aria-label": "Custom Close Button" }}
        open={isModalOpen}
        onOk={handleOk}
        width={940}
        onCancel={handleCancel}
        footer={null} //
      >
        <Flex className="input-and-button">
          <Flex className="modal-input">
            <Flex className="inner-input">
              <InputField label="Card Holder Name" placeholder="Type..." />
              <InputField
                label="Card Number"
                placeholder="**** **** **** ****"
              />
            </Flex>
            <Flex className="inner-input">
              <InputField label="CVV" placeholder="Type..." />
              <InputField label="Expired  Date" placeholder="MM/YY" />
            </Flex>
          </Flex>
          <Flex className="save-button">
            <NormalButton text="Save Details" />
          </Flex>
        </Flex>
      </Modal>
    </Flex>
  );
};

export default Verification;
