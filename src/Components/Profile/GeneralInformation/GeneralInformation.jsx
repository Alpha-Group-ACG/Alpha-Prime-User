import React, { useState } from "react";
import "./GeneralInformation.scss";
import SegmentedControl from "../../../ReusableComponents/SegmentedControl/SegmentedControl";
import { Checkbox, Flex, message } from "antd";
import { ReactComponent as EditIcon } from "../../../Assets/Icons/Editicon.svg";
import CustImage from "../../../Assets/Icons/Profile-picture.svg";
import InputField from "../../../ReusableComponents/InputField/InputField";
import SimpleDropdown from "../../../ReusableComponents/Dropdown/SimpleDropdown/SimpleDropdown";
import NormalButton from "../../../ReusableComponents/Button/NormalButton/NormalButton";
import { ReactComponent as OpenEye } from "../../../Assets/Icons/OpenEyeIcon.svg";
import { ReactComponent as CloseEye } from "../../../Assets/Icons/CloseEyeIcon.svg";
import { changePass, updateProfile } from "../../../utils/apis/auth";
import { useSelector } from "react-redux";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import CustomNotification from "../../../ReusableComponents/CustomNotification/CustomNotification";

const GeneralInformation = () => {
  const [selectedSegment, setSelectedSegment] = useState(() => {
    return localStorage.getItem("generalInfoTab") || "My Profile";
  });
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [selectedCity, setSelectedCity] = useState(null);
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showVerify, setShowVerify] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { idToken } = useSelector((state) => state.auth);

  const onChange = (e) => {
    console.log(`checked = ${e.target.checked}`);
  };

  return (
    <Flex className="general-info--main" vertical>
      <Flex className="general-info-segmented">
        <SegmentedControl
          options={["My Profile", "Password", "Account Setting"]}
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
              DavidHanson <br />
              <span>Funded Trader</span>
            </p>
            <Flex className="img-background">
              <EditIcon />
            </Flex>
          </Flex>
        </Flex>
        {selectedSegment === "My Profile" && (
          <Formik
            initialValues={{
              first_name: "",
              last_name: "",
              contact: "",
              country: "",
              country_code: "+91",
              city: "",
              email: "",
            }}
            validationSchema={Yup.object().shape({
              first_name: Yup.string().required("First name is required"),
              last_name: Yup.string().required("Last name is required"),
              contact: Yup.string().required("Contact is required"),
              country: Yup.string().required("Country is required"),
              city: Yup.string().required("City is required"),
              email: Yup.string()
                .email("Invalid email")
                .required("Email is required"),
            })}
            onSubmit={async (values, { setSubmitting }) => {
              try {
                setIsLoading(true);
                await updateProfile(idToken, values);
                // message.success("Profile updated successfully");
                CustomNotification.show("success");
              } catch (err) {
                console.error("Profile update error:", err);
                // message.error("Failed to update profile");
                CustomNotification.show("error");
              } finally {
                setIsLoading(false);
                setSubmitting(false);
              }
            }}
          >
            {({
              values,
              errors,
              touched,
              handleChange,
              setFieldValue,
              handleSubmit,
              isSubmitting,
            }) => (
              <Form className="inputs-and-button">
                <Flex className="all-inputs">
                  <Flex className="inputs">
                    <InputField
                      label="First Name"
                      name="first_name"
                      placeholder="Write..."
                      value={values.first_name}
                      onChange={handleChange}
                      error={touched.first_name && errors.first_name}
                    />
                    <InputField
                      label="Last Name"
                      name="last_name"
                      placeholder="Write..."
                      value={values.last_name}
                      onChange={handleChange}
                      error={touched.last_name && errors.last_name}
                    />
                    <InputField
                      label="Contact"
                      name="contact"
                      placeholder="+91 |"
                      value={values.contact}
                      onChange={handleChange}
                      error={touched.contact && errors.contact}
                    />
                  </Flex>

                  <Flex className="inputs">
                    <InputField
                      label="Email"
                      name="email"
                      placeholder="Enter Your Email"
                      value={values.email}
                      onChange={handleChange}
                      error={touched.email && errors.email}
                    />

                    <SimpleDropdown
                      label="Country"
                      placeholder="Select your Country"
                      value={values.country}
                      onChange={(val) => setFieldValue("country", val)}
                      options={[
                        { value: "India", label: "India" },
                        { value: "UK", label: "UK" },
                      ]}
                      error={touched.country && errors.country}
                    />

                    <SimpleDropdown
                      label="City"
                      placeholder="Select your City"
                      value={values.city}
                      onChange={(val) => setFieldValue("city", val)}
                      options={[
                        { value: "Mumbai", label: "Mumbai" },
                        { value: "Agra", label: "Agra" },
                        { value: "Bhopal", label: "Bhopal" },
                      ]}
                      error={touched.city && errors.city}
                    />
                  </Flex>
                </Flex>

                <Flex className="save-changes">
                  <NormalButton
                    text="Save Changes"
                    htmlType="submit"
                    loading={isLoading || isSubmitting}
                  />
                </Flex>
              </Form>
            )}
          </Formik>
        )}
        {selectedSegment === "Password" && (
          <Flex className="password-page">
            <Formik
              initialValues={{
                current_password: "",
                new_password: "",
                verify_password: "",
              }}
              validationSchema={Yup.object().shape({
                current_password: Yup.string().required(
                  "Current password is required"
                ),
                new_password: Yup.string()
                  .required("New password is required")
                  .min(6, "Password must be at least 6 characters"),
                verify_password: Yup.string()
                  .oneOf([Yup.ref("new_password")], "Passwords do not match")
                  .required("Please confirm your password"),
              })}
              onSubmit={async (values, { setSubmitting, resetForm }) => {
                try {
                  setIsLoading(true);
                  await changePass(idToken, {
                    current_password: values.current_password,
                    new_password: values.new_password,
                  });
                  // message.success("Password changed successfully");
                  CustomNotification.show("success");
                  resetForm();
                } catch (error) {
                  console.error("Error changing password:", error);
                  CustomNotification.show("error");
                } finally {
                  setIsLoading(false);
                  setSubmitting(false);
                }
              }}
            >
              {({
                values,
                errors,
                touched,
                handleChange,
                handleSubmit,
                setFieldValue,
                isSubmitting,
              }) => (
                <Form className="password-form">
                  <Flex className="all-inputs">
                    <Flex className="inputs">
                      <InputField
                        name="current_password"
                        label="Current Password"
                        placeholder="Enter Your Current Password"
                        type={showCurrent ? "text" : "password"}
                        value={values.current_password}
                        onChange={handleChange}
                        error={
                          touched.current_password && errors.current_password
                        }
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
                        name="new_password"
                        label="New Password"
                        placeholder="Enter Your Password"
                        type={showNew ? "text" : "password"}
                        value={values.new_password}
                        onChange={handleChange}
                        error={touched.new_password && errors.new_password}
                        suffixIcon={
                          showNew ? (
                            <CloseEye onClick={() => setShowNew(false)} />
                          ) : (
                            <OpenEye onClick={() => setShowNew(true)} />
                          )
                        }
                      />
                      <InputField
                        name="verify_password"
                        label="Verify Password"
                        placeholder="Enter Your Password"
                        type={showVerify ? "text" : "password"}
                        value={values.verify_password}
                        onChange={handleChange}
                        error={
                          touched.verify_password && errors.verify_password
                        }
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
                    <NormalButton
                      text="Save Changes"
                      htmlType="submit"
                      loading={isLoading || isSubmitting}
                    />
                  </Flex>
                </Form>
              )}
            </Formik>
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
              <Checkbox onChange={onChange}>
                Publically accessable data
              </Checkbox>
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
