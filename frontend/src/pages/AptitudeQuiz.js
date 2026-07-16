import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import API from "../services/api";

function AptitudeQuiz() {

    const { category } = useParams();

    const [questions, setQuestions] = useState([]);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState("");
    const [score, setScore] = useState(0);
    const [showScore, setShowScore] = useState(false);

    useEffect(() => {

        const loadQuestions = async () => {

            try {

                const response = await API.get(`/aptitude/category/${category}`);

                // Shuffle and take only 10 questions
                const shuffled = [...response.data].sort(() => Math.random() - 0.5);
                setQuestions(shuffled.slice(0, 10));

            } catch (error) {

                console.log(error);
                alert("Unable to load aptitude questions.");

            }

        };

        loadQuestions();

    }, [category]);

    const handleNext = () => {

        let newScore = score;

        if (selectedAnswer === questions[currentQuestion].answer) {
            newScore++;
            setScore(newScore);
        }

        setSelectedAnswer("");

        if (currentQuestion + 1 < questions.length) {
            setCurrentQuestion(currentQuestion + 1);
        } else {
            setShowScore(true);
        }
    };

    if (questions.length === 0) {

        return (
            <>
                <Navbar />

                <div className="container mt-5 text-center">

                    <h3>No Questions Available</h3>
                    <p>Please add questions for <b>{category}</b>.</p>

                </div>
            </>
        );
    }

    return (

        <>
            <Navbar />

            <div className="container mt-5">

                <div className="card shadow p-4">

                    <h2 className="text-center">

                        {category} Aptitude Quiz

                    </h2>

                    <br />

                    {/* Progress Bar */}

                    <div className="progress mb-4">

                        <div
                            className="progress-bar progress-bar-striped progress-bar-animated"
                            role="progressbar"
                            style={{
                                width: `${((currentQuestion + 1) / questions.length) * 100}%`
                            }}
                        >
                            {currentQuestion + 1} / {questions.length}
                        </div>

                    </div>

                    {showScore ? (

                        <div className="text-center">

                            <h2 className="text-success">
                                🎉 Quiz Completed
                            </h2>

                            <br />

                            <h3>
                                Your Score
                            </h3>

                            <h1 className="text-primary">
                                {score} / {questions.length}
                            </h1>

                            <button
                                className="btn btn-success mt-4"
                                onClick={() => window.location.reload()}
                            >
                                Restart Quiz
                            </button>

                        </div>

                    ) : (

                        <>

                            <h4>

                                Question {currentQuestion + 1} of {questions.length}

                            </h4>

                            <hr />

                            <h5>

                                {questions[currentQuestion].question}

                            </h5>

                            <br />

                            {/* Category / Difficulty / Company */}

                            <div className="mb-3">

                                <span className="badge bg-primary me-2">
                                    {questions[currentQuestion].category}
                                </span>

                                <span className="badge bg-success me-2">
                                    {questions[currentQuestion].difficulty}
                                </span>

                                <span className="badge bg-warning text-dark">
                                    {questions[currentQuestion].company}
                                </span>

                            </div>

                            {[
                                questions[currentQuestion].option1,
                                questions[currentQuestion].option2,
                                questions[currentQuestion].option3,
                                questions[currentQuestion].option4
                            ].map((option, index) => (

                                <button
                                    key={index}
                                    className={
                                        selectedAnswer === option
                                            ? "btn btn-success w-100 mb-3"
                                            : "btn btn-outline-primary w-100 mb-3"
                                    }
                                    onClick={() => setSelectedAnswer(option)}
                                >
                                    {option}
                                </button>

                            ))}

                            <div className="text-end">

                                <button
                                    className="btn btn-primary"
                                    disabled={!selectedAnswer}
                                    onClick={handleNext}
                                >
                                    {currentQuestion === questions.length - 1
                                        ? "Finish Quiz"
                                        : "Next"}
                                </button>

                            </div>

                        </>

                    )}

                </div>

            </div>

        </>

    );
}

export default AptitudeQuiz;