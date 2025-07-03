import { Checkbox, Flex } from "antd";
import InputField from "../../ReusableComponents/InputField/InputField";
import "./SignInForm.scss";
import SignInLogo from "../../Assets/Images/SignInLogo.png";
import NormalButton from "../../ReusableComponents/Button/NormalButton/NormalButton";
import BorderButton from "../../ReusableComponents/Button/BorderButton/BorderButton";
import { ReactComponent as GoogleLogo } from "../../Assets/Icons/googleLogo.svg";
import { ReactComponent as OpenEye } from "../../Assets/Icons/OpenEyeIcon.svg";
import { ReactComponent as ClosedEye } from "../../Assets/Icons/CloseEyeIcon.svg";
import { useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { login, setAuthData } from "../../utils/redux/reducers/authSlice";
import { changePass } from "../../utils/apis/auth";
import { generateRandomId } from "../../utils/helpers/string";
import { useFormik } from "formik";
import * as Yup from "yup";
import CustomNotification from "../../ReusableComponents/CustomNotification/CustomNotification";

const SignInForm = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [showForgot, setShowForgot] = useState(false);
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const location = useLocation();
  const [rememberMe, setRememberMe] = useState(false); // added state


  useEffect(() => {
    // Parse URL parameters
    const searchParams = new URLSearchParams(location.search);
    const idToken = searchParams.get("idToken");
    const refreshToken = searchParams.get("refreshToken");
    const fullName = searchParams.get("fullName");

    // If both tokens are available
    if (idToken && refreshToken) {
      // Dispatch auth data
      dispatch(
        setAuthData({
          currentUser: { fullname: fullName },
          isAuthenticated: true,
          idToken,
          refreshToken,
          rememberMe: true,
        })
      );

      // Redirect to home page
      navigate("/");
    }
  }, [location.search, dispatch, navigate]);

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  // Formik for sign in
  const formik = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema: Yup.object({
      email: Yup.string()
        .email("Invalid email address")
        .required("Email is required"),
      password: Yup.string().required("Password is required"),
    }),
    onSubmit: async (values) => {
      setLoading(true);
      setMessage("");
      try {
        await dispatch(
          login({ loginData: values, rememberMe: rememberMe })
        ).unwrap();
        const ap_device_id = localStorage.getItem("ap-device-id");
        !ap_device_id &&
          localStorage.setItem("ap-device-id", generateRandomId());
        setMessage("Login successful!");
        navigate("/");
      } catch (error) {
        const message = error?.data;
        const firstError =
          message && typeof message === "object"
            ? error?.data.message ||
              Object.values(message)[0]?.[0] ||
              error?.data.message ||
              "Something went wrong."
            : "Something went wrong.";
        CustomNotification.show(firstError, 400);
        console.log(firstError, error.status, "errorerror");

        setMessage("Invalid credentials or something went wrong.");
        console.error(error);
      } finally {
        setLoading(false);
      }
    },
  });

  // Formik for forgot password
  const forgotFormik = useFormik({
    initialValues: { newPassword: "" },
    validationSchema: Yup.object({
      newPassword: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("New password is required"),
    }),
    onSubmit: async (values) => {
      setLoading(true);
      try {
        const dummyIdToken = "yourDummyTokenOrFetchedTokenHere";
        await changePass(dummyIdToken, { password: values.newPassword });
        setMessage("Password changed successfully.");
        setShowForgot(false);
      } catch (error) {
        setMessage("Error resetting password.");
        console.error(error);
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <Flex className="signin-container">
      <Flex className="sign-in-form">
        <Flex className="sign-in-form-inner">
          <Flex className="card-detail-box">
            <Flex className="logo-image">
              <img src={SignInLogo} alt="SignInLogo" />
            </Flex>
            <Flex className="sign-in-details">
              <Flex className="sign-in-headline">
                <h3>{showForgot ? "Forgot Password" : "Sign in"}</h3>
                <p>
                  {showForgot
                    ? ""
                    : "Please login to continue to your account."}
                </p>
              </Flex>
              {!showForgot ? (
                <form onSubmit={formik.handleSubmit}>
                  <Flex className="inputs">
                    <InputField
                      name="email"
                      label="Email"
                      placeholder="Enter Your Email"
                      value={formik.values.email}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={formik.touched.email && formik.errors.email}
                    />
                    <Flex className="forgot-password">
                      <InputField
                        name="password"
                        label="Password"
                        placeholder="Enter Your Password"
                        type={showPassword ? "text" : "password"}
                        suffixIcon={
                          <span
                            onClick={togglePasswordVisibility}
                            style={{ cursor: "pointer" }}
                          >
                            {showPassword ? <OpenEye /> : <ClosedEye />}
                          </span>
                        }
                        value={formik.values.password}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={
                          formik.touched.password && formik.errors.password
                        }
                      />
                      <Flex className="check-box-component">
                        <Flex className="check-box-component">
                          <Checkbox
                            checked={rememberMe}
                            onChange={(e) => setRememberMe(e.target.checked)}
                          >
                            Keep me logged in
                          </Checkbox>
                        </Flex>
                      </Flex>
                    </Flex>
                  </Flex>
                  <Flex className="sign-in-button">
                    <NormalButton
                      text="Sign In"
                      htmlType="submit"
                      loading={loading}
                    />
                  </Flex>
                </form>
              ) : (
                <form onSubmit={forgotFormik.handleSubmit}>
                  <Flex className="inputs">
                    <Flex className="forgot-password-reset" vertical>
                      <InputField
                        name="newPassword"
                        label="New Password"
                        placeholder="Enter new password"
                        value={forgotFormik.values.newPassword}
                        onChange={forgotFormik.handleChange}
                        onBlur={forgotFormik.handleBlur}
                        error={
                          forgotFormik.touched.newPassword &&
                          forgotFormik.errors.newPassword
                        }
                      />
                      <NormalButton
                        text="Reset Password"
                        htmlType="submit"
                        loading={loading}
                      />
                    </Flex>
                  </Flex>
                </form>
              )}

              {/* <Flex className="or-section">
                <div className="left-line"></div>
                <p className="line-divider">or</p>
                <div className="right-line"></div>
              </Flex>
              <Flex className="continue-with-google">
                <BorderButton
                  text="Continue with Google"
                  RightIcon={<GoogleLogo />}
                />
                <Flex className="Create-account">
                  <p>
                    Need an account? <span> Create one</span>
                  </p>
                </Flex>
              </Flex> */}
            </Flex>
          </Flex>
        </Flex>
      </Flex>
    </Flex>
  );
};

export default SignInForm;
