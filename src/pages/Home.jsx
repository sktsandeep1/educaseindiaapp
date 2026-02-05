import { useNavigate } from "react-router-dom";
function Home() {
  const navigate = useNavigate();

  return (
    <section className="home">
      <div className="home-row">
        <div className="home-col card">
          <h1>Welcome to PopX</h1>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>
          <div className="card-btns">
            <button className="signup-btn" onClick={() => navigate("/signup")}>
              Create Account
            </button>
            <button className="login-btn" onClick={() => navigate("/login")}>
              Already Registered? Login
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
