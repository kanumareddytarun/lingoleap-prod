import React from 'react';

const ComingSoon = () => {
    const styles = {
        container: {
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '80vh',
            color: '#1A2C4A',
            fontFamily: "'Inter', sans-serif",
        },
        content: {
            textAlign: 'center',
        },
        header: {
            fontSize: '3rem',
            fontWeight: 'bold',
        },
        text: {
            fontSize: '1.2rem',
            color: '#555',
        },
    };

    return (
        <div style={styles.container}>
            <div style={styles.content}>
                <h1 style={styles.header}>Coming Soon!</h1>
                <p style={styles.text}>This feature is under construction. Please check back later.</p>
            </div>
        </div>
    );
};

export default ComingSoon;