import React, { useState } from 'react';
import styles from './Login.module.css';
import img1 from '../assets/img1.png';
import axios from 'axios';
import Swal from 'sweetalert2';
import { Link } from 'react-router-dom';


const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    setSuccessMsg('');
    const newErrors = {};
    if (!email) newErrors.email = "Email is required";
    if (!password) newErrors.password = "Password is required";
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      try {
        const response = await axios.post("https://back-pro.onrender.com/api/log", {
          email,
          password
        });

        if (response.data.success) {
          // setSuccessMsg("Login successful!");
            Swal.fire({
            icon: 'success',
            title: 'Login Successful!',
            text: 'Welcome back!',
            confirmButtonColor: '#3085d6',
          });
          console.log("User:", response.data.user);
        }
      } catch (err) {
        let errorMsg = "Server error";

      if (err.response && err.response.data && err.response.data.message) {
        errorMsg = err.response.data.message;
      }

      Swal.fire({
        icon: 'error',
        title: 'Login Failed',
        text: errorMsg,
        confirmButtonColor: '#d33',
      });

      setApiError(errorMsg);
      }
    }
  };
  return (
    <div className={styles.card}>
      <div  className={styles.left}>
        <p style={{ color: 'black' , fontSize: '30px', fontWeight: 'bold',marginRight: '135px',marginTop: '-400px',
        fontFamily: 'serif', textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)'
        }}>Prowess.</p> <br />
        <img style={{ marginLeft: '-250px' }} src={img1} alt="Login visual" className={styles.image} />
      </div>

      <div className={styles.right}>
        <h2 style={{ color: 'black', fontSize: '30px' }} className={styles.title}>Hello!</h2>
        <p style={{ color: 'black',fontWeight: 'bold' }} className={styles.subtitle}>Login now to get all the updates</p>

        <form onSubmit={handleSubmit} className={styles.form}>
          <label style={{ color: 'black',fontWeight: 'bold' }} className={styles.label}>Email</label>
          <input
            type="email"
            placeholder="Enter Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={styles.input}
          />
          {errors.email && <p className={styles.error}>{errors.email}</p>}

          <label style={{ color: 'black',fontWeight: 'bold' }} className={styles.label}>Password</label>
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={styles.input}
          />
          {errors.password && <p className={styles.error}>{errors.password}</p>}

          <div className={styles.options}>
            <label style={{ color: 'black' }} className={styles.checkboxLabel}>
              <input type="checkbox" /> Remember me
            </label>
            <Link to="/forgot-password" className={styles.forgot}>
              Forgot Password?
            </Link>
          </div>

          <button type="submit" className={styles.loginBtn}>Login</button>

        <p  style={{ color: 'black',fontWeight: 'bold' }} className={styles.signup}>
          Don’t have an account? <Link to="/signup" className={styles.signupLink}>Sign up</Link>
        </p>

        </form>
      </div>
    </div>
  );
};
export default Login;
