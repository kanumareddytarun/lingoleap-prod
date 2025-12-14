import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
// import api from '../../services/api'; // Keep your API service for fetching data
import styles from './SpeakingTasksPage.module.css';

// --- Helper Icon Components (using SVG for high-quality icons) ---
const SearchIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>;
const AppleIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className={styles.appleIcon}><path d="M19.39,14.89a3.33,3.33,0,0,1-2.11-3.3,3.42,3.42,0,0,1,.86-2.45,4.06,4.06,0,0,0-3.32-1.6,4.3,4.3,0,0,0-3.69,2.23,4.1,4.1,0,0,0-1.5,3.18,4.6,4.6,0,0,0,2.69,4.23,1.17,1.17,0,0,0,.62.18,1,1,0,0,0,.64-0.21,4.5,4.5,0,0,0,1.51-2.08,1,1,0,0,1,1-.7,1,1,0,0,1,1,.76,4.08,4.08,0,0,0,1.44,2,1.21,1.21,0,0,0,.73.27,1.18,1.18,0,0,0,.7-0.21,1.11,1.11,0,0,0,.45-1Zm-5-11.45a3.89,3.89,0,0,0-2.81.9,4.2,4.2,0,0,0-1.12,3.13,1.18,1.18,0,0,0,1.18,1.24,1.16,1.16,0,0,0,1.17-1.24,4.29,4.29,0,0,0-1.2-3.11,1.17,1.17,0,0,1,.69-2A1.18,1.18,0,0,0,14.41,3.44Z"></path></svg>;
type Task = {
  id: number;
  title: string;
  status: 'Completed' | 'Not Completed';
};

const SpeakingTasksPage = () => {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Mock data to perfectly match the UI in the screenshot style
    const mockTasks: Task[] = [
        { id: 1, title: 'TPO-1 Speaking Task 1', status: 'Completed' },
        { id: 2, title: 'TPO-1 Speaking Task 2', status: 'Not Completed' },
        { id: 3, title: 'TPO-2 Speaking Task 1', status: 'Not Completed' },
        { id: 4, title: 'TPO-2 Speaking Task 2', status: 'Not Completed' },
        { id: 5, title: 'TPO-3 Speaking Task 1', status: 'Not Completed' },
        { id: 6, title: 'TPO-3 Speaking Task 2', status: 'Not Completed' },
    ];

    useEffect(() => {
        const fetchTasks = async () => {
            try {
                // Replace with your actual API call when ready
                // const response = await api.get('/tasks/speaking/');
                // setTasks(response.data);
                setTasks(mockTasks); // Using mock data for styling
            } catch (err) {
                setError('Failed to load tasks.');
            } finally {
                setLoading(false);
            }
        };
        fetchTasks();
    }, []);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;

    return (
        <div className={styles.pageContainer}>
            <div className={styles.mainContent}>
                <div className={styles.breadcrumb}>
                    <span>LingoLeap / TOEFL Speaking</span>
                </div>

                <div className={styles.contentCard}>
                    <div className={styles.tabs}>
                        <button className={`${styles.tabButton} ${styles.active}`}>TPO</button>
                        <button className={styles.tabButton}>Latest Questions</button>
                    </div>

                    <div className={styles.filters}>
                        <div className={styles.filterGroup}>
                            <span className={styles.filterLabel}>Number:</span>
                            <button className={`${styles.filterButton} ${styles.active}`}>All</button>
                            <button className={styles.filterButton}>66-75</button><button className={styles.filterButton}>56-65</button><button className={styles.filterButton}>46-55</button><button className={styles.filterButton}>36-45</button><button className={styles.filterButton}>26-35</button><button className={styles.filterButton}>16-25</button><button className={styles.filterButton}>6-15</button><button className={styles.filterButton}>1-5</button>
                        </div>
                        <div className={styles.filterGroup}>
                            <span className={styles.filterLabel}>Task:</span>
                            <button className={`${styles.filterButton} ${styles.active}`}>All</button>
                            <button className={styles.filterButton}>Independent</button><button className={styles.filterButton}>Integrated 1</button><button className={styles.filterButton}>Integrated 2</button><button className={styles.filterButton}>Integrated 3</button>
                        </div>
                         <div className={styles.filterGroup}>
                            <span className={styles.filterLabel}>Completion Status:</span>
                            <button className={`${styles.filterButton} ${styles.active}`}>All</button>
                            <button className={styles.filterButton}>Completed</button>
                            <button className={styles.filterButton}>Not completed</button>
                        </div>
                    </div>

                    <div className={styles.searchAndToggle}>
                        <div className={styles.searchBar}>
                            <label htmlFor="search" className={styles.filterLabel}>Search:</label>
                            <div className={styles.searchInputWrapper}>
                                <input type="text" id="search" placeholder="--" />
                                <button className={styles.searchButton}><SearchIcon /></button>
                            </div>
                        </div>
                        <div className={styles.toggleSwitch}>
                            <span>Full Exercise Set</span>
                            <label className={styles.switch}>
                                <input type="checkbox" />
                                <span className={`${styles.slider} ${styles.round}`}></span>
                            </label>
                        </div>
                    </div>
                    
                    <div className={styles.tasksGrid}>
                        {tasks.map(task => (
                            <div key={task.id} className={styles.taskCard}>
                                <div className={styles.cardHeader}>
                                    <h3>{task.title}</h3>
                                    {task.status === 'Completed' && <span className={styles.completedBadge}>Completed</span>}
                                </div>
                                <Link to={`/speaking-test/${task.id}`} className={styles.practiceButton}>
                                    Practice
                                </Link>
                            </div>
                        ))}
                    </div>

                     <div className={styles.pagination}>
                        <button className={styles.pageNav}>&larr;</button>
                        <span>1 / 15</span>
                        <button className={styles.pageNav}>&rarr;</button>
                    </div>
                </div>
            </div>

            <aside className={styles.quickLinks}>
                <h4>Quick Links</h4>
                <button className={`${styles.quickButton} ${styles.purchase}`}>Purchase Credits</button>
                <button className={`${styles.quickButton} ${styles.free}`}>Get Free Credits</button>
                <button className={`${styles.quickButton} ${styles.appStore}`}>
                    <AppleIcon />
                    <div>
                        <span className={styles.appStoreSmall}>Download on the</span>
                        <span className={styles.appStoreLarge}>App Store</span>
                    </div>
                </button>
                <button className={`${styles.quickButton} ${styles.study}`}>TOEFL Study Group</button>
                <button className={`${styles.quickButton} ${styles.study}`}>IELTS Study Group</button>
                <button className={`${styles.quickButton} ${styles.study}`}>Contact Us</button>
                <button className={`${styles.quickButton} ${styles.study}`}>Feedback</button>
            </aside>
        </div>
    );
};

export default SpeakingTasksPage;