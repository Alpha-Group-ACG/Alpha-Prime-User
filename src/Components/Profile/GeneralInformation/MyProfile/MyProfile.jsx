import React, { useEffect, useState } from "react";
import { Flex } from "antd";
import InputField from "../../../../ReusableComponents/InputField/InputField";
import SimpleDropdown from "../../../../ReusableComponents/Dropdown/SimpleDropdown/SimpleDropdown";
import NormalButton from "../../../../ReusableComponents/Button/NormalButton/NormalButton";
import { getProfile, updateProfile } from "../../../../utils/apis/auth";
import { useSelector } from "react-redux";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import CustomNotification from "../../../../ReusableComponents/CustomNotification/CustomNotification";
import "./MyProfile.scss";

const MyProfile = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { idToken } = useSelector((state) => state.auth);
  const [profile, setProfile] = useState({});

  const fetchProfile = async () => {
    try {
      const response = await getProfile(idToken);
      
      if (response) {
        setProfile();
      }
    } catch (error) {}
  };
  useEffect(() => {
    fetchProfile();
  }, []);

  return (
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
          CustomNotification.show("success");
        } catch (err) {
          console.error("Profile update error:", err);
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
  );
};

export default MyProfile;
