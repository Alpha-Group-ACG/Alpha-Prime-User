import React, { useEffect, useState } from "react";
import "./AccountList.scss";
import { cleanObject, FormatUSD } from "../../utils/helpers/string";
import { getAccountList } from "../../utils/apis/accountList";
import { Flex } from "antd";
import moment from "moment/moment";
import filter from "../../Assets/Icons/filter.svg";
import blackFilter from "../../Assets/Icons/blackFilterButton.svg";
import { useTheme } from "../../Context/ThemeContext";
import FilterButton from "../../ReusableComponents/Button/FilterButton/FilterButton";
import AccountCard from "./AccountCard/AccountCard";
import LoaderOverlay from "../../ReusableComponents/LoaderOverlay/LoaderOverlay";
import { useSelector } from "react-redux";
import PaginationContainer from "../../ReusableComponents/Pagination/Pagination";

// import { ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline";

const AccountList = () => {
  const [accountList, setAccountList] = useState({ results: [], count: 0 });
  const [isLoading, setIsLoading] = useState(false);

  const { darkMode } = useTheme();
  const isDark = darkMode === "dark-mode";

  const { idToken } = useSelector((state) => state.auth);
  const [params, setParams] = useState({
    page: 1,
    page_size: 10,
    active: null,
  });

  const fetchAccountList = async () => {
    try {
      setIsLoading(true);
      const newParams = cleanObject(params);
      const userData = await getAccountList(idToken, newParams);
      setAccountList(userData?.data ?? { results: [], count: 0 });
    } catch (error) {
      console.error("Error fetching account metrics", error);
      setAccountList({ results: [], count: 0 });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAccountList();
  }, [params]);

  const options = [
    { label: "All", value: null },
    { label: "Active", value: "True" },
    { label: "Inactive", value: "False" },
  ];

  const accounts = (accountList?.results || []).map((item) => ({
    loginId: item?.login_id || "-",
    status: item?.status || "N/A",
    accountSize: FormatUSD(item?.challenge_details?.starting_balance) || "-",
    balance: FormatUSD(item?.account_balance_equity?.balance) || "-",
    pnl: item?.pnl || "N/A",
    purchaseDate: moment(item?.created_at).format("D MMM, YYYY") || "-",
    account_name: item?.account_name || "-",
  }));

  return (
    <>
      <Flex className="account-list-container">
        <LoaderOverlay isLoading={isLoading} />
        <Flex
          className="account-list-header bb-generic"
          style={{ gap: 16, alignItems: "center" }}
        >
          <a
            href="https://trader.tradovate.com/welcome"
            target="_blank"
            rel="noopener noreferrer"
            className="tradovate-link"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              color: "#B38A2B",
            }}
          >
            <button className="tradovate_button">Launch Tradovate</button>
            {/* <ArrowTopRightOnSquareIcon style={{ width: 18, height: 18 }} /> */}
          </a>

          <FilterButton
            options={options}
            selectedValues={params.active}
            onChange={(val) => {
              console.log(val, "khsdjfhsadf");
              setParams((pre) => ({ ...pre, active: val }));
            }}
            buttonText="Filter"
            controlHeight={40}
            showClearButton={true}
          />
        </Flex>

        <Flex className="accountlist-card-container">
          {accounts.map((acc, idx) => (
            <AccountCard key={acc.uniqueId ?? idx} account={acc} />
          ))}
        </Flex>
      </Flex>
      <PaginationContainer
        params={params}
        setParams={setParams}
        count={accountList.count}
      />
    </>
  );
};

export default AccountList;
