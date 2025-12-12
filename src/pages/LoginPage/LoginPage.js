import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Briefcase, ArrowRight, X, Eye, Facebook, Chrome, Layout } from 'lucide-react';
import styles from './LoginPage.module.scss';

const LoginPage = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.loginPageWrapper}>
      <div className={styles.loginContainer}>
        <button className={styles.btnClose} onClick={() => navigate('/')}>
          <X size={24} />
        </button>

        <div className={styles.loginLeft}>
          <div className={styles.loginBrand} onClick={() => navigate('/')}>
            <Briefcase size={24} color="#0056b3" />
            <span>MyJob</span>
          </div>
          <h2 className={styles.loginTitle}>Sign in</h2>
          <p className={styles.loginSubtitle}>
            Don't have account <a href="#">Create Account</a>
          </p>
          <form className={styles.loginForm} onSubmit={(e) => e.preventDefault()}>
            <div className={styles.formGroup}>
              <div className={styles.formInputWrapper}>
                <input type="email" placeholder="Email address" className={styles.formInput} />
              </div>
            </div>
            <div className={styles.formGroup}>
              <div className={styles.formInputWrapper}>
                <input type="password" placeholder="Password" className={styles.formInput} />
                <Eye className={styles.eyeIcon} size={20} />
              </div>
            </div>
            <div className={styles.formRow}>
              <label className={styles.rememberMe}><input type="checkbox" /> Remember Me</label>
              <a href="#" className={styles.forgotPass}>Forget password</a>
            </div>
            <button type="submit" className={styles.btnSubmitLogin}>Sign In <ArrowRight size={18} /></button>
            <div className={styles.dividerText}>or</div>
            <div className={styles.socialLogin}>
              <button className={styles.btnSocial}><Facebook size={20} color="#1877F2" /> Sign in with Facebook</button>
              <button className={styles.btnSocial}><Chrome size={20} color="#DB4437" /> Sign in with Google</button>
            </div>
          </form>
        </div>

        <div className={styles.loginRight}>
          <div className={styles.checkerboardBg}></div>
          <div className={styles.loginRightContent}>
            <h2>Over 1,75,324 candidates waiting for good employees.</h2>
            <div className={styles.statsRow}>
              <div className={styles.statCardGlass}><div className={styles.icon}><Briefcase size={24} /></div><h3>1,75,324</h3><p>Live Job</p></div>
              <div className={styles.statCardGlass}><div className={styles.icon}><Layout size={24} /></div><h3>97,354</h3><p>Companies</p></div>
              <div className={styles.statCardGlass}><div className={styles.icon}><Briefcase size={24} /></div><h3>7,532</h3><p>New Jobs</p></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;