import { useState } from "react";
import { useNavigate } from "react-router-dom";
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  function handleLogin() {
    if (
    email === "admin@gmail.com" &&
    password === "123456"
  ) {
    navigate("/dashboard");
  } else {
    alert("Invalid Email or Password");
  }
  }

  return (
    <div>
      <h1>Employee Management System</h1>

      <h2>Welcome Back 👋</h2>

      <label>Email</label>
      <br />

      <input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br />
      <br />

      <label>Password</label>
      <br />

      <input
        type="password"
        placeholder="Enter your password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br />
      <br />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;