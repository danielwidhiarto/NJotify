import React, { useState, useEffect } from 'react';
import './Register.css';
import Footer from '../../components/FooterAuth/Footer';
import logo from '../../assets/logo.png';
import googleLogo from '../../assets/google-logo.png';
import Header from '../../components/HeaderAuth/Header';
import { Link } from 'react-router-dom';
import { FaEye, FaEyeSlash, FaCheck, FaTimes } from 'react-icons/fa';

function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [passwordCriteria, setPasswordCriteria] = useState({
    length: false,
    letter: false,
    numberOrSpecialChar: false,
  });

  useEffect(() => {
    const length = password.length >= 10;
    const letter = /[a-zA-Z]/.test(password);
    const numberOrSpecialChar = /[0-9!@#$%^&*]/.test(password);

    setPasswordCriteria({
      length,
      letter,
      numberOrSpecialChar,
    });
  }, [password]);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    if (!passwordCriteria.length || !passwordCriteria.letter || !passwordCriteria.numberOrSpecialChar) {
      alert('Password does not meet the criteria');
      return;
    }

    try {
      const response = await fetch('http://localhost:8080/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      if (response.ok) {
        console.log('Registration successful');
        window.location.href = '/';
      } else {
        console.error('Registration failed');
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <>
      <Header />
      <div className="register-container">
        <div className="register-box">
          <img src={logo} alt="Logo" className="register-logo" />
          <h2>Sign up to start listening</h2>
          <button className="google-button">
            <img src={googleLogo} alt="Google Logo" />
            Continue with Google
          </button>
          <form onSubmit={handleRegister} style={{ width: '100%' }}>
            <div className="input-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="input-group">
              <label htmlFor="password">Password</label>
              <div className="password-input-container">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <span className="password-toggle-icon" onClick={toggleShowPassword}>
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>
            </div>
            <div className="input-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <div className="password-input-container">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="confirmPassword"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
                <span className="password-toggle-icon" onClick={toggleShowPassword}>
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>
            </div>
            <p className="password-criteria">
              Your password must contain at least:
              <br />
              <span className={passwordCriteria.length ? 'valid' : 'invalid'}>
                {passwordCriteria.length ? <FaCheck /> : <FaTimes />} 10 characters
              </span>
              <br />
              <span className={passwordCriteria.letter ? 'valid' : 'invalid'}>
                {passwordCriteria.letter ? <FaCheck /> : <FaTimes />} 1 letter
              </span>
              <br />
              <span className={passwordCriteria.numberOrSpecialChar ? 'valid' : 'invalid'}>
                {passwordCriteria.numberOrSpecialChar ? <FaCheck /> : <FaTimes />} 1 number or special character (example: # ? ! &)
              </span>
            </p>
            <button type="submit" className="register-button">Sign Up</button>
          </form>
          <div className="login">
            <p>Already have an account? <Link to="/">Log in to NJotify</Link></p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Register;
