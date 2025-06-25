// AccountCard.jsx (or keep it in the same file)
import { Flex } from "antd";
import "../AccountList.scss";
import NormalButton from "../../../ReusableComponents/Button/NormalButton/NormalButton";
import BorderButton from "../../../ReusableComponents/Button/BorderButton/BorderButton";
import StatusButton from "../../../ReusableComponents/Button/StatusButton/StatusButton";
import { setActiveMeticsId } from "../../../utils/redux/reducers/accountMetricsSlice";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

const AccountCard = ({ account, accountList }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  return (
    <Flex className="accountlist-card bb-generic" key={account.loginId}>
      <Flex className="card-content">
        <Flex className="card-content-wrapper">
          <p className="card-items">Login ID</p>
          <p className="items-value">{account.loginId}</p>
        </Flex>

        <Flex className="card-content-wrapper">
          <p className="card-items">Status</p>
          <StatusButton text={account.status} />
        </Flex>

        <Flex className="card-content-wrapper">
          <p className="card-items">Account Size</p>
          <p className="items-value">{account.accountSize}</p>
        </Flex>

        <Flex className="card-content-wrapper">
          <p className="card-items">Balance</p>
          <p className="items-value">{account.balance}</p>
        </Flex>

        <Flex className="card-content-wrapper">
          <p className="card-items">Profit/Loss</p>
          <p className="items-value">{account.pnl}</p>
        </Flex>

        <Flex className="card-content-wrapper">
          <p className="card-items">Purchase Date</p>
          <p className="items-value">{account.purchaseDate}</p>
        </Flex>
      </Flex>

      <Flex className="card-button">
        <NormalButton text="Request Payout" controlHeight={30}/>
        <BorderButton
          text="View Account"
          controlHeight={30}
          onClick={() => {
            dispatch(setActiveMeticsId(account.loginId));
            navigate("/account-metrics");
          }}
        />
      </Flex>
    </Flex>
  );
};

export default AccountCard;
