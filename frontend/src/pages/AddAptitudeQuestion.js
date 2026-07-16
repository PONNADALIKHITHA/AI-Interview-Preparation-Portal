import React, { useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";

function AddAptitudeQuestion() {

    const [question, setQuestion] = useState({
        question: "",
        option1: "",
        option2: "",
        option3: "",
        option4: "",
        answer: "",
        category: "",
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

            await API.post("/aptitude/add", question);

            alert("Question Added Successfully!");

            setQuestion({
                question: "",
                option1: "",
                option2: "",
                option3: "",
                option4: "",
                answer: "",
                category: "",
                difficulty: "",
                company: ""
            });

        } catch (error) {

            console.log(error);

            alert("Failed to Add Question");

        }

    };

    return (

        <>
            <Navbar />

            <div className="container mt-5">

                <div className="card shadow p-4">

                    <h2 className="text-center mb-4">

                        Add Aptitude Question

                    </h2>

                    <form onSubmit={handleSubmit}>

                        <textarea
                            className="form-control mb-3"
                            placeholder="Question"
                            name="question"
                            value={question.question}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="text"
                            className="form-control mb-3"
                            placeholder="Option 1"
                            name="option1"
                            value={question.option1}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="text"
                            className="form-control mb-3"
                            placeholder="Option 2"
                            name="option2"
                            value={question.option2}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="text"
                            className="form-control mb-3"
                            placeholder="Option 3"
                            name="option3"
                            value={question.option3}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="text"
                            className="form-control mb-3"
                            placeholder="Option 4"
                            name="option4"
                            value={question.option4}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="text"
                            className="form-control mb-3"
                            placeholder="Correct Answer"
                            name="answer"
                            value={question.answer}
                            onChange={handleChange}
                            required
                        />

                        <select
                            className="form-control mb-3"
                            name="category"
                            value={question.category}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select Category</option>
                            <option value="Quantitative">Quantitative</option>
                            <option value="Logical">Logical</option>
                            <option value="Verbal">Verbal</option>
                        </select>

                        <select
                            className="form-control mb-3"
                            name="difficulty"
                            value={question.difficulty}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select Difficulty</option>
                            <option value="Easy">Easy</option>
                            <option value="Medium">Medium</option>
                            <option value="Hard">Hard</option>
                        </select>

                        <input
                            type="text"
                            className="form-control mb-3"
                            placeholder="Company (TCS, Infosys...)"
                            name="company"
                            value={question.company}
                            onChange={handleChange}
                            required
                        />

                        <button
                            className="btn btn-success w-100"
                            type="submit"
                        >
                            Add Question
                        </button>

                    </form>

                </div>

            </div>

        </>

    );

}

export default AddAptitudeQuestion;