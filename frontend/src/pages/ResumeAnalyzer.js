import React, { useState } from "react";
import Navbar from "../components/Navbar";

function ResumeAnalyzer() {

    const [file, setFile] = useState(null);
    const [score, setScore] = useState(null);

    const handleUpload = (e) => {
        setFile(e.target.files[0]);
    };

    const analyzeResume = () => {

        if (!file) {
            alert("Please upload your resume.");
            return;
        }

        // Dummy score (can later be replaced with backend analysis)
        setScore(88);
    };

    return (
        <>
            <Navbar />

            <div className="container mt-5">

                <div className="card shadow p-4">

                    <h2 className="text-center mb-4">
                        Resume Analyzer
                    </h2>

                    <input
                        type="file"
                        className="form-control"
                        accept=".pdf,.doc,.docx"
                        onChange={handleUpload}
                    />

                    {file && (
                        <div className="alert alert-info mt-3">
                            <strong>Uploaded File:</strong> {file.name}
                        </div>
                    )}

                    <button
                        className="btn btn-success mt-3"
                        onClick={analyzeResume}
                    >
                        Analyze Resume
                    </button>

                    {score !== null && (

                        <div className="mt-4">

                            <h3 className="text-success">
                                Resume Score : {score}%
                            </h3>

                            <div className="progress mt-3">
                                <div
                                    className="progress-bar bg-success"
                                    style={{ width: `${score}%` }}
                                >
                                    {score}%
                                </div>
                            </div>

                            <hr />

                            <h4>Suggestions</h4>

                            <ul>
                                <li>✔ Add more technical skills.</li>
                                <li>✔ Mention internship experience.</li>
                                <li>✔ Include GitHub profile.</li>
                                <li>✔ Include LinkedIn profile.</li>
                                <li>✔ Add certifications.</li>
                                <li>✔ Mention projects with technologies used.</li>
                            </ul>

                        </div>

                    )}

                </div>

            </div>

        </>
    );
}

export default ResumeAnalyzer;