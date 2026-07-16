import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function Dashboard() {

    const user = JSON.parse(localStorage.getItem("user"));

    return (
        <>
            <Navbar />

            <div className="container mt-5">

                <h2 className="text-center mb-4">
                    Welcome {user ? user.name : "User"} 👋
                </h2>

                <div className="row">

                    <div className="col-md-4 mb-4">
                        <div className="card shadow text-center p-4">
                            <h3>💻 Coding Practice</h3>
                            <p>Practice Java coding questions.</p>

                            <Link
                                to="/coding"
                                className="btn btn-primary"
                            >
                                Start
                            </Link>
                        </div>
                    </div>

                    <div className="col-md-4 mb-4">
                        <div className="card shadow text-center p-4">
                            <h3>📝 Aptitude</h3>
                            <p>Improve your aptitude skills.</p>

                            <Link
                                to="/aptitude"
                                className="btn btn-success"
                            >
                                Start
                            </Link>
                        </div>
                    </div>

                    <div className="col-md-4 mb-4">
                        <div className="card shadow text-center p-4">
                            <h3>🎤 Mock Interview</h3>
                            <p>Practice interview questions.</p>

                            <Link
                                to="/mock"
                                className="btn btn-warning"
                            >
                                Start
                            </Link>
                        </div>
                    </div>

                    <div className="col-md-6 mb-4">
                        <div className="card shadow text-center p-4">
                            <h3>📄 Resume Analyzer</h3>
                            <p>Analyze your resume.</p>

                            <Link
                                to="/resume"
                                className="btn btn-info"
                            >
                                Open
                            </Link>
                        </div>
                    </div>

                    <div className="col-md-6 mb-4">
                        <div className="card shadow text-center p-4">
                            <h3>👤 My Profile</h3>
                            <p>View your profile.</p>

                            <Link
                                to="/profile"
                                className="btn btn-dark"
                            >
                                View
                            </Link>
                        </div>
                    </div>

                </div>

            </div>
        </>
    );
}

export default Dashboard;