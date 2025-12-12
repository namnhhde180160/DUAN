import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Briefcase } from 'lucide-react';
import styles from './Header.module.scss';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className={styles.header}>
      <div className={styles.headerContainer}>
        <div className={styles.logo} onClick={() => navigate('/')}>
          <Briefcase size={28} color="#2FA896" />
          <span>Job Portal</span>
        </div>
        
        <nav className={styles.navLinks}>
          <a 
            className={isActive('/') ? styles.active : ''} 
            onClick={(e) => { e.preventDefault(); navigate('/'); }}
          >
            Home
          </a>
          <a 
            className={isActive('/Jobs') ? styles.active : ''} 
            onClick={(e) => { e.preventDefault(); navigate('/Jobs'); }}
          >
            Jobs
          </a>
          <a 
            className={isActive('/About') ? styles.active : ''} 
            onClick={(e) => { e.preventDefault(); navigate('/About'); }}
          >
            About Us
          </a>
          <a 
            className={isActive('/Contact') ? styles.active : ''} 
            onClick={(e) => { e.preventDefault(); navigate('/Contact'); }}
          >
            Contact Us
          </a>
        </nav>

        <div className={styles.authButtons}>
          <button 
            className={styles.btnLogin}
            onClick={() => navigate('/Login')}
          >
            Login
          </button>
          <button className={styles.btnRegister}>
            Register
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;