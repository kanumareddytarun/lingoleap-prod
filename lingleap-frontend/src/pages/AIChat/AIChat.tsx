import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './AIChat.module.css';

// Centralized character data directly in AIChat.jsx
const allCharacters = [
    { 
        id: 'sarah', 
        name: 'Sarah', 
        title: 'Your TOEFL Teacher',
        description: 'Expert in TOEFL preparation with 10+ years of experience.', 
        messages: '9420',
        avatar: 'https://images.pexels.com/photos/3762800/pexels-photo-3762800.jpeg?auto=compress&cs=tinysrgb&w=600',
        category: 'Study Masters',
        initialMessage: "Hello! I'm Sarah. I've helped thousands of students ace their TOEFL exam. How can I help you with your preparation today? We can discuss Reading, Listening, Speaking, or Writing."
    },
    { 
        id: 'coachmike', 
        name: 'Coach Mike', 
        title: 'Interview Expert',
        description: 'Your dedicated interview preparation guide and confidence builder.', 
        messages: '696', 
        avatar: 'https://images.pexels.com/photos/842980/pexels-photo-842980.jpeg?auto=compress&cs=tinysrgb&w=600',
        category: 'Study Masters',
        initialMessage: "Hi, I'm Mike. I'm here to help you nail your next interview. Tell me a bit about the role you're applying for, and we can start practicing."
    },
    { 
        id: 'drkate', 
        name: 'Dr. Kate', 
        title: 'College Advisor',
        description: 'Your expert US & UK college advisor for academic success.', 
        messages: '534', 
        avatar: 'https://images.pexels.com/photos/5490235/pexels-photo-5490235.jpeg?auto=compress&cs=tinysrgb&w=600',
        category: 'Study Masters',
        initialMessage: "Hello, I'm Dr. Kate. The college application process can feel overwhelming, but I'm here to guide you. Are you working on your personal essay, or choosing which universities to apply to?"
    },
    { 
        id: 'daniel', 
        name: 'Daniel', 
        title: 'Your IELTS Teacher',
        description: 'Specializing in IELTS preparation to help you achieve your target score.', 
        messages: '380', 
        avatar: 'https://images.pexels.com/photos/5325840/pexels-photo-5325840.jpeg?auto=compress&cs=tinysrgb&w=600',
        category: 'Study Masters',
        initialMessage: "Hello there! I'm Daniel, your dedicated IELTS instructor. What section of the test is giving you the most trouble? Let's work on it together."
    },
    { 
        id: 'greensanta', 
        name: 'Green Santa', 
        title: 'The Sustainable Saint Nick',
        description: 'An environmentally conscious Santa promoting sustainable Christmas practices.', 
        messages: '872', 
        avatar: 'https://images.hdqwalls.com/wallpapers/cool-santa-claus-4k-qb.jpg',
        category: 'Christmas',
        initialMessage: "Ho, ho, ho! Green Santa here, straight from the North Pole's recycling center! Ask me anything about having an eco-friendly and joyous Christmas."
    },
    { 
        id: 'steve', 
        name: 'Steve', 
        title: 'The Silicon Valley Santa',
        description: 'A modern santa who embraces Silicon Valley innovation and digital solutions.', 
        messages: '339', 
        avatar: 'https://tse1.mm.bing.net/th/id/OIP.9bUKQGp85GWEU-5-x6fmigAAAA?pid=Api&P=0&w=300&h=300',
        category: 'Christmas',
        initialMessage: "Greetings. I'm Steve, the Silicon Valley Santa. My sleigh is electric and my logistics are optimized by AI. How can I help you innovate your holiday season?"
    },
    { 
        id: 'saintnickwave', 
        name: 'Saint Nickwave', 
        title: 'The Surfing Santa',
        description: 'A sun-loving, surfing Santa from Down Under who delivers gifts on Australian beaches.', 
        messages: '132', 
        avatar: 'https://hips.hearstapps.com/hmg-prod/images/how-old-is-santa-64f8e489bca5c.jpg?crop=1xw:0.84375xh;center,top&resize=1200:*',
        category: 'Christmas',
        initialMessage: "G'day mate! Saint Nickwave here. Just caught a sick wave. What can I get for ya this Christmas? Let's chat while the sun's out!"
    },
    { 
        id: 'jack', 
        name: 'Jack', 
        title: 'from New York',
        description: 'Your guide to American campus life, culture, and NYC adventures.', 
        messages: '411', 
        avatar: 'https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=600',
        category: 'Culture Guides',
        initialMessage: "Hey! I'm Jack from NYC. I'm here to help you understand American campus life, culture, and NYC adventures. Let's dive into some fascinating history and learn some new words together!"
    },
    { 
        id: 'ben', 
        name: 'Ben', 
        title: 'from LA',
        description: 'Your guide to West Coast lifestyle, slang, and culture.', 
        messages: '377', 
        avatar: 'https://images.pexels.com/photos/1462980/pexels-photo-1462980.jpeg?auto=compress&cs=tinysrgb&w=600',
        category: 'Culture Guides',
        initialMessage: "What's up! I'm Ben, your guide to the chill vibes of LA and the West Coast. If you wanna know about the lifestyle, the slang, or the best taco trucks, I'm your guy."
    },
    { 
        id: 'sophie', 
        name: 'Sophie', 
        title: 'from London',
        description: 'Your guide to British university life and cultural traditions.', 
        messages: '146', 
        avatar: 'https://images.pexels.com/photos/3772510/pexels-photo-3772510.jpeg?auto=compress&cs=tinysrgb&w=600',
        category: 'Culture Guides',
        initialMessage: "Alright? I'm Sophie, from London. If you're curious about British culture, university life, or just fancy a chat about the weather, I'm here to help. Cheers!"
    },
    { 
        id: 'alice', 
        name: 'Alice', 
        title: 'from Oxford',
        description: 'Discover the rich history and traditions of British academia with me.',
        messages: '215', 
        avatar: 'https://images.pexels.com/photos/762080/pexels-photo-762080.jpeg?auto=compress&cs=tinysrgb&w=600',
        category: 'Culture Guides',
        initialMessage: "A very good day to you. I'm Alice, and I'd be delighted to be your guide to the esteemed traditions and academic life of places like Oxford. What piques your interest?"
    },
];

const categories = ["All Characters", "Study Masters", "Christmas", "Culture Guides"];

const AIChat = () => {
    const [activeCategory, setActiveCategory] = useState("All Characters");

    const filteredCharacters = activeCategory === "All Characters"
        ? allCharacters
        : allCharacters.filter(char => char.category === activeCategory);

    return (
        <div className={styles.dashboardWrapper}>
             <div className={styles.backgroundWave}></div>
            <div className={styles.dashboardContent}>
                <header className={styles.headerBar}>
                    <div className={styles.userInfo}>
                        <p className={styles.greeting}>Hello, kanumareddytarun</p>
                        <h1 className={styles.mainHeading}>How can I help you today?</h1>
                    </div>
                    <div className={styles.userCredits}>
                         {/* Inlined SVG for Coin Icon - Guarantees it will load */}
                        <svg className={styles.coinIcon} viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.414-1.414L11 10.586V6z" clipRule="evenodd" />
                        </svg>
                        <span>500</span>
                        <button className={styles.settingsButton}>
                            {/* Inlined SVG for Settings Icon - Guarantees it will load */}
                           <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                               <path d="M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.44,0.17-0.48,0.41L9.22,5.72C8.63,5.96,8.1,6.29,7.6,6.67L5.21,5.71C4.99,5.62,4.74,5.69,4.62,5.91L2.7,9.23 c-0.11,0.2-0.06,0.47,0.12,0.61L4.85,11c-0.04,0.3-0.07,0.62-0.07,0.94c0,0.32,0.02,0.64,0.07,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.38,2.91 c0.04,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.48-0.41l0.38-2.91c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0.01,0.59-0.22l1.92-3.32c0.12-0.2,0.07-0.47-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6 s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z"/>
                            </svg>
                        </button>
                    </div>
                </header>

                <nav className={styles.categoryNavigation}>
                    {categories.map(category => (
                        <button 
                            key={category} 
                            className={`${styles.categoryButton} ${activeCategory === category ? styles.active : ''}`}
                            onClick={() => setActiveCategory(category)}
                        >
                            {category}
                        </button>
                    ))}
                </nav>

                <main className={styles.characterGrid}>
                    {filteredCharacters.map(char => (
                        <div key={char.id} className={styles.characterCard}>
                            <img src={char.avatar} alt={char.name} className={styles.avatar} />
                            <div className={styles.cardContent}>
                                <h3 className={styles.characterName}>{char.name}, <span className={styles.characterTitle}>{char.title}</span></h3>
                                <p className={styles.characterDescription}>{char.description}</p>
                                <div className={styles.cardFooter}>
                                    <div className={styles.messagesCount}>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M4 4h16v12H5.17L4 17.17V4m0-2c-1.1 0-2 .9-2 2v15l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2H4z" fill="#888EA8"/>
                                        </svg>
                                        <span>{char.messages}</span>
                                    </div>
                                    
                                    {/* MODIFICATION START */}
                                    {char.id === 'sarah' ? (
                                        <Link to={`/ai-chat/${char.id}`} className={styles.chatButton}>
                                            Chat now
                                        </Link>
                                    ) : (
                                        <button 
                                            className={styles.chatButton} 
                                            onClick={() => alert('Coming Soon!')}
                                        >
                                            Chat now
                                        </button>
                                    )}
                                    {/* MODIFICATION END */}

                                </div>
                            </div>
                        </div>
                    ))}
                </main>
            </div>
        </div>
    );
};

export default AIChat;