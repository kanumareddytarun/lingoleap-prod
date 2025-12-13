import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import styles from './SpeakingTest.module.css';

type TestStatus = 'loading' | 'ready' | 'preparing' | 'recording' | 'finished_recording' | 'submitting' | 'results' | 'error';

const PREP_TIME = 15;
const RECORD_TIME = 45;

const SpeakingTestPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [status, setStatus] = useState<TestStatus>('loading');
    const [topic, setTopic] = useState('');
    const [error, setError] = useState('');
    const [timer, setTimer] = useState(PREP_TIME);
    const [feedback, setFeedback] = useState({ score: '', transcript: '', feedback: '' });

    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const audioChunksRef = useRef<Blob[]>([]);
    const timerIntervalRef = useRef<number | null>(null);

    // --- WORKAROUND LOGIC 1: Create a ref to count API calls ---
    // We use a ref because it persists across renders without causing them.
    const apiCallCountRef = useRef(0);


    useEffect(() => {
        // Guard clause to ensure 'id' is available from the router
        if (!id) {
            return;
        }

        const fetchTopic = async () => {
            // No need for sessionStorage with this workaround, as we expect two calls.
            
            // --- WORKAROUND LOGIC 2: Increment the counter on each run ---
            apiCallCountRef.current += 1;
            const currentCallNumber = apiCallCountRef.current;
            console.log(`API call #${currentCallNumber} initiated...`);
            
            try {
                const response = await api.get(`/generate/speaking/${id}/`);
                const newTopic = response.data.topic;

                // --- WORKAROUND LOGIC 3: Only update the UI on the second call ---
                if (currentCallNumber === 2) {
                    console.log(`%cThis is the SECOND API call. Displaying topic:`, 'color: green; font-weight: bold;', newTopic);
                    setTopic(newTopic);
                    setStatus('ready');
                } else {
                    console.log(`This is the FIRST API call. Hiding topic and waiting for the second call.`);
                    // Do nothing, the UI will remain in the 'loading' state.
                }

            } catch (err) {
                console.error(`API call #${currentCallNumber} failed:`, err);
                setError('Failed to load topic. Please try again.');
                setStatus('error');
            }
        };

        fetchTopic();
    }, [id]);

    // Effect to clean up the timer interval when the component unmounts
    useEffect(() => {
        return () => {
            if (timerIntervalRef.current) {
                clearInterval(timerIntervalRef.current);
            }
        };
    }, []);

    // ... (The rest of your component logic remains exactly the same) ...

    const startTimer = (duration: number, onComplete: () => void) => {
        setTimer(duration);
        if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
        timerIntervalRef.current = window.setInterval(() => {
            setTimer(prev => {
                if (prev <= 1) {
                    clearInterval(timerIntervalRef.current!);
                    onComplete();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
    };

    const handleStartPreparation = () => {
        setStatus('preparing');
        startTimer(PREP_TIME, handleStartRecording);
    };

    const handleStartRecording = async () => {
        setStatus('recording');
        audioChunksRef.current = [];
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            const options = { mimeType: 'audio/webm' };
            mediaRecorderRef.current = new MediaRecorder(stream, options);
            mediaRecorderRef.current.ondataavailable = (event) => {
                if (event.data.size > 0) audioChunksRef.current.push(event.data);
            };
            mediaRecorderRef.current.onstop = () => {
                const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
                handleSubmit(audioBlob);
            };
            mediaRecorderRef.current.start();
            startTimer(RECORD_TIME, handleStopRecording);
        } catch (err) {
            setError('Could not access microphone.');
            setStatus('error');
        }
    };

    const handleStopRecording = () => {
        if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
            mediaRecorderRef.current.stop();
            setStatus('finished_recording');
        }
    };

    const handleSubmit = async (audioBlob: Blob) => {
        if (audioBlob.size === 0) {
            setError('Recording was empty.');
            setStatus('error');
            return;
        }
        setStatus('submitting');
        const formData = new FormData();
        formData.append('audio', audioBlob, 'recording.webm');
        try {
            const response = await api.post(`/submit/speaking/${id}/`, formData);
            setFeedback(response.data);
            setStatus('results');
        } catch (err) {
            setError('Failed to submit recording.');
            setStatus('error');
        }
    };

    const renderContent = () => {
        // The loading status will now persist until the second API call completes
        if (status === 'loading') {
            return <div>Loading Topic...</div>;
        }

        switch (status) {
            case 'error': return <div className={styles.error}><p>Error: {error}</p><button className={styles.actionButton} onClick={() => navigate('/speaking-tasks')}>Back</button></div>;
            case 'ready': return <><p className={styles.question}>{topic}</p><button className={styles.actionButton} onClick={handleStartPreparation}>Start Preparation</button></>;
            case 'preparing': return <><p className={styles.question}>{topic}</p><div className={styles.timerBox}><p>Preparation Time</p><p className={styles.timer}>{timer}s</p></div></>;
            case 'recording': return <><p className={styles.question}>{topic}</p><div className={styles.timerBox}><p>Recording...</p><p className={styles.timer}>{timer}s</p></div><button className={styles.stopButton} onClick={handleStopRecording}>Stop</button></>;
            case 'finished_recording':
            case 'submitting': return <div>Submitting...</div>;
            case 'results': return <div className={styles.results}><h2>Results</h2><div className={styles.resultCard}><h3>Score: {feedback.score}/4</h3></div><div className={styles.resultCard}><h3>Transcript</h3><p>{feedback.transcript}</p></div><div className={styles.resultCard}><h3>Feedback</h3><p style={{whiteSpace: 'pre-wrap'}}>{feedback.feedback}</p></div><button className={styles.actionButton} onClick={() => navigate('/speaking-tasks')}>Back to Tasks</button></div>;
        }
    };

    return (
        <div className={styles.speakingTestContainer}>
            <div className={styles.contentBox}>
                <h1>Speaking Practice</h1>
                {renderContent()}
            </div>
        </div>
    );
};

export default SpeakingTestPage;