import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {

  const [user, setUser] = useState({
    username: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:8080/user/register", user);
      alert("Registration Successful!");
      navigate("/login");
    } catch (error) {
      alert("Registration Failed");
    }
  };

  return (
    <div className="container mt-5 d-flex justify-content-center">

      <div style={{ width: "350px" }}>
        <h2 className="mb-4 text-center">Register</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="username"
            placeholder="Username"
            className="form-control mb-3"
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            className="form-control mb-3"
            onChange={handleChange}
            required
          />

          <input
          type="text"
          name="email"
          placeholder="email"
          className="form-control mb-3"
          onChange={handleChange}
          required
          />

          <button className="btn btn-outline-success w-100">
            Register
          </button>

        </form>
      </div>

    </div>
  );
}

export default Register;