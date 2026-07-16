import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

function Aptitude() {

    const navigate = useNavigate();

    const startQuiz = (category) => {
        navigate(`/aptitude-quiz/${category}`);
    };

    return (
        <>
            <Navbar />

            <div className="container mt-5">

                <h2 className="text-center mb-4">
                    Aptitude Test
                </h2>

                <div className="row g-4">

                    <div className="col-md-4">
                        <div className="card shadow p-4 text-center">

                            <h3>🔢 Quantitative Aptitude</h3>

                            <p>
                                Practice arithmetic, percentages, time & work,
                                profit & loss and more.
                            </p>

                            <button
                                className="btn btn-primary mt-3"
                                onClick={() => startQuiz("Quantitative")}
                            >
                                Start Test
                            </button>

                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card shadow p-4 text-center">

                            <h3>🧩 Logical Reasoning</h3>

                            <p>
                                Practice coding-decoding, puzzles, blood relations
                                and logical reasoning.
                            </p>

                            <button
                                className="btn btn-success mt-3"
                                onClick={() => startQuiz("Logical")}
                            >
                                Start Test
                            </button>

                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card shadow p-4 text-center">

                            <h3>📚 Verbal Ability</h3>

                            <p>
                                Practice grammar, vocabulary, synonyms,
                                antonyms and comprehension.
                            </p>

                            <button
                                className="btn btn-warning mt-3"
                                onClick={() => startQuiz("Verbal")}
                            >
                                Start Test
                            </button>

                        </div>
                    </div>

                </div>

            </div>
        </>
    );
}

export default Aptitude;