import React, { useEffect, useState } from "react";
import "./PayoutRequest.scss";
import PayoutRequestTable from "./PayoutRequestTable/PayoutRequestTable";
import { Flex } from "antd";
import NormalButton from "../../ReusableComponents/Button/NormalButton/NormalButton";
import { useNavigate } from "react-router-dom";
import { getEligibleAccount } from "../../utils/apis/payout";
import { useSelector } from "react-redux";

const PayoutRequest = () => {
  const navigate = useNavigate();
  const { idToken } = useSelector((state) => state.auth);
  const [isLoading, setIsLoading] = useState(false);

  const goToRequestPayout = async () => {
    try {
      setIsLoading(true);
      const userData = await getEligibleAccount(idToken);
      console.log(userData, "eligible account");
      navigate("/payout-request/new-payout");
    } catch (error) {
      console.error("Error fetching eligible accounts", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Flex className="payout-request-container">
      <div className="payout-header">
        <NormalButton
          text="Request Payout"
          width={166}
          onClick={goToRequestPayout}
          // enableLoader={isLoading}
        />
      </div>
      <PayoutRequestTable />
    </Flex>
  );
};

export default PayoutRequest;
