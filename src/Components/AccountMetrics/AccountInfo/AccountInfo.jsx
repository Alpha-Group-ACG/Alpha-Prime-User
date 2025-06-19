import React, { useEffect, useState } from "react";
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
import moment from "moment";

const AccountInfo = ({ accountMetrics }) => {
  console.log(accountMetrics, "acmetricsacmetricsA");
  const [formData, setFormData] = useState({});

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  useEffect(() => {
    if (accountMetrics) {
      setFormData({
        accountNumber: accountMetrics.login_id || "",
        type: "N/A",
        group: "N/A",
        investorPassword: accountMetrics.investor_password || "",
        masterPassword: accountMetrics.password || "-",
        leverage: "N/A",
        startingBalance:
          `$${accountMetrics.initial_deposit?.toString()}` || "-",
        startDate: accountMetrics.created_at
          ? moment(accountMetrics.created_at).format("YYYY-MM-DD")
          : "-",
        expiryDate: accountMetrics.expiry_date
          ? moment(accountMetrics.expiry_date).format("YYYY-MM-DD")
          : "N/A",
      });
    }
  }, [accountMetrics]);

  return (
    <Flex className="account-info" vertical gap={20}>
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
            suffixIcon={<CopyCard copyText={formData.accountNumber} />}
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
            suffixIcon={<CopyCard copyText={formData.investorPassword} />}
          />
          <InputField
            label="Master Password"
            value={formData.masterPassword}
            onChange={(e) => handleChange("masterPassword", e.target.value)}
            suffixIcon={<CopyCard copyText={formData.masterPassword} />}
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
            suffixIcon={<CopyCard copyText={formData.startingBalance} />}
          />
          <InputField
            label="Account Start Date"
            value={formData.startDate}
            onChange={(e) => handleChange("startDate", e.target.value)}
            suffixIcon={<CopyCard copyText={formData.startDate} />}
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
          <NormalButton text="Save Changes" />
        </Flex>
      </Flex>
    </Flex>
  );
};

export default AccountInfo;
