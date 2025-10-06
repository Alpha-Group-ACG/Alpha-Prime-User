import React, { useState } from "react";
import { Flex } from "antd";
import { ReactComponent as OpenEye } from "../../../../Assets/Icons/OpenEyeIcon.svg";
import { ReactComponent as CloseEye } from "../../../../Assets/Icons/CloseEyeIcon.svg";
import InputField from "../../../../ReusableComponents/InputField/InputField";
import NormalButton from "../../../../ReusableComponents/Button/NormalButton/NormalButton";
import { changePass } from "../../../../utils/apis/auth";
import { useSelector } from "react-redux";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import CustomNotification from "../../../../ReusableComponents/CustomNotification/CustomNotification";
import "./PasswordSettings.scss";

const PasswordSettings = () => {
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showVerify, setShowVerify] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { idToken } = useSelector((state) => state.auth);

  return (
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
            const response = await changePass(idToken, {
              current_password: values.current_password,
              new_password: values.new_password,
            });
            CustomNotification.show(response?.data.message, 200);
            resetForm();
          } catch (error) {
            console.error("Error changing password:", error);
            CustomNotification.show(error?.response?.data.message, 400);
          } finally {
            setIsLoading(false);
            setSubmitting(false);
          }
        }}
      >
        {({ values, errors, touched, handleChange, isSubmitting }) => (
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
                  error={touched.current_password && errors.current_password}
                  suffixIcon={
                    showCurrent ? (
                      <OpenEye onClick={() => setShowCurrent(!showCurrent)} />
                    ) : (
                      <CloseEye onClick={() => setShowCurrent(!showCurrent)} />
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
                      <OpenEye onClick={() => setShowNew(!showNew)} />
                    ) : (
                      <CloseEye onClick={() => setShowNew(!showNew)} />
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
                  error={touched.verify_password && errors.verify_password}
                  suffixIcon={
                    showVerify ? (
                      <OpenEye onClick={() => setShowVerify(!showVerify)} />
                    ) : (
                      <CloseEye onClick={() => setShowVerify(!showVerify)} />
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
  );
};

export default PasswordSettings;
