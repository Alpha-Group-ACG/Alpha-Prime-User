import { Dropdown, Card, Checkbox, Button } from "antd";
import { useState } from "react";
import "./FilterButton.scss"; // Reuse existing styles
import BorderButton from "../BorderButton/BorderButton";
import { useTheme } from "../../../Context/ThemeContext";
import filter from "../../../Assets/Icons/filter.svg";
import blackFilter from "../../../Assets/Icons/blackFilterButton.svg";

const FilterButton = ({
  options = [],
  selectedValues = [],
  onChange = () => {},
  buttonText = "Filter",
  leftIcon = null,
  dropdownWidth = 180,
  className = "",
  showClearButton = false,
  controlHeight = 30,
  isMulti = false,
}) => {
  const [visible, setVisible] = useState(false);
  const { darkMode } = useTheme();
  const isDark = darkMode === "dark-mode";
  const handleVisibleChange = (flag) => {
    setVisible(flag);
  };

  const toggleOption = (value) => {
    const allValues = options
      .map((opt) => opt.value)
      .filter((val) => val !== null);
  
    if (isMulti) {
      if (value === null) {
        // If "All" clicked, toggle select all
        const allSelected =
          selectedValues.length === allValues.length &&
          allValues.every((val) => selectedValues.includes(val));
  
        onChange(allSelected ? [] : allValues);
      } else {
        let newSelection = selectedValues.includes(value)
          ? selectedValues.filter((opt) => opt !== value)
          : [...selectedValues, value];
  
        // If all individual options are selected after this change, ensure "All" is reflected
        if (
          newSelection.length === allValues.length &&
          allValues.every((val) => newSelection.includes(val))
        ) {
          // All options selected
          newSelection = allValues;
        }
  
        onChange(newSelection);
      }
    } else {
      onChange(selectedValues === value ? null : value);
    }
  };
  

  const filterContent = (
    <Card
      bordered
      className="filter-dropdown-card-v2"
      style={{ minWidth: dropdownWidth }}
    >
      {options.map((option) => {
        let isSelected;

        if (isMulti) {
          if (option.value === null) {
            // "All" checkbox logic
            const allValues = options
              .map((opt) => opt.value)
              .filter((val) => val !== null);
            isSelected =
              selectedValues.length === allValues.length &&
              allValues.every((val) => selectedValues.includes(val));
          } else {
            isSelected = selectedValues.includes(option.value);
          }
        } else {
          isSelected = selectedValues === option.value;
        }
        

        return (
          <div
            key={option.value}
            className={`checkbox-option ${isSelected ? "selected" : ""}`}
            onClick={()=>toggleOption(option.value)}
          >
            <Checkbox
              checked={isSelected}
              onChange={() => toggleOption(option.value)}
            >
              {option.label}
            </Checkbox>
          </div>
        );
      })}
      {showClearButton && (
        <div className="clear-button">
          <BorderButton
            text="Clear"
            controlHeight={controlHeight}
            onClick={() => onChange(isMulti ? [] : null)}
          />
        </div>
      )}
    </Card>
  );

  return (
    <Dropdown
      dropdownRender={() => filterContent}
      trigger={["click"]}
      onOpenChange={handleVisibleChange}
      open={visible}
      placement="bottomRight"
      getPopupContainer={(trigger) => trigger.parentNode}
    >
      <Button
        className={`filter-panel-btn ${visible ? "active" : ""} ${className}`}
      >
        <span style={{ marginRight: 6 }}>
          {<img src={isDark ? filter : blackFilter} alt="filter" />}
        </span>
        <p className="filter-txt">{buttonText}</p>
      </Button>
    </Dropdown>
  );
};

export default FilterButton;
