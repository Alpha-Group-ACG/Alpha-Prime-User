import React from "react";
import { Flex, Typography, Select } from "antd";
import "./Dropdown.scss";

const Dropdown = ({
  label = "",
  placeholder = "Select...",
  options = [],
  value,
  onChange,
  onSearch,
  className = "",
  width = 214,
  height = 44,
  fontSize = 20, // Default font size
  labelFontSize = 21,
  ...restProps
}) => {
  // Validate and clean options to prevent React child errors
  const validOptions = React.useMemo(() => {
    if (!Array.isArray(options)) return [];
    
    return options
      .filter(option => option && typeof option === 'object')
      .map(option => {
        try {
          return {
            label: String(option.label || option.name || ''),
            value: option.value || option.id || '',
            ...option // Keep other properties
          };
        } catch (error) {
          console.error('Error processing dropdown option:', option, error);
          return null;
        }
      })
      .filter(option => option && option.label && option.value);
  }, [options]);

  return (
    <Flex className={`custom-dropdown ${className}`}>
      {label && (
        <Typography
          className="dropdown-headline"
          style={{ fontSize: labelFontSize }}
        >
          {label}
        </Typography>
      )}
      <Select
        style={{ width, height, fontSize }}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onSearch={onSearch}
        options={validOptions}
        showSearch={!!onSearch}
        {...restProps}
      />
    </Flex>
  );
};

export default Dropdown;

{
  /* <Dropdown
  label="Status"
  defaultValue="Funded"
  value={selectedStatus}
  onChange={setSelectedStatus}
  options={[
    { value: "Funded", label: "Funded" },
    { value: "Payouts", label: "Payouts" },
  ]}
/>; */
}
