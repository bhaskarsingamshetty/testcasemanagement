import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Header.css';

const Header = ({ user }) => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <header className="app-header">
            <div className="header-left">
                <Link to="/" className="app-name">TestCaseManager</Link>
            </div>
            <div className="header-right">
                {user ? (
                    <div className="user-profile">
                        <span className="user-name">{user.name || user.email || 'User'}</span>
                        <div className="user-avatar">
                            {(user.name || user.email || 'U').charAt(0).toUpperCase()}
                        </div>
                        <button onClick={handleLogout} className="logout-btn">Logout</button>
                    </div>
                ) : (
                    <div className="auth-links">
                        <Link to="/login" className="nav-link">Login</Link>
                        <Link to="/signup" className="nav-link">Sign Up</Link>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;
