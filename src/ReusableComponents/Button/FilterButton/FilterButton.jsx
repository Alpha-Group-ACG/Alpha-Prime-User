import { Dropdown, Card, Checkbox, Button, Radio } from "antd";
import { useState } from "react";
import "./FilterButton.scss"; // Reuse existing styles
import NormalButton from "../NormalButton/NormalButton";
import BorderButton from "../BorderButton/BorderButton";

const FilterButton = ({
  options = [],
  selectedValues = [],
  onChange = () => {},
  buttonText = "Filter",
  leftIcon = null,
  dropdownWidth = 180,
  className = "",
  darkMode = false,
  showClearButton = false,
  controlHeight = 30,
  isMulti = false,
}) => {
  const [visible, setVisible] = useState(false);

  const handleVisibleChange = (flag) => {
    setVisible(flag);
  };

  const toggleOption = (value) => {
    if (isMulti) {
      const newSelection = selectedValues.includes(value)
        ? selectedValues.filter((opt) => opt !== value)
        : [...selectedValues, value];
      onChange(newSelection);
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
        const isSelected = isMulti
          ? selectedValues.includes(option.value)
          : selectedValues === option.value;
        return (
          <div
            key={option.value}
            className={`checkbox-option ${isSelected ? "selected" : ""}`}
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
    >
      <Button
        className={`filter-panel-btn ${visible ? "active" : ""} ${className}`}
      >
        {leftIcon && <span style={{ marginRight: 6 }}>{leftIcon}</span>}
        <p className="filter-txt">{buttonText}</p>
      </Button>
    </Dropdown>
  );
};

export default FilterButton;
