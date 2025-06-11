import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { login } from "../../utils/redux/reducers/authSlice";
import { changePass } from "../../utils/apis/register"; // Adjust the path
import { useNavigate } from "react-router-dom";

const AuthForm = () => {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [showForgot, setShowForgot] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   setLoading(true);
  //   setMessage("");

  //   try {
  //     const result = await dispatch(login({ loginData: formData })).unwrap();
  //     setMessage("Login successful!");
  //     // You may want to store token if needed: result.token
  //   } catch (error) {
  //     setMessage("Invalid credentials or something went wrong.");
  //     console.error(error);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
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
      const dummyIdToken = "yourDummyTokenOrFetchedTokenHere"; // Replace this with real logic if needed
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

  return (
    <div style={styles.container}>
      <h2>{showForgot ? "Reset Password" : "Login"}</h2>

      {showForgot ? (
        <>
          <input
            type="password"
            placeholder="Enter new password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            style={styles.input}
          />
          <button
            onClick={handleResetPassword}
            style={styles.button}
            disabled={loading}
          >
            {loading ? "Resetting..." : "Reset Password"}
          </button>
          <button
            onClick={() => setShowForgot(false)}
            style={{
              ...styles.button,
              backgroundColor: "#ccc",
              marginTop: "10px",
            }}
          >
            Back to Login
          </button>
        </>
      ) : (
        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            style={styles.input}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            style={styles.input}
            required
          />
          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
          <p
            style={{ color: "#1890ff", cursor: "pointer", marginTop: "10px" }}
            onClick={() => setShowForgot(true)}
          >
            Forgot Password?
          </p>
        </form>
      )}
      {message && <p style={styles.message}>{message}</p>}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "400px",
    margin: "50px auto",
    padding: "20px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    textAlign: "center",
    fontFamily: "sans-serif",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  input: {
    padding: "10px",
    fontSize: "16px",
  },
  button: {
    padding: "10px",
    fontSize: "16px",
    backgroundColor: "#1890ff",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  message: {
    marginTop: "10px",
    color: "green",
  },
};

export default AuthForm;
