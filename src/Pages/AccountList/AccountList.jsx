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

const AccountList = () => {
  const [accountList, setAccountList] = useState({ results: [], count: 0 });
  const [isLoading, setIsLoading] = useState(false);

  const { darkMode } = useTheme();
  const isDark = darkMode === "dark-mode";

  const { idToken } = useSelector((state) => state.auth);
  const [params, setParams] = useState({
    page: 1,
    page_size: 10,
    status: null,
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
    { label: "Active", value: "active" },
    { label: "Failed", value: "failed" },
    { label: "In Progress", value: "in_progress" },
  ];

  const accounts = (accountList?.results || []).map((item) => ({
    loginId: item.login_id || "-",
    status: item.status,
    accountSize: FormatUSD(item?.challenge_details?.starting_balance) || "-",
    balance: FormatUSD(item?.account_balance_equity?.balance) || "-",
    pnl: item.pnl || "N/A",
    purchaseDate: moment(item.created_at).format("D MMM, YYYY") || "-",
  }));

  return (
    <>
      <Flex className="account-list-container">
        <LoaderOverlay isLoading={isLoading} />
        <Flex
          className="account-list-header bb-generic"
          style={{ gap: 16, alignItems: "center" }}
        >
          <FilterButton
            options={options}
            selectedValues={params.status}
            onChange={(val) => {
              console.log(val, "khsdjfhsadf");
              setParams((pre) => ({ ...pre, status: val }));
            }}
            buttonText="Filter"
            controlHeight={40}
            leftIcon={<img src={isDark ? filter : blackFilter} alt="filter" />}
            darkMode={isDark}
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
