import React, { useState } from "react";
import "./NewPayout.scss";
import { Link } from "react-router-dom";
import { Flex } from "antd";
import CustomBreadcrumb from "../../../ReusableComponents/CustomBreadcrumb/CustomBreadcrumb";
import SimpleDropdown from "../../../ReusableComponents/Dropdown/SimpleDropdown/SimpleDropdown";
import InputField from "../../../ReusableComponents/InputField/InputField";
import NormalButton from "../../../ReusableComponents/Button/NormalButton/NormalButton";

const NewPayout = () => {
  const [action, setAction] = useState();
  const items = [
    {
      title: <Link to="/payout-request">Payout Request</Link>,
    },
    {
      title: <span className="code-page">Request a New Payout</span>,
    },
  ];
  return (
    <Flex className="new-payout-container">
      <Flex className="new-payout-header">
        <CustomBreadcrumb items={items} />
      </Flex>

      <Flex className="new-payout-form">
        <Flex className="new-payout-form-wrapper">
          <SimpleDropdown
            label="Language"
            placeholder="Choose Language"
            value={action}
            onChange={(e) => setAction()}
            options={[
              { value: "English", label: "English" },
              { value: "Marathi", label: "Marathi" },
              { value: "Hindi", label: "Hindi" },
            ]}
            className="simple-dropdown"
          />

          <SimpleDropdown
            label="Language"
            placeholder="Choose Language"
            value={action}
            onChange={(e) => setAction()}
            options={[
              { value: "English", label: "English" },
              { value: "Marathi", label: "Marathi" },
              { value: "Hindi", label: "Hindi" },
            ]}
            className="simple-dropdown"
          />
        </Flex>
        <Flex className="new-payout-form-wrapper2">
          <InputField
            label="Email"
            placeholder="estherhoward@example.com"
            // value={}
            // onChange={}
          />
        </Flex>

        <Flex className="new-payout-btn">
          <NormalButton text="Request Payout" enableLoader={true} width={166} />
        </Flex>
      </Flex>
    </Flex>
  );
};

export default NewPayout;
