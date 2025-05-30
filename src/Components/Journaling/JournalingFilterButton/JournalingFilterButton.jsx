import { ReactComponent as FilterIcon } from "../../../Assets/Icons/filter.svg";
import filter from "../../../Assets/Icons/filter.svg";
import blackFilter from "../../../Assets/Icons/blackFilterButton.svg";
import { useTheme } from "../../../Context/ThemeContext";
import { useState } from "react";
import FilterButton from "../../../ReusableComponents/Button/FilterButton/FilterButton";

const JournalingFilterButton = () => {
  const { darkMode } = useTheme();
  const isDark = darkMode === "dark-mode";
  const [selectedFilters, setSelectedFilters] = useState(["Profit"]);

  const options = [
    { label: "Profit", value: "Profit" },
    { label: "Buy", value: "Buy" },
    { label: "Sell", value: "Sell" },
    { label: "Withdrawal", value: "Withdrawal" },
    { label: "Deposit", value: "Deposit" },
    { label: "Interest", value: "Interest" },
  ];

  return (
    <FilterButton
      options={options}
      selectedValues={selectedFilters}
      onChange={setSelectedFilters}
      buttonText="Filter"
      leftIcon={<img src={isDark ? filter : blackFilter} alt="filter" />}
      darkMode={isDark}
    />
  );
};

export default JournalingFilterButton;
