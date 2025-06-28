import React, { useEffect, useState } from "react";
import "./GeneralInformation.scss";
import SegmentedControl from "../../../ReusableComponents/SegmentedControl/SegmentedControl";
import { Flex } from "antd";
import { ReactComponent as EditIcon } from "../../../Assets/Icons/Editicon.svg";
import CustImage from "../../../Assets/Icons/Profile-picture.svg";
import MyProfile from "./MyProfile/MyProfile";
import PasswordSettings from "./PasswordSettings/PasswordSettings";
import AccountSettings from "./AccountSettings/AccountSettings";
import { getProfile } from "../../../utils/apis/auth";
import { useSelector } from "react-redux";

const GeneralInformation = () => {
  const [selectedSegment, setSelectedSegment] = useState(() => {
    return localStorage.getItem("generalInfoTab") || "My Profile";
  });

  const { idToken, currentUser } = useSelector((state) => state.auth);
  const [userProfile, setUserProfile] = useState({});
  const [editMode, setEditMode] = useState(false);

  const fetchProfile = async () => {
    try {
      const response = await getProfile(idToken);
      if (response) {
        setUserProfile(response?.data);
      }
    } catch (error) {}
  };
  useEffect(() => {
    fetchProfile();
  }, []);

  return (
    <Flex className="general-info--main" vertical>
      <Flex className="general-info-segmented">
        <SegmentedControl
          options={["My Profile", "Password"]} //
          value={selectedSegment}
          onChange={(val) => {
            setSelectedSegment(val);
            localStorage.setItem("generalInfoTab", val);
          }}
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
              <span style={{ fontWeight: "900",textTransform:"capitalize" }}>
                {userProfile.first_name}&nbsp;
                {userProfile.last_name}
              </span>{" "}
              <br />
              <span>Funded Trader</span>
            </p>
            <Flex
              className="img-background"
              onClick={() => setEditMode((prev) => !prev)}
              style={{ cursor: "pointer" }}
            >
              <EditIcon />
            </Flex>
          </Flex>
        </Flex>
        {selectedSegment === "My Profile" && (
          <MyProfile
            setUserProfile={setUserProfile}
            editMode={editMode}
            setEditMode={setEditMode}
            userProfile={userProfile}
            fetchProfile={fetchProfile}
          />
        )}
        {selectedSegment === "Password" && <PasswordSettings />}
        {selectedSegment === "Account Setting" && <AccountSettings />}
      </Flex>
    </Flex>
  );
};

export default GeneralInformation;
