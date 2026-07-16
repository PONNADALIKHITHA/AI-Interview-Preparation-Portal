import React, { useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";

function AddCodingQuestion() {

    const [question, setQuestion] = useState({
        question: "",
        language: "",
        difficulty: "",
        category: "",
        company: "",
        constraints: "",
        sampleInput: "",
        sampleOutput: "",
        explanation: ""
    });

    const handleChange = (e) => {
        setQuestion({
            ...question,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await API.post("/coding/add", question);

            alert("Coding Question Added Successfully!");

            setQuestion({
                question: "",
                language: "",
                difficulty: "",
                category: "",
                company: "",
                constraints: "",
                sampleInput: "",
                sampleOutput: "",
                explanation: ""
            });

        } catch (error) {

            console.log(error);
            alert("Failed to Add Coding Question");

        }

    };

    return (

        <>
            <Navbar />

            <div className="container mt-5">

                <div className="card shadow p-4">

                    <h2 className="text-center mb-4">
                        Add Coding Question
                    </h2>

                    <form onSubmit={handleSubmit}>

                        <textarea
                            className="form-control mb-3"
                            rows="4"
                            placeholder="Coding Question"
                            name="question"
                            value={question.question}
                            onChange={handleChange}
                            required
                        />

                        <select
                            className="form-control mb-3"
                            name="language"
                            value={question.language}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select Language</option>
                            <option>Java</option>
                            <option>Python</option>
                            <option>C++</option>
                            <option>C</option>
                        </select>

                        <select
                            className="form-control mb-3"
                            name="difficulty"
                            value={question.difficulty}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select Difficulty</option>
                            <option>Easy</option>
                            <option>Medium</option>
                            <option>Hard</option>
                        </select>

                        <input
                            type="text"
                            className="form-control mb-3"
                            placeholder="Category (Arrays, Strings, DP...)"
                            name="category"
                            value={question.category}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="text"
                            className="form-control mb-3"
                            placeholder="Company (TCS, Infosys...)"
                            name="company"
                            value={question.company}
                            onChange={handleChange}
                            required
                        />

                        <textarea
                            className="form-control mb-3"
                            rows="2"
                            placeholder="Constraints"
                            name="constraints"
                            value={question.constraints}
                            onChange={handleChange}
                            required
                        />

                        <textarea
                            className="form-control mb-3"
                            rows="2"
                            placeholder="Sample Input"
                            name="sampleInput"
                            value={question.sampleInput}
                            onChange={handleChange}
                            required
                        />

                        <textarea
                            className="form-control mb-3"
                            rows="2"
                            placeholder="Sample Output"
                            name="sampleOutput"
                            value={question.sampleOutput}
                            onChange={handleChange}
                            required
                        />

                        <textarea
                            className="form-control mb-3"
                            rows="3"
                            placeholder="Explanation"
                            name="explanation"
                            value={question.explanation}
                            onChange={handleChange}
                            required
                        />

                        <button
                            type="submit"
                            className="btn btn-success w-100"
                        >
                            Add Coding Question
                        </button>

                    </form>

                </div>

            </div>

        </>
    );
}

export default AddCodingQuestion;