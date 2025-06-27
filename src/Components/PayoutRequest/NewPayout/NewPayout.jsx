import React, { useEffect, useState } from "react";
import "./NewPayout.scss";
import { Link } from "react-router-dom";
import { Flex, message } from "antd";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { useSelector } from "react-redux";

import CustomBreadcrumb from "../../../ReusableComponents/CustomBreadcrumb/CustomBreadcrumb";
import SimpleDropdown from "../../../ReusableComponents/Dropdown/SimpleDropdown/SimpleDropdown";
import InputField from "../../../ReusableComponents/InputField/InputField";
import NormalButton from "../../../ReusableComponents/Button/NormalButton/NormalButton";
import { getEligibleAccount, payoutRequest } from "../../../utils/apis/payout";
import CustomNotification from "../../../ReusableComponents/CustomNotification/CustomNotification";

const NewPayout = ({ onSuccess, CustomBreadcrumbVisible }) => {
  const { idToken } = useSelector((state) => state.auth);
  const [eligibleAccount, setEligibleAccount] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const items = [
    { title: <Link to="/payout-request">Payout Request</Link> },
    { title: <span className="code-page">Request a New Payout</span> },
  ];

  console.log("CustomBreadcrumbVisible", CustomBreadcrumbVisible);

  const fetchEligibleAccount = async () => {
    try {
      setIsLoading(true);
      const userData = await getEligibleAccount(idToken);
      setEligibleAccount(
        userData?.data?.data?.data?.map((item) => ({
          label: item?.account,
          value: item?.account,
          amount: item?.payable_amt,
        })) || []
      );
    } catch (error) {
      console.error("Error fetching Eligible account:", error);
      setEligibleAccount([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (idToken) fetchEligibleAccount();
  }, [idToken]);

  const validationSchema = Yup.object().shape({
    login_id: Yup.string().required("Account is required"),
    payout_type: Yup.string().required("Payout type is required"),
    method: Yup.string().required("Payout method is required"),
    amount: Yup.number()
      .typeError("Amount must be a number")
      .required("Amount is required")
      .positive("Amount must be positive"),
  });

  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    try {
      setIsLoading(true);
      await payoutRequest(idToken, values);
      CustomNotification.show("success");
      // message.success("Payout request submitted!");
      resetForm();
      if (onSuccess) onSuccess();
    } catch (error) {
      console.error("Error submitting payout request:", error);
      CustomNotification.show("error");
      // message.error("Failed to submit payout request.");
    } finally {
      setIsLoading(false);
      setSubmitting(false);
    }
  };

  return (
    <Flex className="new-payout-container" vertical>
      {CustomBreadcrumbVisible ? (
        <></>
      ) : (
        <Flex className="new-payout-header">
          <CustomBreadcrumb items={items} />
        </Flex>
      )}

      <Formik
        initialValues={{
          login_id: "",
          payout_type: "PFS",
          method: "WISE",
          amount: "",
        }}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({
          values,
          errors,
          touched,
          setFieldValue,
          handleSubmit,
          isSubmitting,
        }) => (
          <Form className="new-payout-form">
            <Flex className="new-payout-form-wrapper">
              <SimpleDropdown
                label="Account"
                placeholder="Select Account"
                value={values.login_id}
                onChange={(val, option) => {
                  setFieldValue("login_id", val);
                  setFieldValue("amount", option?.amount || "");
                }}
                isSearchable={false}
                options={eligibleAccount}
                className="simple-dropdown"
                error={touched.login_id && errors.login_id}
              />

              <SimpleDropdown
                label="Payout Type"
                placeholder="Select Payout Type"
                value={values.payout_type}
                onChange={(val) => setFieldValue("payout_type", val)}
                options={[{ value: "PFS", label: "PFS" }]}
                className="simple-dropdown"
                isSearchable={false}
                error={touched.payout_type && errors.payout_type}
              />
            </Flex>

            <Flex className="new-payout-form-wrapper2">
              <SimpleDropdown
                label="Payout Method"
                placeholder="Select Payout Method"
                value={values.method}
                isSearchable={false}
                onChange={(val) => setFieldValue("method", val)}
                options={[{ value: "WISE", label: "WISE" }]}
                className="simple-dropdown"
                error={touched.method && errors.method}
              />

              <InputField
                label="Amount"
                placeholder="Enter your amount"
                value={values.amount}
                onChange={(e) => setFieldValue("amount", e.target.value)}
                error={touched.amount && errors.amount}
              />
            </Flex>

            <Flex className="new-payout-btn">
              <NormalButton
                text="Request Payout"
                htmlType="submit"
                enableLoader={true}
                width={166}
                loading={isLoading || isSubmitting}
              />
            </Flex>
          </Form>
        )}
      </Formik>
    </Flex>
  );
};

export default NewPayout;
