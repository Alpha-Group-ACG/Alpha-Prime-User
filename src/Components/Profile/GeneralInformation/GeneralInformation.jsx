import React, { useState } from "react";
import "./GeneralInformation.scss";
import SegmentedControl from "../../../ReusableComponents/SegmentedControl/SegmentedControl";
import { Checkbox, Flex } from "antd";
import { ReactComponent as EditIcon } from "../../../Assets/Icons/Editicon.svg";
import CustImage from "../../../Assets/Icons/Profile-picture.svg";
import InputField from "../../../ReusableComponents/InputField/InputField";
import SimpleDropdown from "../../../ReusableComponents/Dropdown/SimpleDropdown/SimpleDropdown";
import NormalButton from "../../../ReusableComponents/Button/NormalButton/NormalButton";
import { ReactComponent as OpenEye } from "../../../Assets/Icons/OpenEyeIcon.svg";
import { ReactComponent as CloseEye } from "../../../Assets/Icons/CloseEyeIcon.svg";

const GeneralInformation = () => {
  const [selectedSegment, setSelectedSegment] = useState("My Profile");
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [selectedCity, setSelectedCity] = useState(null);
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew ] = useState (false);
  const [showVerify, setShowVerify ] = useState (false);

  const onChange = (e) => {
    console.log(`checked = ${e.target.checked}`);
  };

  return (
    <Flex className="general-info--main" vertical>
      <Flex className="general-info-segmented">
        <SegmentedControl
          options={["My Profile", "Password", "Account Setting"]}
          defaultValue="My Profile"
          onChange={(val) => setSelectedSegment(val)}
          breakpoint={400}
          newClassName="round"
          className="ac-analysis-segmented bb-generic"
        />
      </Flex>

      <Flex className="profile-info-main">
        <Flex className="customer-image-info">
          <Flex className="customer-image">
            <img src={CustImage} alt="Customer" />
          </Flex>
          <Flex className="customer-name">
            <p>
              DavidHanson <br />
              <span>Funded Trader</span>
            </p>
            <Flex className="img-background">
              <EditIcon />
            </Flex>
          </Flex>
        </Flex>
        {selectedSegment === "My Profile" && (
          <Flex className="inputs-and-button">
            <Flex className="all-inputs">
              <Flex className="inputs">
                <InputField placeholder="Write..." label="First Name" />
                <InputField placeholder="Write..." label="Last Name" />
                <InputField placeholder="+91 |" label="Contact" />
              </Flex>
              <Flex className="inputs">
                <InputField placeholder="Enter Your Email" label="Email" />
                <SimpleDropdown
                  label="Country"
                  placeholder="Select your Country"
                  value={selectedCountry}
                  onChange={(val) => setSelectedCountry(val)}
                  options={[
                    { value: "India", label: "India" },
                    { value: "UK", label: "UK" },
                  ]}
                />
                <SimpleDropdown
                  label="City"
                  placeholder="Select your City"
                  value={selectedCity}
                  onChange={(val) => setSelectedCity(val)}
                  options={[
                    { value: "Mumbai", label: "Mumbai" },
                    { value: "Agra", label: "Agra" },
                    { value: "Bhopal", label: "Bhopal" },
                  ]}
                />
              </Flex>
            </Flex>

            <Flex className="save-changes">
              <NormalButton text="Save Changes" />
            </Flex>
          </Flex>
        )}
        {selectedSegment === "Password" && (
          <Flex className="password-page">
            <Flex className="all-inputs">
              <Flex className="inputs">
                <InputField
                  label="Current Password"
                  placeholder="Enter Your Current Password"
                  type={showCurrent ? "text" : "password"}
                  suffixIcon={
                    showCurrent ? (
                      <CloseEye onClick={() => setShowCurrent(false)} />
                    ) : (
                      <OpenEye onClick={() => setShowCurrent(true)} />
                    )
                  }
                />
              </Flex>
              <Flex className="inputs">
                <InputField
                  label="New Password"
                  placeholder="Enter Your Password"
                  type={showNew ? "text" : "password"}
                  suffixIcon={
                    showNew ? (
                      <CloseEye onClick={() => setShowNew(false)} />
                    ) : (
                      <OpenEye onClick={() => setShowNew(true)} />
                    )
                  }
                />
                <InputField
                  label="Verify Password"
                  placeholder="Enter Your Password"
                  type={showVerify ? "text" : "password"}
                  suffixIcon={
                    showVerify ? (
                      <CloseEye onClick={() => setShowVerify(false)} />
                    ) : (
                      <OpenEye onClick={() => setShowVerify(true)} />
                    )
                  }
                />
              </Flex>
            </Flex>
            <Flex className="save-changes">
              <NormalButton text="Save Changes" />
            </Flex>
          </Flex>
        )}
        {selectedSegment === "Account Setting" && (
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
        )}
      </Flex>
    </Flex>
  );
};

export default GeneralInformation;
