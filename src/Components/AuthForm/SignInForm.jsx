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

const SignInForm = () => {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [showForgot, setShowForgot] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const location = useLocation();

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const ap_device_id = localStorage.getItem("ap-device-id");
      !ap_device_id && localStorage.setItem("ap-device-id", generateRandomId());
      const result = await dispatch(login({ loginData: formData })).unwrap();
      setMessage("Login successful!");
      navigate("/");
    } catch (error) {
      setMessage("Invalid credentials or something went wrong.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async () => {
    try {
      setLoading(true);
      const dummyIdToken = "yourDummyTokenOrFetchedTokenHere";
      await changePass(dummyIdToken, { password: newPassword });
      setMessage("Password changed successfully.");
      setShowForgot(false);
    } catch (error) {
      setMessage("Error resetting password.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onChange = (e) => {};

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
              <form onSubmit={handleSubmit}>
                <Flex className="inputs">
                  <InputField
                    name="email"
                    label="Email"
                    placeholder="Enter Your Name"
                    value={formData.email}
                    onChange={handleChange}
                  />
                  {!showForgot && (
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
                        value={formData.password}
                        onChange={handleChange}
                      />
                      <Flex className="check-box-component">
                        <Checkbox onChange={onChange}>
                          Keep me logged in
                        </Checkbox>
                        <p onClick={() => setShowForgot(true)}>
                          Forgot Password
                        </p>
                      </Flex>
                    </Flex>
                  )}
                  {showForgot && (
                    <Flex className="forgot-password-reset" vertical>
                      <InputField
                        label="New Password"
                        placeholder="Enter new password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                      />
                      <NormalButton
                        onClick={handleResetPassword}
                        text="Reset Password"
                        loading={loading}
                      />
                    </Flex>
                  )}
                </Flex>
                {!showForgot && (
                  <Flex className="sign-in-button">
                    <NormalButton
                      text="Sign In"
                      htmlType="submit"
                      loading={loading}
                    />
                  </Flex>
                )}
              </form>
              <Flex className="or-section">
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
              </Flex>
              {message && (
                <p style={{ color: "red", marginTop: "10px" }}>{message}</p>
              )}
            </Flex>
          </Flex>
        </Flex>
      </Flex>
    </Flex>
  );
};

export default SignInForm;
