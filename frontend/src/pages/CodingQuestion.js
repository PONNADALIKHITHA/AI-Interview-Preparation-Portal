import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import API from "../services/api";

function CodingQuestion() {

    const [searchParams] = useSearchParams();

    const language = searchParams.get("language");
    const difficulty = searchParams.get("difficulty");

    const [questions, setQuestions] = useState([]);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [code, setCode] = useState("");
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {

        const loadQuestions = async () => {

            try {

                const response = await API.get(`/coding/language/${language}`);

                const filtered = response.data.filter(
                    q => q.difficulty === difficulty
                );

                const shuffled = [...filtered].sort(() => Math.random() - 0.5);

                setQuestions(shuffled.slice(0, 10));

            } catch (error) {

                console.log(error);
                alert("Unable to load coding questions.");

            }

        };

        loadQuestions();

    }, [language, difficulty]);

    if (questions.length === 0) {

        return (
            <>
                <Navbar />

                <div className="container mt-5 text-center">

                    <h3>No Coding Questions Available</h3>

                </div>

            </>
        );
    }

    const question = questions[currentQuestion];

    const handleSubmit = () => {

        alert("Solution Submitted Successfully!");

        setSubmitted(true);

    };

    const handleNext = () => {

        setCode("");
        setSubmitted(false);

        if (currentQuestion + 1 < questions.length) {

            setCurrentQuestion(currentQuestion + 1);

        } else {

            alert("🎉 Coding Practice Completed!");

        }

    };

    return (

        <>
            <Navbar />

            <div className="container mt-5">

                <div className="card shadow p-4">

                    <h2 className="text-center">

                        Coding Practice

                    </h2>

                    <div className="progress mt-3 mb-4">

                        <div
                            className="progress-bar"
                            style={{
                                width: `${((currentQuestion + 1) / questions.length) * 100}%`
                            }}
                        >
                            {currentQuestion + 1}/{questions.length}
                        </div>

                    </div>

                    <h4>

                        Question {currentQuestion + 1}

                    </h4>

                    <hr />

                    <div className="mb-3">

                        <span className="badge bg-primary me-2">

                            {question.language}

                        </span>

                        <span className="badge bg-success me-2">

                            {question.difficulty}

                        </span>

                        <span className="badge bg-warning text-dark me-2">

                            {question.company}

                        </span>

                        <span className="badge bg-dark">

                            {question.category}

                        </span>

                    </div>

                    <h5>

                        {question.question}

                    </h5>

                    <br />

                    <h6>Constraints</h6>

                    <p>{question.constraints}</p>

                    <h6>Sample Input</h6>

                    <pre>{question.sampleInput}</pre>

                    <h6>Sample Output</h6>

                    <pre>{question.sampleOutput}</pre>

                    <h6>Explanation</h6>

                    <p>{question.explanation}</p>

                    <textarea
                        className="form-control"
                        rows="12"
                        placeholder="Write your code here..."
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                    />

                    <div className="mt-4">

                        {!submitted ? (

                            <button
                                className="btn btn-success"
                                onClick={handleSubmit}
                            >
                                Submit Solution
                            </button>

                        ) : (

                            <button
                                className="btn btn-primary"
                                onClick={handleNext}
                            >
                                Next Question
                            </button>

                        )}

                    </div>

                </div>

            </div>

        </>
    );
}

export default CodingQuestion;