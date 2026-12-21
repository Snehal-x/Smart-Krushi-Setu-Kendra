
import { useState } from "react";
import "./Login.css";

function Login({ onBack, onRegister }) {
  const [form, setForm] = useState({
    mobile: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!/^[0-9]{10}$/.test(form.mobile)) {
      alert("योग्य 10 अंकी मोबाईल नंबर टाका.");
      return;
    }

    if (form.password.length < 6) {
      alert("Password किमान 6 अक्षरांचा असावा.");
      return;
    }

    alert("Login साठी Backend जोडणे बाकी आहे.");
  };

  return (
    <div className="login-page">
      <div className="login-box">

        <div className="login-icon">🌱</div>

        <h2>ग्राहक लॉगिन</h2>
        <p>स्मार्ट कृषी सेतू केंद्र</p>

        <form onSubmit={handleSubmit}>

          <label>मोबाईल नंबर</label>
          <input
            type="tel"
            name="mobile"
            placeholder="10 अंकी मोबाईल नंबर"
            value={form.mobile}
            onChange={handleChange}
            maxLength={10}
            required
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="तुमचा Password टाका"
            value={form.password}
            onChange={handleChange}
            required
          />

          <button type="submit" className="login-submit">
            Login करा
          </button>

        </form>

        <p className="new-user">
          नवीन ग्राहक आहात?
          <button type="button" onClick={onRegister}>
            Register करा
          </button>
        </p>

        <button
          type="button"
          className="login-back"
          onClick={onBack}
        >
          ← मुख्यपृष्ठावर परत जा
        </button>

      </div>
    </div>
  );
}

export default Login;
