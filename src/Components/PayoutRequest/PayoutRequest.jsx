import React, { useEffect, useState } from "react";
import "./PayoutRequest.scss";
import PayoutRequestTable from "./PayoutRequestTable/PayoutRequestTable";
import { Flex } from "antd";
import NormalButton from "../../ReusableComponents/Button/NormalButton/NormalButton";
import { useNavigate } from "react-router-dom";

const PayoutRequest = () => {
  const navigate = useNavigate();

  const goToRequestPayout = async () => {
    navigate("/payout-request/new-payout");
  };

  return (
    <Flex className="payout-request-container">
      <div className="payout-header">
        <NormalButton
          text="Request Payout"
          width={166}
          onClick={goToRequestPayout}
          enableLoader={true}
        />
      </div>
      <PayoutRequestTable />
    </Flex>
  );
};

export default PayoutRequest;
