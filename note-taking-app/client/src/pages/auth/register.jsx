import React, { useState } from 'react';
import styles from './Auth.module.css';
import { Link, redirect, useNavigate } from 'react-router';
import toast from 'react-hot-toast';


const Register = () => {
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
const navigate = useNavigate();


const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('http://localhost:4000/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok) {
      throw new Error(data.message || 'Error during registration');
      }
      setLoading(false);
      toast.success('Registration successful!');
      navigate('/login');
    } catch (error) {
      setLoading(false);
      toast.error(error.message || 'Error during registration');
      setError(error.message || 'Error during registration');
      console.error('Error during registration:', error);
    }
  };


  return (
    <div className={styles.authContainer}>
       <div className={styles.authBox}>
      <h2>Register</h2>
      <form className={styles.authForm} onSubmit={handleSubmit}>
        <input
          className={styles.input}
          type="text"
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          required
        />
        <input
          className={styles.input}
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          className={styles.input}
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />
        <span>{error}</span>
        <button className={styles.submitBtn} type="submit">
          {loading ? 'Registering...' : 'Register'}
        </button>
      </form>
      <div className={styles.switchText}>
        Already have an account?
        <Link to="/login" className={styles.switchBtn}>
          Login
        </Link>
      </div>
    </div>
    </div>
  );
};

export default Register;