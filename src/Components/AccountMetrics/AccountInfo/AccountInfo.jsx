import React, { useEffect, useState } from "react";
import "./AccountInfo.scss";
import { Avatar, Flex, message } from "antd";
import { ReactComponent as EditIcon } from "../../../Assets/Icons/Editicon.svg";
import InputField from "../../../ReusableComponents/InputField/InputField";
import CopyCard from "../../../ReusableComponents/CopyCard/CopyCard";
import moment from "moment";
import { UserOutlined } from "@ant-design/icons";

const AccountInfo = ({ accountMetrics }) => {
  const [formData, setFormData] = useState({});

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  useEffect(() => {
    if (accountMetrics) {
      setFormData({
        accountNumber: accountMetrics?.login_id || "",
        type: "N/A",
        platform_username: "N/A",
        investorPassword: accountMetrics?.investor_password || "",
        masterPassword: accountMetrics?.password || "-",
        platform_username: accountMetrics?.platform_username || "-",
        leverage: "N/A",
        startingBalance:
          `$${accountMetrics.initial_deposit?.toString()}` || "-",
        startDate: accountMetrics?.created_at
          ? moment(accountMetrics?.created_at).format("YYYY-MM-DD")
          : "-",
        expiryDate: accountMetrics?.expiry_date
          ? moment(accountMetrics?.expiry_date).format("YYYY-MM-DD")
          : "N/A",
      });
    }
  }, [accountMetrics]);

  return (
    <>
      <Flex className="account-info" vertical gap={20}>
        <Flex className="customer-image-info">
          <Flex className="customer-image">
            {/* <img src={CustImage} alt="CustImage" /> */}
            <Avatar size="large" className="avatar" icon={<UserOutlined />} />
          </Flex>
          <Flex className="customer-name">
            <p>
              {accountMetrics?.account_name} <br /> <span>Funded Trader</span>
            </p>
            {/* <Flex className="img-background">
            <EditIcon />
          </Flex> */}
          </Flex>
        </Flex>

        <Flex className="customer-information" vertical gap={12}>
          {/* <Flex className="inputs"> */}
          <InputField
            label="Account number"
            value={formData.accountNumber}
            onChange={(e) => handleChange("accountNumber", e.target.value)}
            suffixIcon={<CopyCard copyText={formData.accountNumber} />}
            disabled={true}
          />
          {/* <InputField
            label="Type"
            value={formData.type}
            onChange={(e) => handleChange("type", e.target.value)}
            disabled={true}
          /> */}
          <InputField
            label="Platform Username"
            value={formData.platform_username}
            onChange={(e) => handleChange("platform_username", e.target.value)}
            disabled={true}
          />
          {/* </Flex> */}
          {/* <Flex className="inputs"> */}
          <InputField
            label="Investor Password"
            value={formData.investorPassword}
            onChange={(e) => handleChange("investorPassword", e.target.value)}
            suffixIcon={<CopyCard copyText={formData.investorPassword} />}
            disabled={true}
          />
          <InputField
            label="Master Password"
            value={formData.masterPassword}
            onChange={(e) => handleChange("masterPassword", e.target.value)}
            suffixIcon={<CopyCard copyText={formData.masterPassword} />}
            disabled={true}
          />
          <InputField
            label="Leverage"
            value={formData.leverage}
            onChange={(e) => handleChange("leverage", e.target.value)}
            disabled={true}
          />
          {/* </Flex> */}
          {/* <Flex className="inputs"> */}
          <InputField
            label="Starting Balance"
            value={formData.startingBalance}
            onChange={(e) => handleChange("startingBalance", e.target.value)}
            suffixIcon={<CopyCard copyText={formData.startingBalance} />}
            disabled={true}
          />
          <InputField
            label="Account Start Date"
            value={formData.startDate}
            onChange={(e) => handleChange("startDate", e.target.value)}
            suffixIcon={<CopyCard copyText={formData.startDate} />}
            disabled={true}
          />
          {/* <InputField
            label="Account Expiry Date"
            value={formData.expiryDate}
            onChange={(e) => handleChange("expiryDate", e.target.value)}
            disabled={true}
          /> */}
        </Flex>

        {/* </Flex> */}

        {/* <Flex className="linked-platforms">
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
      </Flex> */}
      </Flex>
      <Flex
        className="account-info"
        style={{ borderBottom: "none" }}
        vertical
        gap={20}
      >
        <h3 className="trading_platform_heading">Trading Platforms</h3>
        <Flex className="customer-information" vertical gap={12}>
          <InputField
            label="Tradovate"
            value={"https://trader.tradovate.com/"}
            onChange={(e) => handleChange("tradovate", e.target.value)}
            suffixIcon={
              <a
                href="https://trader.tradovate.com/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  textDecoration: "none",
                  color: "#B38A2B",
                  fontWeight: 500,
                }}
              >
                Open
              </a>
            }
            disabled={true}
          />
          <InputField
            label="TradingView"
            value={"https://www.tradingview.com/"}
            onChange={(e) => handleChange("tradingview", e.target.value)}
            suffixIcon={
              <a
                href="https://www.tradingview.com/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  textDecoration: "none",
                  color: "#B38A2B",
                  fontWeight: 500,
                }}
              >
                Open
              </a>
            }
            disabled={true}
          />
          <InputField
            label="NinjaTrader (NT Download)"
            value={"https://ninjatrader.com/trading-platform/"}
            onChange={(e) => handleChange("ninjatrader", e.target.value)}
            suffixIcon={
              <a
                href="https://ninjatrader.com/trading-platform/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  textDecoration: "none",
                  color: "#B38A2B",
                  fontWeight: 500,
                }}
              >
                Download
              </a>
            }
            disabled={true}
          />
        </Flex>
      </Flex>
      ;
    </>
  );
};

export default AccountInfo;
