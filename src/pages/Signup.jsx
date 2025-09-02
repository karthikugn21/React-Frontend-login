import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../hooks/useUser';
import './Signup.css';

const Signup = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    password: '',
    companyName: '',
    isAgency: 'yes'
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
    
    // Select avatar based on agency type or use default
    const avatarOptions = [
      'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
    ];
    
    const randomAvatar = avatarOptions[Math.floor(Math.random() * avatarOptions.length)];
    
    // Create user data from the form
    const userData = {
      fullName: formData.fullName,
      email: formData.email,
      phoneNumber: formData.phoneNumber,
      companyName: formData.companyName,
      isAgency: formData.isAgency,
      avatar: randomAvatar
    };
    
    // Log the user in (auto-login after signup)
    login(userData);
    
    // Navigate to account settings
    navigate('/account');
  };

  return (
    <div className="signup-container">
      <div className="signup-form">
        <h1 className="signup-title">
          Create your<br />
          PopX account
        </h1>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="fullName">Full Name*</label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              placeholder="Marry Doe"
              value={formData.fullName}
              onChange={handleInputChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="phoneNumber">Phone number*</label>
            <input
              type="tel"
              id="phoneNumber"
              name="phoneNumber"
              placeholder="Marry Doe"
              value={formData.phoneNumber}
              onChange={handleInputChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="email">Email address*</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Marry Doe"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password*</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Marry Doe"
              value={formData.password}
              onChange={handleInputChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="companyName">Company name</label>
            <input
              type="text"
              id="companyName"
              name="companyName"
              placeholder="Marry Doe"
              value={formData.companyName}
              onChange={handleInputChange}
            />
          </div>
          
          <div className="radio-group">
            <label className="radio-label">Are you an Agency?*</label>
            <div className="radio-options">
              <label className="radio-option">
                <input
                  type="radio"
                  name="isAgency"
                  value="yes"
                  checked={formData.isAgency === 'yes'}
                  onChange={handleInputChange}
                />
                <span className="radio-custom"></span>
                Yes
              </label>
              <label className="radio-option">
                <input
                  type="radio"
                  name="isAgency"
                  value="no"
                  checked={formData.isAgency === 'no'}
                  onChange={handleInputChange}
                />
                <span className="radio-custom"></span>
                No
              </label>
            </div>
          </div>
          
          <button type="submit" className="btn btn-signup">
            Create Account
          </button>
        </form>
        
        <div className="signup-footer">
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

export default Signup;
