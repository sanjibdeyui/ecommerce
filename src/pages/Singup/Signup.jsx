import React, { useContext, useState, useEffect } from "react";

import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { jwtDecode } from "jwt-decode";


import { urlConstants } from "../../constant/URLConstants";
import { PasswordValidatorFunc } from "../../utils/UtilityFunc";
import { UserDataContext } from "../../context/UserDataProvider/UserDataContext";

import { FaEye, FaEyeSlash, FaGoogle } from "react-icons/fa";

import styles from "./Signup.module.css";
import Buttons from "../../Component/buttons/Buttons";


const Signup = () => {
  
  const navigate = useNavigate();

  const { userData, setUserData } = useContext(UserDataContext);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [ruleStatus, setRuleStatus] = useState({
    min: false,
    max: false,
    uppercase: false,
    lowercase: false,
    digits: false,
    spaces: false,
    oneOf: false
  });

  const formHandleFunc = (event) => {
    setFormData(prev => ({
      ...prev,
      [event.target.name] : event.target.value

    }));
    if (event.target.name === 'password') {
      validatePasswordRules(event.target.value);
    }
  };

  // useEffect(() => {
  //   console.log(formData);
  // }, [formData]);

  // Validate password rules live
    const validatePasswordRules = (password) => {
      const result = PasswordValidatorFunc(password);
      console.log(result);
      setRuleStatus({
        min: !result.failedRules.includes("min"),
        max: !result.failedRules.includes("max"),
        uppercase: !result.failedRules.includes("uppercase"),
        lowercase: !result.failedRules.includes("lowercase"),
        digits: !result.failedRules.includes("digits"),
        spaces: !result.failedRules.includes("spaces"),
        oneOf: !result.failedRules.includes("oneOf")
      });
    };

    // Confirm password match
    const isPasswordMatch =
      formData.password &&
      formData.password === formData.confirmPassword;

    // Check full validation
    const isPasswordValid =
      PasswordValidatorFunc(formData.password).isValid;

    const isFormValid =
      isPasswordValid && isPasswordMatch;
    // Submit
    // const formSubmitHandler = (e) => {

    //   e.preventDefault();

    //   if (isFormValid) {

    //     alert("Signup Successful ✅");

    //     console.log(formData);

    //   }

    // };
  

  const formSubmitHandler = async (event) =>{
    event.preventDefault();

    //console.log(PasswordValidatorFunc(formData.password));
    
    await axios.post(urlConstants.signupUrl, {
      "firstName": formData.firstName,
      "lastName": formData.lastName,
      "email": formData.email,
      "password": formData.password
    })
    .then((res) => {
      //alert("Signup Successful ✅");
      //location.reload(); 
      console.log(res);
      let token = res.data.data.token;
      const decoded = jwtDecode(token);
      console.log("Token Data:", decoded);
      sessionStorage.setItem('token', token);
      setUserData(decoded);
      navigate("/");
    }) 
    .catch((error) => {
      console.log(error);
    })
  }

const getClass = (status) =>
    status ? "valid" : "invalid";

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2 className={styles.title}>Create Account</h2>

        <form className={styles.form} onSubmit={formSubmitHandler}>
          {/* First Name */}
          <div className={styles.inputWpr}>
            <div className={styles.inputGroup}>
              <label>First Name</label>
              <input
                type="text"
                placeholder="Enter first name"
                name="firstName"
                value={formData.firstName} 
                onChange={formHandleFunc}
                required
                />
            </div>

            {/* Last Name */}
            <div className={styles.inputGroup}>
              <label>Last Name</label>
              <input
                type="text"
                placeholder="Enter last name"
                name="lastName"
                value={formData.lastName}
                onChange={formHandleFunc}
                required
                />
            </div>

          </div>

          {/* Email */}
          <div className={styles.inputGroup}>
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter email"
              name="email"
              value={formData.email}
              onChange={formHandleFunc}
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
                name="password"
                value={formData.password}
                onChange={formHandleFunc}
                maxLength={10}
                minLength={6}
                required
                />

              <span
                className={styles.eyeIcon}
                onClick={() =>
                  setShowPassword(!showPassword)
                }
                >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
            {/* Live Checklist */}
            {formData.password && (
              <ul className={styles.passwordRules}>

                
              {/* <li className={`styles.${getClass(ruleStatus.min)}` }> */}
              <li className={getClass(ruleStatus.min) === "invalid" ? styles.invalid : styles.valid}>
                Minimum 6 characters
              </li>

              <li className={getClass(ruleStatus.max) === "invalid" ? styles.invalid : styles.valid}>
                Maximum 10 characters
              </li>

              <li className={getClass(ruleStatus.uppercase) === "invalid" ? styles.invalid : styles.valid}>
                One uppercase letter
              </li>

              <li className={getClass(ruleStatus.lowercase) === "invalid" ? styles.invalid : styles.valid}>
                One lowercase letter
              </li>

              <li className={getClass(ruleStatus.digits) === "invalid" ? styles.invalid : styles.valid}>
                One digit
              </li>

              <li className={getClass(ruleStatus.spaces) === "invalid" ? styles.invalid : styles.valid}>
                No spaces allowed
              </li>

              <li className={getClass(ruleStatus.oneOf) === "invalid" ? styles.invalid : styles.valid}>
                Not a common password
              </li>

            </ul>
            )}
            
          </div>

          {/* Confirm Password */}
          <div className={styles.inputGroup}>
            <label>Confirm Password</label>

            <div className={styles.passwordField}>
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={formHandleFunc}
                maxLength={10}
                minLength={6}
                required
              />

              <span
                className={styles.eyeIcon}
                onClick={() =>
                  setShowConfirmPassword(
                    !showConfirmPassword
                  )
                }
              >
                {showConfirmPassword ? (
                  <FaEyeSlash />
                ) : (
                  <FaEye />
                )}
              </span>
            </div>
             {formData.confirmPassword && (

              <p
                className={
                  isPasswordMatch
                    ? styles.valid
                    : styles.invalid
                }
              >
                {isPasswordMatch
                  ? "Passwords match"
                  : "Passwords do not match"}
              </p>

            )}
          </div>

          {/* Register Button */}
          {/* <button 
            type="submit" 
            className={styles.registerBtn}
            disabled=
          >
            Register
          </button> */}
          <Buttons  
           btnText = "Register"
          btnStyle = "primary"
          isDisabled = {!isPasswordMatch}

          />

          {/* Divider */}
          <div className={styles.divider}>
            <span>OR</span>
          </div>

          {/* Google Signup */}
          <button
            type="button"
            className={styles.googleBtn}
            
          >
            <FaGoogle />
            Sign up with Google
          </button>

          {/* Login Link */}
          <p className={styles.loginText}>
            Already have an account?{" "}
            <Link to="/login">Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Signup;