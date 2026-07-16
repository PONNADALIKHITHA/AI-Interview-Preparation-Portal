import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function CodingPractice() {

    const navigate = useNavigate();

    const [language, setLanguage] = useState("Java");
    const [difficulty, setDifficulty] = useState("Easy");

    const startPractice = () => {

        navigate(
            `/coding-question?language=${language}&difficulty=${difficulty}`
        );

    };

    return (
        <>
            <Navbar />

            <div className="container mt-5">

                <div className="card shadow p-4">

                    <h2 className="text-center mb-4">

                        Coding Practice

                    </h2>

                    <div className="mb-3">

                        <label className="form-label">

                            Programming Language

                        </label>

                        <select
                            className="form-select"
                            value={language}
                            onChange={(e) => setLanguage(e.target.value)}
                        >

                            <option>Java</option>
                            <option>Python</option>
                            <option>C++</option>
                            <option>C</option>

                        </select>

                    </div>

                    <div className="mb-3">

                        <label className="form-label">

                            Difficulty

                        </label>

                        <select
                            className="form-select"
                            value={difficulty}
                            onChange={(e) => setDifficulty(e.target.value)}
                        >

                            <option>Easy</option>
                            <option>Medium</option>
                            <option>Hard</option>

                        </select>

                    </div>

                    <button
                        className="btn btn-primary w-100"
                        onClick={startPractice}
                    >

                        Start Practice

                    </button>

                </div>

            </div>

        </>
    );
}

export default CodingPractice;