import { useState } from "react";
import { useLocation, Link } from "react-router-dom";

function Login() {
  const location = useLocation();
  const [loginData, setLoginData] = useState({
    email: location.state?.email || "",
    password: "",
  });
  const [message, setMessage] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setLoginData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setMessage("Login details stored in state.");
    console.log("Login data:", loginData);
  }

  return (
    <div className="login-page">
      <h2 className="login-heading">Login</h2>

      <form className="login-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Email</label>
          <input
            className="form-input"
            type="text"
            name="email"
            value={loginData.email}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Password</label>
          <input
            className="form-input"
            type="password"
            name="password"
            value={loginData.password}
            onChange={handleChange}
          />
        </div>

        <button className="submit-btn" type="submit">
          Login
        </button>

        {message && <p className="status-text">{message}</p>}
      </form> 
    </div>
  );
}

export default Login;