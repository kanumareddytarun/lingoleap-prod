import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import styles from './ReadingTestPage.module.css'; // We will create this new CSS module

// --- Interface Definitions (unchanged) ---
interface Option { [key: string]: string; }
interface Question {
    id: number;
    question_text: string;
    options: Option;
    correct_answer_key: string;
}
interface TestData {
    title: string;
    passage: string;
    questions: Question[];
}
type UserAnswers = { [key: string]: string };

const ReadingTestPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [testData, setTestData] = useState<TestData | null>(null);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [userAnswers, setUserAnswers] = useState<UserAnswers>({});
    const [score, setScore] = useState<number | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [loadedTestId, setLoadedTestId] = useState<string | null>(null);

    // --- New UI State: Timer ---
    const [timeRemaining, setTimeRemaining] = useState(17 * 60 + 25); // 17:25 as in the image
    const [isTimeVisible, setIsTimeVisible] = useState(true);

    // --- Fetching Logic (unchanged) ---
    useEffect(() => {
        const fetchTest = async () => {
            setLoading(true);
            setError('');
            setTestData(null);
            try {
                const response = await api.get(`/generate/reading/${id}/`);
                setTestData(response.data);
                setLoadedTestId(id!);
            } catch (err) {
                setError('Failed to load the test. Please try again.');
            } finally {
                setLoading(false);
            }
        };

        if (loadedTestId !== id) {
            fetchTest();
        }
    }, [id, loadedTestId]);

    // --- Timer Countdown Logic ---
    useEffect(() => {
        if (!loading && score === null && timeRemaining > 0) {
            const timerId = setInterval(() => {
                setTimeRemaining(prev => prev - 1);
            }, 1000);
            return () => clearInterval(timerId);
        }
    }, [loading, score, timeRemaining]);


    // --- Event Handlers (unchanged) ---
    const handleOptionSelect = (questionId: number, optionKey: string) => {
        setUserAnswers(prev => ({ ...prev, [questionId]: optionKey }));
    };

    const handleNext = () => {
        if (testData && currentQuestionIndex < testData.questions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
        }
    };

    const handleBack = () => {
        if (currentQuestionIndex > 0) {
            setCurrentQuestionIndex(prev => prev - 1);
        }
    };

    const handleSubmit = async () => {
        if (!testData) return;
        const correctAnswers = testData.questions.reduce((acc, q) => {
            acc[q.id.toString()] = q.correct_answer_key;
            return acc;
        }, {} as { [key: string]: string });

        try {
            const response = await api.post('/submit/reading/', { userAnswers, correctAnswers });
            setScore(response.data.score);
        } catch (err) {
            setError('Failed to submit your answers.');
        }
    };

    // --- Helper functions for UI rendering ---
    const formatTime = (seconds: number) => {
        const h = Math.floor(seconds / 3600);
        const m = Math.floor((seconds % 3600) / 60);
        const s = seconds % 60;
        return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    };

    const getTargetWord = (text: string) => {
        const match = text.match(/The word ['"]?(\w+)['"]?/i);
        return match ? match[1] : null;
    };
    
    // --- Conditional Rendering for Loading/Error States (unchanged) ---
    if (loading) return <div className={styles.centered}>Loading test...</div>;
    if (error) return <div className={styles.centered}>{error}</div>;
    if (!testData) return <div className={styles.centered}>No test data available.</div>;

    // --- Results Page (Styling updated) ---
    if (score !== null) {
        return (
            <div className={styles.resultsContainer}>
                <h2>Test Completed!</h2>
                <p className={styles.score}>Your Score: {score} / {testData.questions.length}</p>
                <button onClick={() => navigate('/reading-tasks')} className={styles.resultsButton}>Back to Tasks</button>
            </div>
        );
    }
    
    const currentQuestion = testData.questions[currentQuestionIndex];
    const targetWord = getTargetWord(currentQuestion.question_text);

    const renderTextWithManipulation = (text: string, word: string | null, styleClass: string, bold: boolean = false) => {
        if (!word) return text;
        const parts = text.split(new RegExp(`(${word})`, 'gi'));
        return parts.map((part, index) =>
            part.toLowerCase() === word.toLowerCase() ? (
                bold ? <b key={index}>{part}</b> : <span key={index} className={styleClass}>{part}</span>
            ) : (
                part
            )
        );
    };

    return (
        <div className={styles.pageWrapper}>
            <header className={styles.topHeader}>
                <div className={styles.logo}>lingoleap</div>
                <div className={styles.headerControls}>
                    <button className={styles.controlButton}>Feedback</button>
                    <button className={styles.controlButton}>Volume 🔊</button>
                    <button className={styles.controlButton} onClick={handleBack} disabled={currentQuestionIndex === 0}>Back</button>
                    <button className={styles.nextButton} onClick={handleNext} disabled={currentQuestionIndex === testData.questions.length - 1}>Next ❯</button>
                </div>
            </header>

            <div className={styles.subHeader}>
                <span>Reading | Question {currentQuestionIndex + 1} of {testData.questions.length}</span>
                <div className={styles.timer}>
                    {isTimeVisible && <span>{formatTime(timeRemaining)}</span>}
                    <button onClick={() => setIsTimeVisible(!isTimeVisible)} className={styles.hideTimeButton}>
                        {isTimeVisible ? 'Hide Time' : 'Show Time'}
                    </button>
                </div>
            </div>

            <main className={styles.testLayout}>
                <section className={styles.passageContainer}>
                    <h3 className={styles.passageTitle}>{testData.title}</h3>
                    <div className={styles.passageText}>
                        <p>{renderTextWithManipulation(testData.passage, targetWord, styles.highlightedWord)}</p>
                    </div>
                </section>
                
                <section className={styles.questionContainer}>
                    <p className={styles.questionText}>
                        {renderTextWithManipulation(currentQuestion.question_text, targetWord, '', true)}
                    </p>
                    <div className={styles.options}>
                        {Object.entries(currentQuestion.options).map(([key, value]) => (
                            <label key={key} className={`${styles.optionLabel} ${userAnswers[currentQuestion.id] === key ? styles.selected : ''}`}>
                                <input
                                    type="radio"
                                    name={`question-${currentQuestion.id}`}
                                    value={key}
                                    checked={userAnswers[currentQuestion.id] === key}
                                    onChange={() => handleOptionSelect(currentQuestion.id, key)}
                                    className={styles.radioInput}
                                />
                                {key}. {value}
                            </label>
                        ))}
                    </div>
                </section>
            </main>

            {currentQuestionIndex === testData.questions.length - 1 && (
                 <div className={styles.submitWrapper}>
                    <button onClick={handleSubmit} className={styles.submitButton}>Submit Test</button>
                 </div>
            )}
        </div>
    );
};

export default ReadingTestPage;