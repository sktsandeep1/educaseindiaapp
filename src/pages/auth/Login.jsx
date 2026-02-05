import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
      alert("No user found. Please signup first.");
      return;
    }

    if (storedUser.email === email && storedUser.password === password) {
      localStorage.setItem("isLoggedIn", "true");
      navigate("/account");
    } else {
      alert("Invalid email or password");
    }
  };
  return (
    <section className="login">
      <div className="login-row">
        <div className="login-col card">
          <div>
            <h2>Signin to your PopX account</h2>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>
          </div>
          <form onSubmit={handleLogin}>
            <div className="input-email">
              <label>Email Address</label>
              <input
                type="text"
                placeholder="Enter email address"
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="input-pswd">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter password"
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="login-page-btn">
              Login
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Login;
