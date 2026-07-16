import Navbar from "../components/Navbar";

function Home() {
  return (
    <>
      <Navbar />

      <div className="container text-center mt-5">
        <h1>AI Interview Preparation Portal</h1>

        <p className="lead">
          Prepare for placements with Coding, Aptitude, Resume Analysis and AI
          Mock Interviews.
        </p>

        <button className="btn btn-primary btn-lg mt-3">
          Get Started
        </button>
      </div>
    </>
  );
}

export default Home;