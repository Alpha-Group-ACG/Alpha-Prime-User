import React, { useEffect, useState } from "react";
import "./AccountList.scss";
import { cleanObject, FormatUSD } from "../../utils/helpers/string";
import { getAccountList } from "../../utils/apis/accountList";
import { Flex, Spin, Tag } from "antd";
import moment from "moment/moment";
import filter from "../../Assets/Icons/filter.svg";
import blackFilter from "../../Assets/Icons/blackFilterButton.svg";
import { useTheme } from "../../Context/ThemeContext";
import FilterButton from "../../ReusableComponents/Button/FilterButton/FilterButton";
import AccountCard from "./AccountCard/AccountCard";
import LoaderOverlay from "../../ReusableComponents/LoaderOverlay/LoaderOverlay";
import { useSelector } from "react-redux";

const AccountList = () => {
  const [accountList, setAccountList] = useState({ results: [], count: 0 });
  const [isLoading, setIsLoading] = useState(false);

  const { darkMode } = useTheme();
  const isDark = darkMode === "dark-mode";
  const [selectedFilters, setSelectedFilters] = useState(["All"]);

  const { idToken } = useSelector((state) => state.auth);
  const [params, setParams] = useState({
    page: 1,
    page_size: 10,
    sort_by: null,
    sort_order: null,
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

  const handleSortChange = (field, order) => {
    setParams((prev) => ({
      ...prev,
      sort_by: field,
      sort_order: order,
      page: 1, // Reset to first page on sort
    }));
  };

  useEffect(() => {
    fetchAccountList();
  }, [params]);

  const options = [
    { label: "All", value: "All" },
    { label: "Active", value: "Active" },
    { label: "Failed", value: "Failed" },
    { label: "In Progress", value: "In Progress" },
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
        <Flex className="account-list-header bb-generic">
          <FilterButton
            options={options}
            selectedValues={selectedFilters}
            onChange={setSelectedFilters}
            buttonText="Filter"
            leftIcon={<img src={isDark ? filter : blackFilter} alt="filter" />}
            darkMode={isDark}
          />
        </Flex>

        <Flex className="accountlist-card-container">
          {accounts.map((acc, idx) => (
            <AccountCard key={acc.uniqueId ?? idx} account={acc} />
          ))}
        </Flex>
      </Flex>
    </>
  );
};

export default AccountList;
