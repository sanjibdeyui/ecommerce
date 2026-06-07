import React, { useState } from "react";
import styles from "./Login.module.css";
import { FaEye, FaEyeSlash, FaGoogle } from "react-icons/fa";
import { Link } from "react-router-dom";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2 className={styles.title}>Welcome Back</h2>

        <form className={styles.form}>
          {/* Email */}
          <div className={styles.inputGroup}>
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              required
            />
          </div>

          {/* Password */}
          <div className={styles.inputGroup}>
            <label>Password</label>

            <div className={styles.passwordField}>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                required
              />

              <span
                className={styles.eyeIcon}
                onClick={() =>
                  setShowPassword(!showPassword)
                }
              >
                {showPassword ? <FaEyeSlash /> : <FaEye /> }
              </span>
            </div>
          </div>

          {/* Forgot Password */}
          {/*
          <p className={styles.forgot}>
            <Link to="/forgot-password">
              Forgot Password?
            </Link>
          </p>
          */}
          {/* Login Button */}
          <button className={styles.loginBtn}>
            Login
          </button>

          {/* Divider */}
          <div className={styles.divider}>
            <span>OR</span>
          </div>

          {/* Google Login */}
          <button
            type="button"
            className={styles.googleBtn}
          >
            <FaGoogle />
            Login with Google
          </button>

          {/* Signup Link */}
          <p className={styles.signupText}>
            Don't have an account?{" "}
            <Link to="/signup">Signup</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;