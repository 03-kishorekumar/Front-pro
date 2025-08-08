import React, { useState } from 'react';
import styles from './Signup.module.css';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Swal from 'sweetalert2';


const SignUp = () => {
  const [formData, setFormData] = useState({
    full_name: '',
    email_address: '',
    password: '',
    confirm_password: ''
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ 
      ...formData, 
      [e.target.name]: e.target.value 
    });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.full_name) newErrors.fullName = 'Full Name is required';
    if (!formData.email_address) newErrors.email = 'Email is required';
    if (!formData.password) newErrors.password = 'Password is required';
    if (formData.password !== formData.confirm_password)
      newErrors.confirm_password = 'Passwords do not match';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      try {
        setLoading(true);
        const res = await axios.post('https://back-pro.onrender.com/api/sign', {
          full_name: formData.full_name,
          email_address: formData.email_address,
          password: formData.password,
          confirm_password: formData.confirm_password
        });

        console.log(res.data);
        Swal.fire({
        icon: 'success',
        title: 'Signup Successful!',
        text: res.data.message || 'Your account has been created.',
        confirmButtonColor: '#3085d6',
      });
      } catch (err) {
        console.error(err);
        Swal.fire({
        icon: 'error',
        title: 'Signup Failed',
        text: err.response?.data?.message || 'Something went wrong. Please try again.',
        confirmButtonColor: '#d33',
      });
      } finally {
        setLoading(false);
      }
    
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2 style={{ color: 'black', fontSize: '30px' }} className={styles.title}>Create Account</h2>
        <form onSubmit={handleSubmit} className={styles.form}>
          <label style={{ color: 'black' }} className={styles.label}>Full Name</label>
          <input
            type="text"
            name="full_name"
            placeholder="Enter your full name"
            value={formData.fullName}
            onChange={handleChange}
            className={styles.input}
          />
          {errors.full_name && <p className={styles.error}>{errors.full_name}</p>}

          <label style={{ color: 'black' }} className={styles.label}>Email</label>
          <input
            type="email"
            name="email_address"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            className={styles.input}
          />
          {errors.email_address && <p className={styles.error}>{errors.email_address}</p>}

          <label style={{ color: 'black' }} className={styles.label}>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter password"
            value={formData.password}
            onChange={handleChange}
            className={styles.input}
          />
          {errors.password && <p className={styles.error}>{errors.password}</p>}

          <label  style={{ color: 'black' }} className={styles.label}>Confirm Password</label>
          <input
            type="password"
            name="confirm_password"
            placeholder="Confirm password"
            value={formData.confirmPassword}
            onChange={handleChange}
            className={styles.input}
          />
          {errors.confirm_password && <p className={styles.error}>{errors.confirm_password}</p>}

          <button type="submit" className={styles.signupBtn}>Sign Up</button>

          <p style={{ color: 'black' }} className={styles.loginText}>
            Already have an account?{' '}
            <Link to="/" className={styles.loginLink}>Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
