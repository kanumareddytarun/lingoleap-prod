import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Header.module.css';
import { useAuth } from '../../context/AuthContext';

const Header = () => {
    const { isAuthenticated, logout } = useAuth();

    // This function prevents the default link behavior (navigation).
    const handleDisabledClick = (e) => {
        e.preventDefault();
    };

    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <Link to="/" className={styles.logo}>
                    <div className={styles.logoIcon}></div>
                    <span>LingoLeap</span>
                </Link>

                <nav className={styles.nav}>
                    {/* These first two links will still work */}
                    <Link to="/" className={styles.active}>Home</Link>
                    <Link to="/ai-chat">AI Chat</Link>

                    {/* These links are now disabled and will not redirect */}
                    <a href="#" onClick={handleDisabledClick}>Mock Test</a>
                    <a href="#" onClick={handleDisabledClick}>Tools</a>
                    <a href="#" onClick={handleDisabledClick}>Pricing</a>
                    <a href="#" onClick={handleDisabledClick}>Blog</a>
                    <a href="#" onClick={handleDisabledClick}>Samples</a>
                    <a href="#" onClick={handleDisabledClick}>Topics</a>
                    <a href="#" onClick={handleDisabledClick}>Contact Us</a>
                </nav>

                <div className={styles.authButtons}>
                    {isAuthenticated ? (
                         <button onClick={logout} className={styles.loginBtn}>Logout</button>
                    ) : (
                        <>
                            <Link to="/login" className={styles.loginBtn}>Login</Link>
                            <Link to="/register" className={styles.startFreeBtn}>Start Free Trial</Link>
                        </>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;