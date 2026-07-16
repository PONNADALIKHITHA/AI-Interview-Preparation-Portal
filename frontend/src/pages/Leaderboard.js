import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";

function Leaderboard() {

    const [leaderboard, setLeaderboard] = useState([]);

    useEffect(() => {
        fetchLeaderboard();
    }, []);

    const fetchLeaderboard = async () => {
        try {
            const response = await API.get("/leaderboard/all");
            setLeaderboard(response.data);
        } catch (error) {
            console.log(error);
            alert("Failed to load leaderboard.");
        }
    };

    return (
        <>
            <Navbar />

            <div className="container mt-5">

                <div className="card shadow p-4">

                    <h2 className="text-center mb-4">
                        🏆 Leaderboard
                    </h2>

                    <table className="table table-bordered table-striped text-center">

                        <thead className="table-dark">

                            <tr>
                                <th>Rank</th>
                                <th>Name</th>
                                <th>Coding</th>
                                <th>Aptitude</th>
                                <th>Mock Interview</th>
                                <th>Total</th>
                            </tr>

                        </thead>

                        <tbody>

                            {leaderboard.length === 0 ? (

                                <tr>
                                    <td colSpan="6">
                                        No leaderboard data available.
                                    </td>
                                </tr>

                            ) : (

                                leaderboard.map((user, index) => (

                                    <tr key={user.id}>

                                        <td>{index + 1}</td>

                                        <td>{user.name}</td>

                                        <td>{user.codingScore}</td>

                                        <td>{user.aptitudeScore}</td>

                                        <td>{user.mockInterviewScore}</td>

                                        <td>
                                            <strong>{user.totalScore}</strong>
                                        </td>

                                    </tr>

                                ))

                            )}

                        </tbody>

                    </table>

                </div>

            </div>
        </>
    );
}

export default Leaderboard;