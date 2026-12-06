import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerschema } from "./registerschema";

function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    age: "",
  });
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const result = registerschema.safeParse(formData);

    if (!result.success) {
      const fieldErrors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0];
        if (key && !fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    console.log("Valid register data:", result.data);
    navigate("/login", { state: { email: result.data.email } });
  }

  return (
    <div className="register-page">
      <h2 className="register-heading">Register</h2>

      <form className="register-form" onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label className="form-label">Name</label>
          <input
            className="form-input"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && <p className="error-text">{errors.name}</p>}
        </div>

        <div className="form-group">
          <label className="form-label">Email</label>
          <input
            className="form-input"
            type="text"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <p className="error-text">{errors.email}</p>}
        </div>

        <div className="form-group">
          <label className="form-label">Password</label>
          <input
            className="form-input"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
          />
          {errors.password && <p className="error-text">{errors.password}</p>}
        </div>

        <div className="form-group">
          <label className="form-label">Age</label>
          <input
            className="form-input"
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
          />
          {errors.age && <p className="error-text">{errors.age}</p>}
        </div>

        <button className="submit-btn" type="submit">
          Register
        </button>
      </form>

      <p className="auth-switch">
        Already have an account? <Link className="auth-link" to="/login">Login</Link>
      </p>
    </div>
  );
}

export default Register;