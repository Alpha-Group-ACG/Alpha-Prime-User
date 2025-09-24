import React, { useEffect, useState, useCallback } from "react";
import "./NewPayout.scss";
import { Link } from "react-router-dom";
import { Flex } from "antd";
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

  const payoutMethodOptions = [
    // { label: "Deel", value: "DEEL" },
    { label: "Wire", value: "WIRE" },
  ];

  const fetchEligibleAccount = useCallback(async () => {
    try {
      // setIsLoading(true);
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
  }, [idToken]);

  useEffect(() => {
    if (idToken) fetchEligibleAccount();
  }, [idToken, fetchEligibleAccount]);

  const validationSchema = Yup.object().shape({
    payout_type: Yup.string().required("Payout type is required"),
    login_id: Yup.string().when("payout_type", {
      is: (val) => val !== "SALARY",
      then: (schema) => schema.required("Account is required"),
      otherwise: (schema) => schema.strip(),
    }),
    method: Yup.string().required("Payout method is required"),
    amount: Yup.number()
      .typeError("Amount must be a number")
      .required("Amount is required")
      .positive("Amount must be positive"),
  });

  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    try {
      setIsLoading(true);
      const payload = { ...values };
      if (payload?.payout_type === "SALARY") {
        delete payload.login_id;
      }
      await payoutRequest(idToken, payload);
      CustomNotification.show("success", 200);
      resetForm();
      if (onSuccess) onSuccess();
    } catch (error) {
      console.error("Error submitting payout request:", error);
      CustomNotification.show(
        error?.response?.data?.detail || "Error submitting payout request",
        4000
      );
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
          method: "WIRE",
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
              {values.payout_type !== "SALARY" && (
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
              )}

              <SimpleDropdown
                label="Payout Type"
                placeholder="Select Payout Type"
                value={values.payout_type}
                onChange={(val) => {
                  setFieldValue("payout_type", val);
                  if (val === "SALARY") {
                    setFieldValue("login_id", "");
                  }
                }}
                options={[{ value: "PFS", label: "PFS" }, { value: "SALARY", label: "SALARY" }]}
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
                options={payoutMethodOptions}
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
