import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function Admin() {
    return (
        <>
            <Navbar />

            <div className="container mt-5">

                <h2 className="text-center mb-4">
                    Admin Panel
                </h2>

                <div className="row">

                    <div className="col-md-6 mb-4">
                        <div className="card shadow p-4 text-center">

                            <h4>Add Coding Questions</h4>

                            <Link
                                to="/add-coding-question"
                                className="btn btn-primary mt-3"
                            >
                                Open
                            </Link>

                        </div>
                    </div>

                    <div className="col-md-6 mb-4">
                        <div className="card shadow p-4 text-center">

                            <h4>Add Aptitude Questions</h4>

                            <button className="btn btn-success mt-3">
                                Coming Soon
                            </button>

                        </div>
                    </div>

                    <div className="col-md-6 mb-4">
                        <div className="card shadow p-4 text-center">

                            <h4>View Users</h4>

                            <button className="btn btn-info mt-3">
                                Coming Soon
                            </button>

                        </div>
                    </div>

                    <div className="col-md-6 mb-4">
                        <div className="card shadow p-4 text-center">

                            <h4>Reports</h4>

                            <button className="btn btn-warning mt-3">
                                Coming Soon
                            </button>
                            <div className="col-md-6 mb-4">
    <div className="card shadow p-4 text-center">

        <h4>Add Aptitude Questions</h4>

        <Link
            to="/add-aptitude-question"
            className="btn btn-success mt-3"
        >
            Open
        </Link>

    </div>
</div>

                        </div>
                    </div>

                </div>

            </div>

        </>
    );
}

export default Admin;