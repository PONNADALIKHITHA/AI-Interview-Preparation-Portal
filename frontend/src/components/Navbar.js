import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {

    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user"));

    const logout = () => {
        localStorage.removeItem("user");
        navigate("/login");
    };

    return (

        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">

            <div className="container">

                <Link className="navbar-brand" to="/">
                    AI Interview Portal
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">

                    <ul className="navbar-nav me-auto">

                        <li className="nav-item">
                            <Link className="nav-link" to="/dashboard">
                                Dashboard
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/coding">
                                Coding
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/aptitude">
                                Aptitude
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/resume">
                                Resume
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/mock">
                                Mock Interview
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/profile">
                                Profile
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/admin">
                                Admin
                            </Link>
                        </li>
                      <li className="nav-item">
    <Link className="nav-link" to="/progress">
        Progress
    </Link>
</li>  
<li className="nav-item">
    <Link className="nav-link" to="/leaderboard">
        Leaderboard
    </Link>
</li>

                    </ul>

                    <div className="d-flex">

                        {user ? (

                            <>
                                <span className="text-white me-3 mt-2">
                                    Welcome, {user.name}
                                </span>

                                <button
                                    className="btn btn-danger"
                                    onClick={logout}
                                >
                                    Logout
                                </button>
                            </>

                        ) : (

                            <>
                                <Link
                                    className="btn btn-success me-2"
                                    to="/login"
                                >
                                    Login
                                </Link>

                                <Link
                                    className="btn btn-warning"
                                    to="/register"
                                >
                                    Register
                                </Link>
                            </>

                        )}

                    </div>

                </div>

            </div>

        </nav>

    );
}

export default Navbar;