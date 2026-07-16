import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";

function Progress() {

    const [progress, setProgress] = useState({
        codingSolved: 0,
        aptitudeScore: 0,
        mockInterviewScore: 0,
        resumeScore: 0
    });

    useEffect(() => {

        const user = JSON.parse(localStorage.getItem("user"));

        if (user) {

            API.get(`/progress/${user.id}`)
                .then((response) => {
                    if (response.data) {
                        setProgress(response.data);
                    }
                })
                .catch((error) => {
                    console.log(error);
                });

        }

    }, []);

    return (
        <>
            <Navbar />

            <div className="container mt-5">

                <div className="card shadow p-4">

                    <h2 className="text-center mb-4">
                        My Progress
                    </h2>

                    <div className="mb-4">
                        <h5>Coding Questions Solved</h5>
                        <div className="progress">
                            <div
                                className="progress-bar bg-success"
                                style={{ width: `${progress.codingSolved}%` }}
                            >
                                {progress.codingSolved}
                            </div>
                        </div>
                    </div>

                    <div className="mb-4">
                        <h5>Aptitude Score</h5>
                        <div className="progress">
                            <div
                                className="progress-bar bg-primary"
                                style={{ width: `${progress.aptitudeScore}%` }}
                            >
                                {progress.aptitudeScore}%
                            </div>
                        </div>
                    </div>

                    <div className="mb-4">
                        <h5>Mock Interview Score</h5>
                        <div className="progress">
                            <div
                                className="progress-bar bg-warning"
                                style={{ width: `${progress.mockInterviewScore}%` }}
                            >
                                {progress.mockInterviewScore}%
                            </div>
                        </div>
                    </div>

                    <div className="mb-4">
                        <h5>Resume Score</h5>
                        <div className="progress">
                            <div
                                className="progress-bar bg-info"
                                style={{ width: `${progress.resumeScore}%` }}
                            >
                                {progress.resumeScore}%
                            </div>
                        </div>
                    </div>

                </div>

            </div>

        </>
    );
}

export default Progress;