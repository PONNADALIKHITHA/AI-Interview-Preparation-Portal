import React, { useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";

function AddInterviewQuestion() {

    const [question, setQuestion] = useState({
        role: "",
        question: "",
        answer: "",
        difficulty: "",
        company: ""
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

            await API.post("/interview/add", question);

            alert("Interview Question Added Successfully!");

            setQuestion({
                role: "",
                question: "",
                answer: "",
                difficulty: "",
                company: ""
            });

        } catch (error) {

            console.log(error);

            alert("Failed to Add Interview Question");

        }

    };

    return (

        <>
            <Navbar />

            <div className="container mt-5">

                <div className="card shadow p-4">

                    <h2 className="text-center mb-4">

                        Add Interview Question

                    </h2>

                    <form onSubmit={handleSubmit}>

                        <select
                            className="form-control mb-3"
                            name="role"
                            value={question.role}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select Role</option>
                            <option>Java Developer</option>
                            <option>Python Developer</option>
                            <option>Frontend Developer</option>
                            <option>Full Stack Developer</option>
                            <option>Data Analyst</option>
                        </select>

                        <textarea
                            className="form-control mb-3"
                            rows="3"
                            placeholder="Interview Question"
                            name="question"
                            value={question.question}
                            onChange={handleChange}
                            required
                        />

                        <textarea
                            className="form-control mb-3"
                            rows="5"
                            placeholder="Expected Answer"
                            name="answer"
                            value={question.answer}
                            onChange={handleChange}
                            required
                        />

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
                            placeholder="Company (TCS, Infosys, Accenture...)"
                            name="company"
                            value={question.company}
                            onChange={handleChange}
                            required
                        />

                        <button
                            type="submit"
                            className="btn btn-success w-100"
                        >
                            Add Interview Question
                        </button>

                    </form>

                </div>

            </div>

        </>

    );
}

export default AddInterviewQuestion;