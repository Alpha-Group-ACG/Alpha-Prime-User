// AccountCard.jsx (or keep it in the same file)
import { Flex, Modal } from "antd";
import "../AccountList.scss";
import NormalButton from "../../../ReusableComponents/Button/NormalButton/NormalButton";
import BorderButton from "../../../ReusableComponents/Button/BorderButton/BorderButton";
import StatusButton from "../../../ReusableComponents/Button/StatusButton/StatusButton";
import { setActiveMetricsId } from "../../../utils/redux/reducers/accountMetricsSlice";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import React, { useState } from "react";
import NewPayout from "../../../Components/PayoutRequest/NewPayout/NewPayout";

const AccountCard = ({ account, accountList }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [payoutModalOpen, setPayoutModalOpen] = useState(false);

  const handleOpenPayout = () => setPayoutModalOpen(true);
  const handleClosePayout = () => setPayoutModalOpen(false);

  console.log("account", accountList);

  return (
    <>
      <Flex className="accountlist-card bb-generic" key={account?.loginId}>
        <Flex className="card-content">
          <Flex className="card-content-wrapper">
            <p className="card-items">Account Name</p>
            <p className="items-value">{account?.account_name}</p>
          </Flex>
          <Flex className="card-content-wrapper">
            <p className="card-items">Login ID</p>
            <p className="items-value">{account?.loginId}</p>
          </Flex>

          <Flex className="card-content-wrapper">
            <p className="card-items">Status</p>
            <StatusButton text={account.status} />
          </Flex>

          <Flex className="card-content-wrapper">
            <p className="card-items">Account Size</p>
            <p className="items-value">{account?.accountSize}</p>
          </Flex>

          {/* <Flex className="card-content-wrapper">
            <p className="card-items">Balance</p>
            <p className="items-value">{account?.balance}</p>
          </Flex>

          <Flex className="card-content-wrapper">
            <p className="card-items">Profit/Loss</p>
            <p className="items-value">{account?.pnl}</p>
          </Flex> */}

          <Flex className="card-content-wrapper">
            <p className="card-items">Purchase Date</p>
            <p className="items-value">{account?.purchaseDate}</p>
          </Flex>
        </Flex>

        <Flex className="card-button">
          <NormalButton
            text="Request Payout"
            controlHeight={30}
            onClick={handleOpenPayout}
          />
          <BorderButton
            text="View Account"
            controlHeight={30}
            onClick={() => {
              dispatch(setActiveMetricsId(account?.loginId));
              navigate("/account-metrics");
            }}
          />
        </Flex>
      </Flex>
      <Modal
        open={payoutModalOpen}
        onCancel={handleClosePayout}
        footer={null}
        width={600}
        title="Request a New Payout"
        destroyOnClose
        className="payout-modal"
      >
        <NewPayout
          onSuccess={handleClosePayout}
          CustomBreadcrumbVisible={true}
        />
      </Modal>
    </>
  );
};

export default AccountCard;
