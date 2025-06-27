import React from "react";
import { Flex, Typography, Select } from "antd";
import "./SimpleDropdown.scss";
import { ReactComponent as DropdownIcon } from "../../../Assets/Icons/Expand-downarrow.svg";
import { useTheme } from "../../../Context/ThemeContext";
import { ReactComponent as BlackDropdownIcon } from "../../../Assets/Icons/lightModeDownArrow.svg";

const SimpleDropdown = ({
  label,
  placeholder = "Select...",
  options = [],
  value,
  onChange,
  onSearch,
  className = "",
  loading = false,
  error,
  multiple = false, // New prop to toggle multi-select
  isSearchable = true, // Add isSearchable prop with default true
  ...restProps
}) => {
  const { darkMode } = useTheme();
  const isDark = darkMode == "dark-mode";
  return (
    <Flex className={`custom-simpledropdown ${className}`}>
      {label && (
        <Typography className="simpledropdown-headline">{label}</Typography>
      )}
      <Select
        mode={multiple ? "multiple" : "single"} // Toggle between single and multiple modes
        showSearch={isSearchable} // Use isSearchable prop here
        placeholder={placeholder}
        optionFilterProp="label"
        value={multiple ? value || [] : value || undefined} // Handle array for multi-select
        onChange={(value, option) => {
          onChange(value, option);
        }}
        onSearch={onSearch}
        options={options}
        className="dropdown-selector"
        suffixIcon={isDark ? <DropdownIcon /> : <BlackDropdownIcon />}
        loading={loading}
        allowClear
        {...restProps}
      />
      {error && <Typography className="input-error">{error}</Typography>}
    </Flex>
  );
};

export default SimpleDropdown;
