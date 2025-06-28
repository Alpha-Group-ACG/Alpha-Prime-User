import React, { useEffect, useState } from "react";
import { Flex } from "antd";
import InputField from "../../../../ReusableComponents/InputField/InputField";
import SimpleDropdown from "../../../../ReusableComponents/Dropdown/SimpleDropdown/SimpleDropdown";
import NormalButton from "../../../../ReusableComponents/Button/NormalButton/NormalButton";
import { getProfile, updateProfile } from "../../../../utils/apis/auth";
import { useSelector, useDispatch } from "react-redux";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import CustomNotification from "../../../../ReusableComponents/CustomNotification/CustomNotification";
import "./MyProfile.scss";
import { country } from "../../../../utils/helpers/CountryList";
import { setAuthData } from "../../../../utils/redux/reducers/authSlice";

const MyProfile = ({ setUserProfile, editMode, setEditMode }) => {
  const [isLoading, setIsLoading] = useState(false);
  const { idToken, currentUser } = useSelector((state) => state.auth);
  const authState = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const [profile, setProfile] = useState({});

  const fetchProfile = async () => {
    try {
      const response = await getProfile(idToken);
      console.log(response, ":response");

      if (response) {
        setProfile(response?.data);
        setUserProfile(response?.data);
      }
    } catch (error) { }
  };
  useEffect(() => {
    fetchProfile();
  }, []);

  return (
    <Formik
      initialValues={{
        first_name: profile.first_name || "",
        last_name: profile.last_name || "",
        contact: profile.contact || "",
        country: profile.country || "",
        country_code: profile.country_code || "+91",
        city: profile.city || "",
        email: profile.email || "",
      }}
      enableReinitialize={true}
      validationSchema={Yup.object().shape({
        first_name: Yup.string().required("First name is required"),
        last_name: Yup.string().required("Last name is required"),
        contact: Yup.string()
          .required("Contact is required")
          .matches(
            /^\d{6,15}$/,
            "Contact must be between 6 and 15 digits with no special characters"
          ),
        country: Yup.string().required("Country is required"),
        city: Yup.string().required("City is required"),
        email: Yup.string()
          .email("Invalid email")
          .required("Email is required"),
      })}
      onSubmit={async (values, { setSubmitting }) => {
        try {
          setIsLoading(true);
          const updateData = {
            first_name: values.first_name,
            last_name: values.last_name,
            contact: values.contact,
            country: values.country,
            country_code: values.country_code,
            city: values.city,
            email: values.email,
          };
          const response = await updateProfile(idToken, updateData);
          if (response?.status < 399) {
            dispatch(
              setAuthData({
                currentUser: {
                  ...currentUser,
                  fullname: values?.first_name +" "+ values?.last_name,
                },
                isAuthenticated: authState.isAuthenticated,
                idToken: authState.idToken,
                refreshToken: authState.refreshToken,
                rememberMe: authState.rememberMe
              })
            );
          }
          fetchProfile();
          setEditMode(false);
          CustomNotification.show(response?.data?.message, response?.status);
        } catch (err) {
          console.error("Profile update error:", err);
          CustomNotification.show(err.response?.data?.message || err.response?.data?.message, err?.response.status);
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
        isSubmitting,
      }) => (
        <Form className="inputs-and-button">
          <Flex className="all-inputs">
            <Flex className="inputs">
              <InputField
                label="First Name"
                name="first_name"
                placeholder="Enter Your First Name"
                value={values.first_name}
                onChange={handleChange}
                error={touched.first_name && errors.first_name}
                disabled={!editMode}
              />
              <InputField
                label="Last Name"
                name="last_name"
                placeholder="Enter Your Last Name"
                value={values.last_name}
                onChange={handleChange}
                error={touched.last_name && errors.last_name}
                disabled={!editMode}
              />
              <InputField
                label="Contact"
                name="contact"
                placeholder="Contact"
                value={values.contact}
                onChange={handleChange}
                error={touched.contact && errors.contact}
                disabled={!editMode}
              />
            </Flex>

            <Flex className="inputs">
              <InputField
                label="Email"
                name="email"
                placeholder="Enter Your Email"
                value={values.email}
                disabled
                onChange={handleChange}
                error={touched.email && errors.email}
              />

              <SimpleDropdown
                label="Country"
                placeholder="Select your Country"
                value={values.country}
                onChange={(val) => setFieldValue("country", val)}
                options={country.map((item) => ({
                  label: item.country,
                  value: item.country,
                }))}
                error={touched.country && errors.country}
                disabled={!editMode}
              />
              <InputField
                label="City"
                name="city"
                placeholder="Enter your City"
                value={values.city}
                onChange={handleChange}
                error={touched.city && errors.city}
                disabled={!editMode}
              />
            </Flex>
          </Flex>

          {editMode && (
            <Flex className="save-changes">
              <NormalButton
                text="Save Changes"
                htmlType="submit"
                loading={isLoading || isSubmitting}
              />
            </Flex>
          )}
        </Form>
      )}
    </Formik>
  );
};

export default MyProfile;
