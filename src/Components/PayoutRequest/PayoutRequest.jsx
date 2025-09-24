import React, { useEffect, useState } from "react";
import "./PayoutRequest.scss";
import PayoutRequestTable from "./PayoutRequestTable/PayoutRequestTable";
import { Flex } from "antd";
import NormalButton from "../../ReusableComponents/Button/NormalButton/NormalButton";
import { useNavigate } from "react-router-dom";
import LoaderOverlay from "../../ReusableComponents/LoaderOverlay/LoaderOverlay";
import SimpleDropdown from "../../ReusableComponents/Dropdown/SimpleDropdown/SimpleDropdown";

const PayoutRequest = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [payoutType, setPayoutType] = useState(null);
  const goToRequestPayout = async () => {
    navigate("/payout-request/new-payout");
  };

  return (
    <Flex className="payout-request-container">
      <LoaderOverlay isLoading={isLoading} />
      <div className="payout-header">
      <SimpleDropdown
        // label="Payout Type"
        placeholder="Select Payout Type"
        defaultValue={payoutType}
        width={214}
        onChange={(val) => setPayoutType(val)}
        options={[
          {label: "All", value: null},
          { label: "PFS", value: "PFS" },
          { label: "SALARY", value: "SALARY" },
        ]}
      />
        <NormalButton
          text="Request Payout"
          width={166}
          onClick={goToRequestPayout}
          enableLoader={true}
        />
      </div>
     
      <PayoutRequestTable isLoading={isLoading} setIsLoading={setIsLoading} payoutType={payoutType} />
    </Flex>
  );
};

export default PayoutRequest;
