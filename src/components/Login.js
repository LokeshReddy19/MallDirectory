import React, { useState } from 'react';
import './styles.css'; // Import the CSS file


const Login = ({ handleLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [registeredUsername, setRegisteredUsername] = useState('');
  const [registeredPassword, setRegisteredPassword] = useState('');
  const [registered, setRegistered] = useState(false); // Track registration success

  const handleRegister = (e) => {
    e.preventDefault();
    setIsRegistering(true);
  };

  const handleRegistrationSubmit = (e) => {
    e.preventDefault();
    // Here you can perform registration logic
    // For simplicity, I'm just setting the registered username and password
    setRegisteredUsername(username);
    setRegisteredPassword(password);
    setIsRegistering(false);
    setRegistered(true); // Set registered state to true after successful registration
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (username === registeredUsername && password === registeredPassword) {
      handleLogin(username, password); // Perform login
    } else {
      alert('Invalid username or password');
    }
  };

  const handleBackToLogin = () => {
    setRegistered(false); // Reset registered state to false to show the login form
    setUsername(''); // Clear username field
    setPassword(''); // Clear password field
  };

  return (
    <div>
      <h1>Mall Directory</h1>
      {isRegistering ? (
        <div>
          <h2>Register</h2>
          <form onSubmit={handleRegistrationSubmit}>
            <label htmlFor="register-username">Username:</label>
            <input 
              type="text" 
              id="register-username" 
              value={username} 
              onChange={(e) => setUsername(e.target.value)} 
              required 
            /><br /><br />
            <label htmlFor="register-password">Password:</label>
            <input 
              type="password" 
              id="register-password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
            /><br /><br />
            <button type="submit">Register</button>
          </form>
        </div>
      ) : registered ? (
        <div>
          <h2>Registration Successful</h2>
          <p>Your registration was successful. Now you can proceed to login.</p>
          <button onClick={handleBackToLogin}>Back to Login</button>
        </div>
      ) : (
        <div>
          <form onSubmit={handleLoginSubmit}>
            <label htmlFor="username">Username:</label>
            <input 
              type="text" 
              id="username" 
              value={username} 
              onChange={(e) => setUsername(e.target.value)} 
              required 
            /><br /><br />
            <label htmlFor="password">Password:</label>
            <input 
              type="password" 
              id="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
            /><br /><br />
            <button type="submit">Login</button>
          </form>
          <button onClick={handleRegister}>Register</button>
        </div>
      )}
    </div>
  );
};

export default Login;
