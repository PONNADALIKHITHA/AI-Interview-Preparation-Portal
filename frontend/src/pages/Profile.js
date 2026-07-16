import React from "react";
import Navbar from "../components/Navbar";

function Profile() {

    const user = JSON.parse(localStorage.getItem("user"));

    return (
        <>
            <Navbar />

            <div className="container mt-5">

                <div className="card shadow p-4">

                    <h2 className="text-center mb-4">
                        My Profile
                    </h2>

                    {user ? (

                        <table className="table table-bordered">

                            <tbody>

                                <tr>
                                    <th>Name</th>
                                    <td>{user.name}</td>
                                </tr>

                                <tr>
                                    <th>Email</th>
                                    <td>{user.email}</td>
                                </tr>

                                <tr>
                                    <th>Password</th>
                                    <td>********</td>
                                </tr>

                            </tbody>

                        </table>

                    ) : (

                        <div className="alert alert-warning">
                            No user is logged in.
                        </div>

                    )}

                </div>

            </div>

        </>
    );
}

export default Profile;