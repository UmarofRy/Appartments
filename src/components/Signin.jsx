import { useNavigate } from "react-router-dom";
import "./SignUp.css";
import { useEffect, useState } from "react";

export default function SignIn({ setName, setKirganuser }) {
  const [log, setLog] = useState([]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://689c7c5858a27b18087e5fc6.mockapi.io/users/user")
      .then((res) => res.json())
      .then((data) => setLog(data))
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  const login2 = (e) => {
    e.preventDefault();

    const user = log.find(
      (item) => item.email === email && item.password === password
    );

    if (user) {
      // Statega yozish
      setKirganuser(user);
      setName(user.name);

      // LocalStorage ga yozish
      localStorage.setItem("kirganuser", JSON.stringify(user));
      localStorage.setItem("name", user.name);

      // Home sahifaga o'tish
      navigate("/home");
    } else {
      alert("Email or password is incorrect");
    }
  };

  return (
    <div className="signup">
      <form onSubmit={login2}>
        <h2>Sign In</h2>
        <p className="subtitle">Log in to access your account.</p>

        <div>
          <label htmlFor="email">Email:</label>
          <input
            id="email"
            type="email"
            placeholder="example@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="password">Password:</label>
          <input
            id="password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit">Login</button>

        <div className="helper">
          <span>Don't have an account?</span>
          <a href="/sign">Sign up</a>
        </div>
      </form>
    </div>
  );
}
