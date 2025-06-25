import React, { useState } from "react";
import { Checkbox, Flex } from "antd";
import InputField from "../../../../ReusableComponents/InputField/InputField";
import SimpleDropdown from "../../../../ReusableComponents/Dropdown/SimpleDropdown/SimpleDropdown";
import NormalButton from "../../../../ReusableComponents/Button/NormalButton/NormalButton";
import "./AccountSettings.scss";

const AccountSettings = () => {
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [selectedCity, setSelectedCity] = useState(null);

  const onChange = (e) => {
    console.log(`checked = ${e.target.checked}`);
  };

  return (
    <Flex className="account-setting">
      <Flex className="input-and-checkbox">
        <Flex className="inputs">
          <InputField placeholder="Enter Your Name" label="User Name" />
          <SimpleDropdown
            label="Language"
            placeholder="Select Your Language"
            value={selectedCountry}
            onChange={(val) => setSelectedCountry(val)}
            options={[
              { value: "Hindi", label: "Hindi" },
              { value: "English", label: "English" },
            ]}
          />
          <SimpleDropdown
            label="Time Zone"
            placeholder="Select Your Time Zone"
            value={selectedCity}
            onChange={(val) => setSelectedCity(val)}
            options={[
              { value: "1pm", label: "1pm" },
              { value: "2pm", label: "2pm" },
              { value: "4pm", label: "4pm" },
            ]}
          />
        </Flex>
        <Checkbox onChange={onChange}>Publically accessable data</Checkbox>
      </Flex>
      <Flex className="save-changes">
        <NormalButton text="Save Changes" />
      </Flex>
    </Flex>
  );
};

export default AccountSettings;
