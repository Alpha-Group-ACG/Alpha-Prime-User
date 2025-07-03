import { useState } from "react";
import { Modal, Form, Radio, Rate, Flex, TimePicker } from "antd";
import "./AddTradeModal.scss";
import dayjs from "dayjs";
import SimpleDropdown from "../../../Dropdown/SimpleDropdown/SimpleDropdown";
import InputField from "../../../InputField/InputField";
import TextAreaField from "../../../TextAreaFiled/TextAreaField";
import NormalButton from "../../../Button/NormalButton/NormalButton";
import DatePicker from "../../../DatePicker/DatePicker";
import { useSelector } from "react-redux";
import { createTradeJournal } from "../../../../utils/apis/tradeJournal";
import CustomNotification from "../../../CustomNotification/CustomNotification";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import TimePickerField from "../../../TimePicker/TimePickerField";

const AddTradeModal = ({ open, onClose, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { idToken } = useSelector((state) => state.auth);

  const initialValues = {
    date: null,
    symbol: "",
    trade_type: "",
    entry: "",
    counter_trend: false,
    trigger: "",
    supporting_evidence: "",
    opposing_evidence: "",
    heads_up: "",
    notes: "",
    alerts_placed: false,
    order_price: "",
    profit: "",
    max_stop_price: "",
    size: "",
    max_loss: "",
    technical_stop: "",
    exit_target: "",
    // time_stop: "",
    time_stop: null,
    risk_or_reward: "",
    system_rules: 3,
    result_in_fear: 1,
    greed_or_pride: 2,
  };

  const validationSchema = Yup.object({
    date: Yup.string().required("Date is required"),
    symbol: Yup.string().required("Symbol is required"),
    trade_type: Yup.string()
      .oneOf(["Buy", "Sell"], "Invalid trade type")
      .required("Trade type is required"),
    entry: Yup.string()
      .oneOf(["In", "Out"], "Entry must be In or Out")
      .required("Entry is required"),
    counter_trend: Yup.boolean(),
    trigger: Yup.string().required("Trigger is required"),
    supporting_evidence: Yup.string().required(
      "Supporting evidence is required"
    ),
    opposing_evidence: Yup.string().required("Opposing evidence is required"),
    heads_up: Yup.string().required("Heads up is required"),
    notes: Yup.string(),
    alerts_placed: Yup.boolean(),
    order_price: Yup.number()
      .typeError("Order price must be a number")
      .required("Order price is required"),
    profit: Yup.number()
      .typeError("Profit must be a number")
      .required("Profit is required"),
    max_stop_price: Yup.number()
      .typeError("Max stop price must be a number")
      .required("Max stop price is required"),
    size: Yup.number()
      .typeError("Size must be a number")
      .required("Size is required"),
    max_loss: Yup.number()
      .typeError("Max loss must be a number")
      .required("Max loss is required"),
    technical_stop: Yup.number()
      .typeError("Technical stop must be a number")
      .required("Technical stop is required"),
    exit_target: Yup.number()
      .typeError("Exit target must be a number")
      .required("Exit target is required"),
    time_stop: Yup.string()
      .matches(
        /^\d{2}:\d{2}(:\d{2})?$/,
        "Time stop must be in hh:mm or hh:mm:ss format"
      )
      .required("Time stop is required"),
    risk_or_reward: Yup.string().required("Risk/Reward is required"),
    system_rules: Yup.number().min(1).max(5),
    result_in_fear: Yup.number().min(1).max(5),
    greed_or_pride: Yup.number().min(1).max(5),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values, { resetForm }) => {
      setLoading(true);
      try {
        const response = await createTradeJournal(idToken, values);
        CustomNotification.show(response?.data.message, response?.status);
        resetForm();
        if (onSuccess) onSuccess();
        onClose();
        navigate("/journaling");
      } catch (error) {
        CustomNotification.show(
          "Failed to create trade journal.",
          error?.response?.status
        );
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <Modal
      title="Create Trade Journal"
      footer={null}
      open={open}
      centered
      onCancel={() => {
        formik.resetForm();
        onClose();
      }}
      wrapClassName="addTrade-modal-wrapper"
      className="addTrade-modal"
      width={940}
      destroyOnClose
    >
      <Form
        layout="vertical"
        className="antTradeModal-form"
        onFinish={formik.handleSubmit}
      >
        <div className="addTradeModal-cont1 grid-container">
          <div className="addTrade-date">
            <label className="addTrade-text"> Date </label>
            <DatePicker
              className="date-addTrade"
              value={formik.values.date ? dayjs(formik.values.date) : null}
              onChange={(date) =>
                formik.setFieldValue("date", date ? date.toISOString() : null)
              }
            />
            {formik.touched.date && formik.errors.date && (
              <div className="error-message">{formik.errors.date}</div>
            )}
          </div>

          <InputField
            label="Symbol"
            placeholder="Enter symbol"
            value={formik.values.symbol}
            onChange={(e) => formik.setFieldValue("symbol", e.target.value)}
            onBlur={formik.handleBlur}
            error={formik.errors.symbol}
          />

          <SimpleDropdown
            label="Trade Type"
            placeholder="Select trade type"
            value={formik.values.trade_type}
            onChange={(value) => formik.setFieldValue("trade_type", value)}
            onBlur={() => formik.setFieldTouched("trade_type", true)}
            options={[
              { value: "Buy", label: "Buy" },
              { value: "Sell", label: "Sell" },
            ]}
            isSearchable={false}
            className="simple-dropdown"
            error={formik.errors.trade_type}
          />
        </div>

        <div className="addTradeModal-cont2 grid-container">
          <label className="addTrade-text">
            Is this a Counter Trend Trade?
          </label>
          <Radio.Group
            className="addTrade-radio"
            value={formik.values.counter_trend ? "yes" : "no"}
            onChange={(e) =>
              formik.setFieldValue("counter_trend", e.target.value === "yes")
            }
          >
            <Radio value="yes" className="radio-text">
              Yes
            </Radio>
            <Radio value="no" className="radio-text">
              No
            </Radio>
          </Radio.Group>
        </div>

        <div className="addTradeModal-cont3 grid-container">
          <TextAreaField
            label="Trigger"
            placeholder="Enter trigger"
            minHeight={78}
            value={formik.values.trigger}
            onChange={(e) => formik.setFieldValue("trigger", e.target.value)}
            onBlur={formik.handleBlur}
            error={formik.errors.trigger}
          />

          <TextAreaField
            label="Supporting Evidence"
            placeholder="Enter supporting evidence"
            minHeight={78}
            value={formik.values.supporting_evidence}
            onChange={(e) =>
              formik.setFieldValue("supporting_evidence", e.target.value)
            }
            onBlur={formik.handleBlur}
            error={formik.errors.supporting_evidence}
          />

          <TextAreaField
            label="Opposing Evidence"
            placeholder="Enter opposing evidence"
            minHeight={78}
            value={formik.values.opposing_evidence}
            onChange={(e) =>
              formik.setFieldValue("opposing_evidence", e.target.value)
            }
            onBlur={formik.handleBlur}
            error={formik.errors.opposing_evidence}
          />
        </div>

        <TextAreaField
          label="Heads Up"
          placeholder="Enter heads up"
          minHeight={78}
          value={formik.values.heads_up}
          onChange={(e) => formik.setFieldValue("heads_up", e.target.value)}
          onBlur={formik.handleBlur}
          error={formik.errors.heads_up}
        />

        <div className="addTradeModal-cont3 grid-container">
          <InputField
            label="Profit"
            placeholder="Enter profit"
            value={formik.values.profit}
            onChange={(e) =>
              formik.setFieldValue(
                "profit",
                e.target.value.replace(/[^0-9.]/g, "")
              )
            }
            onBlur={formik.handleBlur}
            error={formik.errors.profit}
          />

          <SimpleDropdown
            label="Entry"
            placeholder="Select entry"
            value={formik.values.entry}
            onChange={(value) => formik.setFieldValue("entry", value)}
            onBlur={() => formik.setFieldTouched("entry", true)}
            options={[
              { value: "In", label: "In" },
              { value: "Out", label: "Out" },
            ]}
            isSearchable={false}
            className="simple-dropdown"
            error={formik.errors.entry}
          />
        </div>

        <div className="addTradeModal-cont4 grid-container">
          <p className="addTrade-text">Entry Plan</p>
          <p className="addTrade-text">Exit Plan</p>
        </div>

        <div className="addTradeModal-cont3 grid-container">
          <InputField
            label="Max Stop Price"
            placeholder="Enter max stop price"
            value={formik.values.max_stop_price}
            onChange={(e) =>
              formik.setFieldValue(
                "max_stop_price",
                e.target.value.replace(/[^0-9.]/g, "")
              )
            }
            onBlur={formik.handleBlur}
            error={formik.errors.max_stop_price}
          />

          <InputField
            label="Technical Stop"
            placeholder="Enter technical stop"
            value={formik.values.technical_stop}
            onChange={(e) =>
              formik.setFieldValue(
                "technical_stop",
                e.target.value.replace(/[^0-9.]/g, "")
              )
            }
            onBlur={formik.handleBlur}
            error={formik.errors.technical_stop}
          />
        </div>

        <div className="addTradeModal-cont3 grid-container">
          <InputField
            label="Exit Target/ Trigger"
            placeholder="Enter exit target/trigger"
            value={formik.values.exit_target}
            onChange={(e) =>
              formik.setFieldValue(
                "exit_target",
                e.target.value.replace(/[^0-9.]/g, "")
              )
            }
            onBlur={formik.handleBlur}
            error={formik.errors.exit_target}
          />

          <InputField
            label="Size"
            placeholder="Enter size"
            value={formik.values.size}
            onChange={(e) =>
              formik.setFieldValue(
                "size",
                e.target.value.replace(/[^0-9.]/g, "")
              )
            }
            onBlur={formik.handleBlur}
            error={formik.errors.size}
          />
        </div>

        <div className="addTradeModal-cont3 grid-container">
          <TimePickerField
            label="Time Stop"
            placeholder="Select time stop"
            value={formik.values.time_stop}
            onChange={(timeString) =>
              formik.setFieldValue("time_stop", timeString || "")
            }
            onBlur={formik.handleBlur}
            error={formik.touched.time_stop && formik.errors.time_stop}
          />

          <InputField
            label="Max Loss"
            placeholder="Enter max loss"
            value={formik.values.max_loss}
            onChange={(e) =>
              formik.setFieldValue(
                "max_loss",
                e.target.value.replace(/[^0-9.]/g, "")
              )
            }
            onBlur={formik.handleBlur}
            error={formik.errors.max_loss}
          />
        </div>

        <div className="addTradeModal-cont3 grid-container">
          <InputField
            label="Est Risk/Reward"
            placeholder="Enter estimated risk/reward"
            value={formik.values.risk_or_reward}
            onChange={(e) =>
              formik.setFieldValue("risk_or_reward", e.target.value)
            }
            onBlur={formik.handleBlur}
            error={formik.errors.risk_or_reward}
          />

          <InputField
            label="Order Price"
            placeholder="Enter order price"
            value={formik.values.order_price}
            onChange={(e) =>
              formik.setFieldValue(
                "order_price",
                e.target.value.replace(/[^0-9.]/g, "")
              )
            }
            onBlur={formik.handleBlur}
            error={formik.errors.order_price}
          />
        </div>

        <div className="addTradeModal-cont2 grid-container">
          <label className="addTrade-text">Orders/Alerts Placed</label>
          <Radio.Group
            className="addTrade-radio"
            value={formik.values.alerts_placed ? "yes" : "no"}
            onChange={(e) =>
              formik.setFieldValue("alerts_placed", e.target.value === "yes")
            }
          >
            <Radio value="yes" className="radio-text">
              Yes
            </Radio>
            <Radio value="no" className="radio-text">
              No
            </Radio>
          </Radio.Group>
        </div>

        <Flex className="rate-yourself-wrapper">
          <p className="addTrade-text">Rate Yourself</p>
          <Flex className="rate-row grid-container" gap="large" wrap="wrap">
            <Flex className="rate-block">
              <p className="addTrade-subtext">Follows system rules?</p>
              <Rate
                allowHalf
                value={formik.values.system_rules}
                onChange={(value) =>
                  formik.setFieldValue("system_rules", value)
                }
                className="custom-rate"
              />
            </Flex>
            <Flex className="rate-block">
              <p className="addTrade-subtext">Results in fear/anxiety?</p>
              <Rate
                allowHalf
                value={formik.values.result_in_fear}
                onChange={(value) =>
                  formik.setFieldValue("result_in_fear", value)
                }
                className="custom-rate"
              />
            </Flex>
            <Flex className="rate-block">
              <p className="addTrade-subtext">Spark 'greed' or 'pride'?</p>
              <Rate
                allowHalf
                value={formik.values.greed_or_pride}
                onChange={(value) =>
                  formik.setFieldValue("greed_or_pride", value)
                }
                className="custom-rate"
              />
            </Flex>
          </Flex>
        </Flex>

        <div className="addTrade-submit-btn">
          <NormalButton
            text={loading ? "Creating..." : "Create Trade Journal"}
            className="addTrade-btn"
            width="100%"
            enableLoader={true}
            onClick={formik.handleSubmit}
            disabled={loading}
          />
        </div>
      </Form>
    </Modal>
  );
};

export default AddTradeModal;
