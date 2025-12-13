// --- FILENAME: src/pages/Register/RegisterPage.tsx ---
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../../services/api';
import styles from '../Login/AuthForm.module.css'; // Reuse the same CSS module
import AuthLayout from '../../components/AuthLayout/AuthLayout';

const RegisterPage = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/auth/register/', { username, email, password });
      navigate('/login');
    } catch (err: any) {
        if (err.response && err.response.data) {
             const errorData = err.response.data;
             const messages = Object.values(errorData).flat().join(' ');
             setError(messages || 'Registration failed. Please try again.');
        } else {
            setError('Registration failed. Please try again.');
        }
    }
  };

  return (
    <AuthLayout>
        <div className={styles.formWrapper}>
            <div className={styles.formHeader}>
                <h2>Create Your Account.</h2>
                <p>Already have an account? <Link to="/login" className={styles.link}>Login here</Link></p>
            </div>

            <div className={styles.authMethodToggle}>
                <button className={`${styles.toggleButton} ${styles.active}`}>
                     {/* SVG for envelope icon */}
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path d="M3 4a2 2 0 00-2 2v1.161l8.441 4.221a1.25 1.25 0 001.118 0L19 7.162V6a2 2 0 00-2-2H3z" /><path d="M19 8.839l-7.77 3.885a2.75 2.75 0 01-2.46 0L1 8.839V14a2 2 0 002 2h14a2 2 0 002-2V8.839z" /></svg>
                    Email
                </button>
                <button className={styles.toggleButton}>
                    {/* SVG for phone icon */}
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M2 3.5A1.5 1.5 0 013.5 2h1.148a1.5 1.5 0 011.465 1.175l.716 3.223a1.5 1.5 0 01-1.052 1.767l-.933.267c-.41.117-.643.555-.48.95a11.542 11.542 0 006.254 6.254c.395.163.833-.07.95-.48l.267-.933a1.5 1.5 0 011.767-1.052l3.223.716A1.5 1.5 0 0118 15.352V16.5a1.5 1.5 0 01-1.5 1.5h-1.528a13.5 13.5 0 01-11.9-11.9V3.5z" clipRule="evenodd" /></svg>
                    Phone Number
                </button>
            </div>

            <form onSubmit={handleSubmit} className={styles.authForm}>
                {error && <p className={styles.error}>{error}</p>}
                
                {/* Kept username field to preserve original functionality */}
                <div className={styles.inputGroup}>
                    <label htmlFor="username">Username</label>
                    <input type="text" id="username" placeholder='Username' value={username} onChange={(e) => setUsername(e.target.value)} required />
                </div>

                <div className={styles.inputGroup}>
                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" placeholder='Email' value={email} onChange={(e) => setEmail(e.target.value)} required />
                </div>

                <div className={styles.inputGroup}>
                    <label htmlFor="password">Password</label>
                    <div className={styles.passwordInputContainer}>
                        <input type="password" id="password" placeholder='Password' value={password} onChange={(e) => setPassword(e.target.value)} required />
                        {/* SVG for eye icon */}
                         <svg className={styles.passwordIcon} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path d="M10 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z" /><path fillRule="evenodd" d="M.664 10.59a1.651 1.651 0 010-1.18l.879-1.148a1.651 1.651 0 012.338-.285l.898.673a1.651 1.651 0 002.046 0l.935-.701a1.651 1.651 0 012.22 0l.935.701a1.651 1.651 0 002.046 0l.898-.673a1.651 1.651 0 012.338.285l.879 1.148a1.651 1.651 0 010 1.18l-.879 1.148a1.651 1.651 0 01-2.338.285l-.898-.673a1.651 1.651 0 00-2.046 0l-.935.701a1.651 1.651 0 01-2.22 0l-.935-.701a1.651 1.651 0 00-2.046 0l-.898.673a1.651 1.651 0 01-2.338-.285L.664 10.59z" clipRule="evenodd" /></svg>
                    </div>
                </div>

                <div className={styles.invitationCode}>
                    Invitation Code(Optional)
                    {/* SVG for chevron down icon */}
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.22 8.22a.75.75 0 011.06 0L10 11.94l3.72-3.72a.75.75 0 111.06 1.06l-4.25 4.25a.75.75 0 01-1.06 0L5.22 9.28a.75.75 0 010-1.06z" clipRule="evenodd" /></svg>
                </div>

                <button type="submit" className={styles.submitButton}>Sign up</button>
            </form>

            <div className={styles.separator}>or</div>

            <button className={styles.googleButton}>
                 {/* SVG for Google G icon */}
                <svg viewBox="0 0 48 48" width="24px" height="24px"><path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"></path><path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"></path><path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"></path><path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.574l6.19,5.238C39.914,34.61,44,28.725,44,20C44,22.659,43.862,21.35,43.611,20.083z"></path></svg>
                Continue with Google
            </button>
        </div>
    </AuthLayout>
  );
};

export default RegisterPage;