import React, { useEffect, useState } from "react";
import "./PayoutRequest.scss";
import PayoutRequestTable from "./PayoutRequestTable/PayoutRequestTable";
import { Flex } from "antd";
import NormalButton from "../../ReusableComponents/Button/NormalButton/NormalButton";
import { useNavigate } from "react-router-dom";
import LoaderOverlay from "../../ReusableComponents/LoaderOverlay/LoaderOverlay";

const PayoutRequest = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const goToRequestPayout = async () => {
    navigate("/payout-request/new-payout");
  };

  return (
    <Flex className="payout-request-container">
      <LoaderOverlay isLoading={isLoading} />
      <div className="payout-header">
        <NormalButton
          text="Request Payout"
          width={166}
          onClick={goToRequestPayout}
          enableLoader={true}
        />
      </div>
      <PayoutRequestTable isLoading={isLoading} setIsLoading={setIsLoading} />
    </Flex>
  );
};

export default PayoutRequest;
