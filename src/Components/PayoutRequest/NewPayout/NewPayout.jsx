import React, { useState } from "react";
import "./NewPayout.scss";
import { Link } from "react-router-dom";
import { Flex, message } from "antd";
import CustomBreadcrumb from "../../../ReusableComponents/CustomBreadcrumb/CustomBreadcrumb";
import SimpleDropdown from "../../../ReusableComponents/Dropdown/SimpleDropdown/SimpleDropdown";
import InputField from "../../../ReusableComponents/InputField/InputField";
import NormalButton from "../../../ReusableComponents/Button/NormalButton/NormalButton";
import { payoutRequest } from "../../../utils/apis/payout";
import { useSelector } from "react-redux";

const NewPayout = () => {
  const [action, setAction] = useState();
  const { idToken } = useSelector((state) => state.auth);

  const [isLoading, setIsLoading] = useState(false);

  const [accountMethod, setAccountMethod] = useState(null); // WISE | RISE
  const [payoutType, setPayoutType] = useState(null); // PFS | AFS
  const [amount, setAmount] = useState("");
  const items = [
    {
      title: <Link to="/payout-request">Payout Request</Link>,
    },
    {
      title: <span className="code-page">Request a New Payout</span>,
    },
  ];

  const fetchPayoutRequest = async () => {
    try {
      setIsLoading(true);
      const payload = {
        payout_type: payoutType,
        amount: parseFloat(amount),
        method: accountMethod,
      };
      const res = await payoutRequest(idToken, payload);
      message.success("Payout request submitted!");
    } catch (error) {
      message.error("Failed to submit payout request.");
      console.error("Error fetching account metrics", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Flex className="new-payout-container">
      <Flex className="new-payout-header">
        <CustomBreadcrumb items={items} />
      </Flex>

      <Flex className="new-payout-form">
        <Flex className="new-payout-form-wrapper">
          <SimpleDropdown
            label="Account"
            placeholder="Select Account"
            value={accountMethod}
            onChange={setAccountMethod}
            options={[
              { value: "WISE", label: "WISE" },
              { value: "RISE", label: "RISE" },
            ]}
            className="simple-dropdown"
          />

          <SimpleDropdown
            label="Payout Type"
            placeholder="Select Payout Type"
            value={payoutType}
            onChange={setPayoutType}
            options={[
              { value: "PFS", label: "PFS" },
              { value: "AFS", label: "AFS" },
            ]}
            className="simple-dropdown"
          />
        </Flex>
        <Flex className="new-payout-form-wrapper2">
          <InputField
            label="Amount"
            placeholder="Enter your amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </Flex>

        <Flex className="new-payout-btn">
          <NormalButton
            text="Request Payout"
            enableLoader={true}
            width={166}
            onClick={fetchPayoutRequest}
          />
        </Flex>
      </Flex>
    </Flex>
  );
};

export default NewPayout;
