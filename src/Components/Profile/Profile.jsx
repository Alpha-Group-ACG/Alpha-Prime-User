import { Flex } from "antd";
import React from "react";
import "./Profile.scss";
import CustomTabs from "../../ReusableComponents/CustomTabs/CustomTabs";
import GeneralInformation from "./GeneralInformation/GeneralInformation";
import Verification from "./Verification/Verification";
import Achievements from "./Achievements/Achievements";
import {
  Routes,
  Route,
  useLocation,
  useNavigate,
  Navigate,
} from "react-router-dom";
import Documents from "./Documents/Documents";

const Profile = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const tabItems = [
    { label: "General Information", key: "general" },
    { label: "Verification", key: "verification" },
    { label: "Achievements", key: "achievements" },
    { label: "Documents", key: "documents" },
  ];

  const activeTabKey = location.pathname.split("/").pop();

  return (
    <Flex className="Profile-main" vertical>
      <Flex className="tabs">
        <CustomTabs
          items={tabItems}
          breakpoint={450}
          activeKey={activeTabKey}
          onChange={(key) => {
            navigate(`/profile/${key}`);
            localStorage.setItem("profileActiveTab", key);
          }}
        />
      </Flex>
      <div className="tab-content">
        <Routes>
          <Route path="/" element={<Navigate to={`general`} replace />} />
          <Route path="general" element={<GeneralInformation />} />
          <Route path="verification" element={<Verification />} />
          <Route path="achievements" element={<Achievements />} />
          <Route path="documents" element={<Documents />} />
        </Routes>
      </div>
    </Flex>
  );
};

export default Profile;
