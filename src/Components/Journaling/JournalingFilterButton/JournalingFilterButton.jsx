import { ReactComponent as FilterIcon } from "../../../Assets/Icons/filter.svg";
import filter from "../../../Assets/Icons/filter.svg";
import blackFilter from "../../../Assets/Icons/blackFilterButton.svg";
import { useTheme } from "../../../Context/ThemeContext";
import { useState } from "react";
import FilterButton from "../../../ReusableComponents/Button/FilterButton/FilterButton";

const JournalingFilterButton = ({
  options,
  selectedFilters,
  setSelectedFilters,
}) => {
  const { darkMode } = useTheme();
  const isDark = darkMode === "dark-mode";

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
