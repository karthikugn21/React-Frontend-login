import { useNavigate } from 'react-router-dom';
import { useUser } from '../hooks/useUser';
import './AccountSettings.css';

const AccountSettings = () => {
  const navigate = useNavigate();
  const { user, logout, isLoggedIn } = useUser();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // If user is not logged in, redirect to welcome page
  if (!isLoggedIn || !user) {
    navigate('/');
    return null;
  }

  return (
    <div className="account-container">
      <div className="account-card">
        <h1 className="account-title">Account Settings</h1>
        
        <div className="profile-section">
          <div className="profile-info">
            <div className="avatar-container">
              <img 
                src={user.avatar || "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"} 
                alt="Profile" 
                className="avatar"
              />
              <div className="online-indicator"></div>
            </div>
            <div className="user-details">
              <h2 className="user-name">{user.fullName}</h2>
              <p className="user-email">{user.email}</p>
            </div>
          </div>
          
          <div className="user-info">
            {user.phoneNumber && (
              <p><strong>Phone:</strong> {user.phoneNumber}</p>
            )}
            {user.companyName && (
              <p><strong>Company:</strong> {user.companyName}</p>
            )}
            <p><strong>Agency:</strong> {user.isAgency === 'yes' ? 'Yes' : 'No'}</p>
          </div>
          
          <div className="description">
            <p>
              Welcome to your PopX account! Here you can manage your 
              profile settings and view your account information.
            </p>
          </div>
        </div>
        
        <div className="account-footer">
          <button 
            className="btn btn-logout"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default AccountSettings;
