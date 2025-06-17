import React, { useState } from "react";
import "./Verification.scss";
import { Flex } from "antd";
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
            <BorderButton text="Add new Card" />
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
    </Flex>
  );
};

export default Verification;
