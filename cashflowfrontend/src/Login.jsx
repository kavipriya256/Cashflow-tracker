import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {

  const [loginData, setLoginData] = useState({
    username: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:8080/user/login",
        loginData
      );

      localStorage.setItem("userId", res.data.userid);
      localStorage.setItem("username", res.data.username);

      navigate("/layout");

    } catch (error) {
      alert("Invalid Credentials");
    }
  };

  return (
    <div className="container mt-5 d-flex justify-content-center">

      <div style={{ width: "350px" }}>
        <h2 className="mb-4 text-center">Login</h2>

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

          <button className="btn btn-outline-primary w-100">
            Login
          </button>

        </form>

      </div>

    </div>
  );
}

export default Login;