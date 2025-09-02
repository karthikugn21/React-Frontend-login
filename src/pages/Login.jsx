import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../hooks/useUser';
import './Login.css';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const navigate = useNavigate();
  const { login } = useUser();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Extract name from email for demo purposes (before @ symbol)
    const emailUsername = formData.email.split('@')[0];
    const displayName = emailUsername.charAt(0).toUpperCase() + emailUsername.slice(1);
    
    // Simulate user data - in a real app, this would come from your API
    const userData = {
      fullName: displayName || 'Demo User',
      email: formData.email,
      phoneNumber: '+1 (555) 123-4567',
      companyName: 'Demo Company',
      isAgency: 'yes',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
    };
    
    // Log the user in
    login(userData);
    
    // Navigate to account settings
    navigate('/account');
  };

  return (
    <div className="login-container">
      <div className="login-form">
        <h1 className="login-title">
          Signin to your<br />
          PopX account
        </h1>
        <p className="login-subtitle">
          Lorem ipsum dolor sit amet,<br />
          consectetur adipiscing elit.
        </p>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter email address"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={handleInputChange}
              required
            />
          </div>
          
          <button type="submit" className="btn btn-login">
            Login
          </button>
        </form>
        
        <div className="login-footer">
          <button 
            className="link-button"
            onClick={() => navigate('/')}
          >
            Back to Welcome
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
