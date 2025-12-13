import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import styles from './Sidebar.module.css';
import { useAuth } from '../../context/AuthContext';
import { 
    IoBook, IoHeadset, IoMic, IoDocumentText, IoNewspaper, 
    IoChatbubbles, IoTime, IoPerson, IoCart, IoChevronDown 
} from 'react-icons/io5';

const Sidebar = () => {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout(); // This should clear auth state
        navigate('/'); // Navigate to the home page
    };

    const renderTag = (text, type) => {
        if (!text) return null;
        const tagClass = type === 'free' ? styles.tagFree : styles.tagNew;
        return <span className={`${styles.tag} ${tagClass}`}>{text}</span>;
    };

    return (
        <div className={styles.sidebar}>
            <div className={styles.sidebarTop}>
                <div className={styles.logoContainer}>
                    <div className={styles.logoIcon}>L</div>
                    <span className={styles.logoText}>LINGOLEAP</span>
                </div>
                <div className={styles.testTypeSelector}>
                    <span>Test type: TOEFL</span>
                    <IoChevronDown />
                </div>
            </div>

            <div className={styles.sidebarMiddle}>
                <nav className={styles.nav}>
                    <NavLink to="/reading-tasks" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}>
                        <IoBook size={20} />
                        <span>TOEFL Reading</span>
                        {renderTag('Limited Offer: Free', 'free')}
                    </NavLink>
                    <NavLink to="/coming-soon" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}>
                        <IoHeadset size={20} />
                        <span>TOEFL Listening</span>
                        {renderTag('Limited Offer: Free', 'free')}
                    </NavLink>
                    <NavLink to="/speaking-tasks" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}>
                        <IoMic size={20} />
                        <span>TOEFL Speaking</span>
                    </NavLink>
                    <NavLink to="/coming-soon" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}>
                        <IoDocumentText size={20} />
                        <span>TOEFL Writing</span>
                    </NavLink>
                    <NavLink to="/coming-soon" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}>
                        <IoNewspaper size={20} />
                        <span>Mock Exam</span>
                        {renderTag('New', 'new')}
                    </NavLink>
                    <NavLink to="/ai-chat" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}>
                        <IoChatbubbles size={20} />
                        <span>AI Chat</span>
                    </NavLink>
                    <NavLink to="/coming-soon" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}>
                        <IoTime size={20} />
                        <span>History</span>
                    </NavLink>
                </nav>
            </div>

            <div className={styles.sidebarBottom}>
                <div className={styles.accountHeader}>Account</div>
                <NavLink to="/coming-soon" className={({ isActive }) => `${styles.navLink} ${styles.accountLink} ${isActive ? styles.active : ''}`}>
                    <IoCart size={20} />
                    <span>Purchase Credits</span>
                </NavLink>
                <NavLink to="/coming-soon" className={({ isActive }) => `${styles.navLink} ${styles.accountLink} ${isActive ? styles.active : ''}`}>
                    <IoPerson size={20} />
                    <span>My Account</span>
                </NavLink>
                <button onClick={handleLogout} className={styles.logoutButton}>Logout</button>
            </div>
        </div>
    );
};

export default Sidebar;