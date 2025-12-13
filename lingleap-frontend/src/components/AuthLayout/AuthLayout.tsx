// --- FILENAME: src/components/AuthLayout/AuthLayout.tsx ---
import React from 'react';
import styles from './AuthLayout.module.css';

interface AuthLayoutProps {
  children: React.ReactNode;
}

const AuthLayout: React.FC<AuthLayoutProps> = ({ children }) => {
  return (
    <div className={styles.pageContainer}>
      {/* Left Promotional Panel */}
      <div className={styles.promoPanel}>
        <div className={styles.promoContent}>
            <div className={styles.logoContainer}>
                {/* This is the same logo styling from the header */}
                <div className={styles.logoIcon}></div>
                <span className={styles.logoText}>LingoLeap</span>
            </div>
            <h1>Increase Your TOEFL Score by 10+ Points in Just 4 Weeks</h1>
            <p>Practice anytime with your 24/7 AI TOEFL tutor — instant feedback, score estimates, and targeted tips.</p>
            <div className={styles.avatars}>
                {/* The background images for these are now set in the CSS file */}
                <div className={`${styles.avatar} ${styles.avatar1}`}></div>
                <div className={`${styles.avatar} ${styles.avatar2}`}></div>
                <div className={`${styles.avatar} ${styles.avatar3}`}></div>
            </div>
            <div className={styles.dashboardImage}>
                {/* The background image for this is now set in the CSS file */}
            </div>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className={styles.formPanel}>
        {children}
      </div>
    </div>
  );
};

export default AuthLayout;