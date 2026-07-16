import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";

function MockInterview() {

    const [role, setRole] = useState("Java Developer");
    const [questions, setQuestions] = useState([]);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [answer, setAnswer] = useState("");
    const [submitted, setSubmitted] = useState(false);
    const [completed, setCompleted] = useState(false);
    const [started, setStarted] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {

        if (!started) return;

        const loadQuestions = async () => {

            try {

                setLoading(true);

                const response = await API.get(`/interview/role/${role}`);

                const shuffled = [...response.data].sort(() => Math.random() - 0.5);

                setQuestions(shuffled.slice(0, 5));

                setCurrentQuestion(0);
                setAnswer("");
                setSubmitted(false);
                setCompleted(false);

            } catch (error) {

                console.log(error);
                alert("Unable to load interview questions.");

            } finally {

                setLoading(false);

            }

        };

        loadQuestions();

    }, [role, started]);

    const startInterview = () => {
        setStarted(true);
    };

    const submitAnswer = () => {

        if (answer.trim() === "") {
            alert("Please type your answer.");
            return;
        }

        setSubmitted(true);

    };

    const nextQuestion = () => {

        setAnswer("");
        setSubmitted(false);

        if (currentQuestion + 1 < questions.length) {

            setCurrentQuestion(currentQuestion + 1);

        } else {

            setCompleted(true);

        }

    };

    return (
        <>
            <Navbar />

            <div className="container mt-5">

                <div className="card shadow p-4">

                    <h2 className="text-center mb-4">
                        AI Mock Interview
                    </h2>

                    {!started ? (

                        <>
                            <label className="form-label">
                                Select Interview Role
                            </label>

                            <select
                                className="form-select"
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                            >
                                <option>Java Developer</option>
                                <option>Python Developer</option>
                                <option>Frontend Developer</option>
                                <option>Full Stack Developer</option>
                                <option>Data Analyst</option>
                            </select>

                            <button
                                className="btn btn-success mt-4 w-100"
                                onClick={startInterview}
                            >
                                Start Interview
                            </button>
                        </>

                    ) : loading ? (

                        <div className="text-center">
                            <h4>Loading Questions...</h4>
                        </div>

                    ) : questions.length === 0 ? (

                        <div className="text-center">
                            <h4>No Interview Questions Available</h4>
                            <p>Please add interview questions for <b>{role}</b>.</p>

                            <button
                                className="btn btn-secondary mt-3"
                                onClick={() => setStarted(false)}
                            >
                                Back
                            </button>
                        </div>

                    ) : completed ? (

                        <div className="text-center">

                            <h2 className="text-success">
                                🎉 Interview Completed
                            </h2>

                            <h4 className="mt-3">
                                Great Job!
                            </h4>

                            <p>
                                You answered all interview questions.
                            </p>

                            <button
                                className="btn btn-primary"
                                onClick={() => window.location.reload()}
                            >
                                Start Again
                            </button>

                        </div>

                    ) : (

                        <>

                            <div className="progress mb-4">

                                <div
                                    className="progress-bar"
                                    role="progressbar"
                                    style={{
                                        width: `${((currentQuestion + 1) / questions.length) * 100}%`
                                    }}
                                >
                                    {currentQuestion + 1}/{questions.length}
                                </div>

                            </div>

                            <div className="mb-3">

                                <span className="badge bg-primary me-2">
                                    {questions[currentQuestion].role}
                                </span>

                                <span className="badge bg-success me-2">
                                    {questions[currentQuestion].difficulty}
                                </span>

                                <span className="badge bg-warning text-dark">
                                    {questions[currentQuestion].company}
                                </span>

                            </div>

                            <h4 className="mb-4">
                                {questions[currentQuestion].question}
                            </h4>

                            <textarea
                                className="form-control"
                                rows="8"
                                placeholder="Type your answer..."
                                value={answer}
                                onChange={(e) => setAnswer(e.target.value)}
                            />

                            <div className="mt-4">

                                {!submitted ? (

                                    <button
                                        className="btn btn-success"
                                        onClick={submitAnswer}
                                    >
                                        Submit Answer
                                    </button>

                                ) : (

                                    <button
                                        className="btn btn-primary"
                                        onClick={nextQuestion}
                                    >
                                        {currentQuestion === questions.length - 1
                                            ? "Finish Interview"
                                            : "Next Question"}
                                    </button>

                                )}

                            </div>

                        </>

                    )}

                </div>

            </div>

        </>
    );
}

export default MockInterview;