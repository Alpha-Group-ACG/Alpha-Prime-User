import React, { useState } from "react";
import "./AccountInfo.scss";
import { Flex, message } from "antd";
import CustImage from "../../../Assets/Images/Ellipse.png";
import { ReactComponent as EditIcon } from "../../../Assets/Icons/Editicon.svg";
import { ReactComponent as AlphaTrader } from "../../../Assets/Icons/AlphaTrader.svg";
import { ReactComponent as CTrader } from "../../../Assets/Icons/CTrader.svg";
import { ReactComponent as MT5 } from "../../../Assets/Icons/MT5.svg";
import InputField from "../../../ReusableComponents/InputField/InputField";
import NormalButton from "../../../ReusableComponents/Button/NormalButton/NormalButton";
import CopyCard from "../../../ReusableComponents/CopyCard/CopyCard";
import SuccessIcon from "../../../Assets/Icons/SuccessIcon.svg";
import GreenCrossIcon from "../../../Assets/Icons/GreenCrossIcon.svg";
import ErrorIcon from "../../../Assets/Icons/ErrorIcon.svg";
import RedCrossIcon from "../../../Assets/Icons/RedCrossIcon.svg";

const AccountInfo = () => {
  const [formData, setFormData] = useState({
    accountNumber: "",
    type: "",
    group: "",
    investorPassword: "",
    masterPassword: "",
    leverage: "",
    startingBalance: "",
    startDate: "",
    expiryDate: "",
  });
  message.config({
    maxCount: 5,
  });

  const [messageApi, contextHolder] = message.useMessage();

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const showSuccess = () => {
  messageApi.open({
    duration: 4,
    type: "success",
    placement: "bottomRight",
    icon: null,
    content: (
      <div className="custom-message-content">
        <div
          className="main-content"
          style={{ display: "flex", alignItems: "center", gap: 10 }}
        >
          <div
            className="inner-content"
            style={{ display: "flex", alignItems: "center", gap: 10 }}
          >
            <div className="Success-image">
              <img
                src={SuccessIcon}
                alt="Success"
                style={{ width: 24, height: 24, borderRadius: "50%" }}
              />
            </div>
            <div className="main-headline">
              <div className="headline">
                <strong>Success</strong>
              </div>
              <div className="sub-headline" style={{ fontSize: 12 }}>
                Changes saved successfully!
              </div>
            </div>
          </div>
          <img
            src={GreenCrossIcon}
            alt="Close"
            onClick={() => messageApi.destroy()} // clears all if user clicks it
            style={{
              marginLeft: "auto",
              cursor: "pointer",
              width: 20,
              height: 20,
            }}
          />
        </div>
      </div>
    ),
  });
};

const showError = () => {
  messageApi.open({
    duration: 4,
    type: "error",
    placement: "bottomRight",
    icon: null,
    content: (
      <div className="custom-message-content">
        <div
          className="main-content"
          style={{ display: "flex", alignItems: "center", gap: 10 }}
        >
          <div
            className="inner-content"
            style={{ display: "flex", alignItems: "center", gap: 10 }}
          >
            <div className="Error-image">
              <img
                src={ErrorIcon}
                alt="Error"
                style={{ width: 24, height: 24, borderRadius: "50%" }}
              />
            </div>
            <div className="main-headline">
              <div className="headline">
                <strong>Error</strong>
              </div>
              <div className="sub-headline" style={{ fontSize: 12 }}>
                Something went wrong. Try again!
              </div>
            </div>
          </div>
          <img
            src={RedCrossIcon}
            alt="Close"
            onClick={() => messageApi.destroy()} // clears all messages
            style={{
              marginLeft: "auto",
              cursor: "pointer",
              width: 20,
              height: 20,
            }}
          />
        </div>
      </div>
    ),
  });
};

  const handleSave = () => {
    if (formData.accountNumber.trim() === "12345") {
      showSuccess();
    } else {
      showError();
    }
  };

  return (
    <Flex className="account-info" vertical gap={20}>
      {contextHolder}
      <Flex className="customer-image-info">
        <Flex className="customer-image">
          <img src={CustImage} alt="CustImage" />
        </Flex>
        <Flex className="customer-name">
          <p>
            DavidHanson <br /> <span>Funded Trader</span>
          </p>
          <Flex className="img-background">
            <EditIcon />
          </Flex>
        </Flex>
      </Flex>

      <Flex className="customer-information" vertical gap={12}>
        <Flex className="inputs">
          <InputField
            label="Account number"
            value={formData.accountNumber}
            onChange={(e) => handleChange("accountNumber", e.target.value)}
            suffixIcon={<CopyCard />}
          />
          <InputField
            label="Type"
            value={formData.type}
            onChange={(e) => handleChange("type", e.target.value)}
          />
          <InputField
            label="Group"
            value={formData.group}
            onChange={(e) => handleChange("group", e.target.value)}
          />
        </Flex>
        <Flex className="inputs">
          <InputField
            label="Investor Password"
            value={formData.investorPassword}
            onChange={(e) => handleChange("investorPassword", e.target.value)}
            suffixIcon={<CopyCard />}
          />
          <InputField
            label="Master Password"
            value={formData.masterPassword}
            onChange={(e) => handleChange("masterPassword", e.target.value)}
            suffixIcon={<CopyCard />}
          />
          <InputField
            label="Leverage"
            value={formData.leverage}
            onChange={(e) => handleChange("leverage", e.target.value)}
          />
        </Flex>
        <Flex className="inputs">
          <InputField
            label="Starting Balance"
            value={formData.startingBalance}
            onChange={(e) => handleChange("startingBalance", e.target.value)}
            suffixIcon={<CopyCard />}
          />
          <InputField
            label="Account Start Date"
            value={formData.startDate}
            onChange={(e) => handleChange("startDate", e.target.value)}
            suffixIcon={<CopyCard />}
          />
          <InputField
            label="Account Expiry Date"
            value={formData.expiryDate}
            onChange={(e) => handleChange("expiryDate", e.target.value)}
          />
        </Flex>
      </Flex>

      <Flex className="linked-platforms">
        <Flex className="platforms">
          <h3 className="heading">Linked Platforms</h3>
          <Flex className="inner-content">
            <Flex className="platform-box box-one">
              <AlphaTrader />
              <p>Alpha Trader</p>
            </Flex>
            <Flex className="platform-box">
              <MT5 />
              <p>MT5</p>
            </Flex>
            <Flex className="platform-box">
              <CTrader />
              <p>C Trader</p>
            </Flex>
          </Flex>
        </Flex>
        <Flex className="Save-button">
          <NormalButton text="Save Changes" onClick={handleSave} />
        </Flex>
      </Flex>
    </Flex>
  );
};

export default AccountInfo;
