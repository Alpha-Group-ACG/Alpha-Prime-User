import React, { useState } from "react";
import "./Verification.scss";
import { Flex, Modal } from "antd";
import BorderButton from "../../../ReusableComponents/Button/BorderButton/BorderButton";
import { ReactComponent as DeelIcon } from "../../../Assets/Icons/VerificationDeel.svg";
import { ReactComponent as BankICon } from "../../../Assets/Icons/VerificationBank.svg";
import { ReactComponent as VisaIcon } from "../../../Assets/Icons/VisaIcon.svg";
import { ReactComponent as PaypalIcon } from "../../../Assets/Icons/PaypalIcon.svg";
import { ReactComponent as EditIcon } from "../../../Assets/Icons/Editicon.svg";
import InputField from "../../../ReusableComponents/InputField/InputField";
import SimpleDropdown from "../../../ReusableComponents/Dropdown/SimpleDropdown/SimpleDropdown";
import NormalButton from "../../../ReusableComponents/Button/NormalButton/NormalButton";

const Verification = () => {
  const [activeMethod, setActiveMethod] = useState(null);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [selectedCity, setSelectedCity] = useState(null);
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
                activeMethod === "deel" ? "active" : ""
              }`}
              onClick={() => setActiveMethod("deel")}
            />
            <BorderButton
              text=""
              leftIcon={<BankICon />}
              controlHeight={72}
              className={`button-border ${
                activeMethod === "bank" ? "active" : ""
              }`}
              onClick={() => setActiveMethod("bank")}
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
          <Flex className="inputs">
            <InputField label="First Name" placeholder="Write....." />
            <InputField label="Last Name" placeholder="Write....." />
            <InputField label="Contact" placeholder="+91  |" />
          </Flex>
          <Flex className="inputs">
            <InputField placeholder="Enter Your Email" label="Email" />
            <SimpleDropdown
              label="Country"
              placeholder="Select your Country"
              value={selectedCountry}
              onChange={(val) => setSelectedCountry(val)}
              options={[
                { value: "India", label: "India" },
                { value: "UK", label: "UK" },
              ]}
            />
            <SimpleDropdown
              label="City"
              placeholder="Select your City"
              value={selectedCity}
              onChange={(val) => setSelectedCity(val)}
              options={[
                { value: "Mumbai", label: "Mumbai" },
                { value: "Agra", label: "Agra" },
                { value: "Bhopal", label: "Bhopal" },
              ]}
            />
          </Flex>
          <Flex className="inputs">
            <InputField label="House No." placeholder="Write....." />
            <InputField label="Street" placeholder="Write....." />
            <InputField label="Zip Code" placeholder="Write....." />
          </Flex>
        </Flex>
        <Flex className="save-changes">
          <NormalButton text="Save Changes" />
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
