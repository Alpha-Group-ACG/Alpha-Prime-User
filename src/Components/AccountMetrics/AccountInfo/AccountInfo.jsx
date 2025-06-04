import React from "react";
import "./AccountInfo.scss";
import { Flex } from "antd";
import CustImage from "../../../Assets/Images/Ellipse.png";
import { ReactComponent as EditIcon } from "../../../Assets/Icons/Editicon.svg";
import { ReactComponent as CopyIcon } from "../../../Assets/Icons/CopyIcon.svg";
import { ReactComponent as AlphaTrader } from "../../../Assets/Icons/AlphaTrader.svg";
import { ReactComponent as CTrader } from "../../../Assets/Icons/CTrader.svg";
import { ReactComponent as MT5 } from "../../../Assets/Icons/MT5.svg";
import InputField from "../../../ReusableComponents/InputField/InputField";
import NormalButton from "../../../ReusableComponents/Button/NormalButton/NormalButton";
import CopyCard from "../../../ReusableComponents/CopyCard/CopyCard";

const AccountInfo = (item) => {
  return (
    <Flex className="account-info">
      <Flex className="customer-image-info">
        <Flex className="customer-image">
          <img src={CustImage} alt="CustImage" />
        </Flex>
        <Flex className="customer-name">
          <p>
            DavidHanson <br /> <span>Funded Trader</span>{" "}
          </p>
          <Flex className="img-background">
            <EditIcon />
          </Flex>
        </Flex>
      </Flex>
      <Flex className="customer-information">
        <Flex className="inputs">
          <InputField
            label="Account number"
            placeholder=""
            suffixIcon={
              <CopyCard
                copyText={item.payment_id ?? ""}
                classNameText="copy-card-text"
              />
            }
          />
          <InputField label="Type" placeholder="" />
          <InputField label="Group" placeholder="" />
        </Flex>
        <Flex className="inputs">
          <InputField
            label="Investor Password"
            placeholder=""
            suffixIcon={
              <CopyCard
                copyText={item.payment_id ?? ""}
                classNameText="copy-card-text"
              />
            }
          />
          <InputField
            label="Master Password"
            placeholder=""
            suffixIcon={
              <CopyCard
                copyText={item.payment_id ?? ""}
                classNameText="copy-card-text"
              />
            }
          />
          <InputField label="Leverage" placeholder="" />
        </Flex>
        <Flex className="inputs">
          <InputField
            label="Starting Balance"
            placeholder=""
            suffixIcon={
              <CopyCard   
                copyText={item.payment_id ?? ""}
                classNameText="copy-card-text"
              />
            }
          />
          <InputField
            label="Account Start Date"
            placeholder=""
            suffixIcon={
              <CopyCard
                copyText={item.payment_id ?? ""}
                classNameText="copy-card-text"
              />
            }
          />
          <InputField label="Account expiry Date" placeholder="" />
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
        <NormalButton text="Save Changes" />
      </Flex>
    </Flex>
  );
};

export default AccountInfo;
