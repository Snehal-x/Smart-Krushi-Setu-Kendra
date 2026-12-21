
import { useState } from "react";
import "./Register.css";

function Register({ onBack }) {
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prevForm) => ({
      ...prevForm,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!/^[0-9]{10}$/.test(form.mobile)) {
      alert("कृपया योग्य 10 अंकी मोबाईल नंबर टाका.");
      return;
    }

    if (form.password.length < 6) {
      alert("Password किमान 6 अक्षरांचा असावा.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      alert("दोन्ही Password सारखे नाहीत.");
      return;
    }

    alert(
      "Registration Form भरला गेला! Backend जोडल्यावर Account तयार होईल."
    );

    setForm({
      name: "",
      mobile: "",
      email: "",
      password: "",
      confirmPassword: ""
    });
  };

  return (
    <div className="register-page">
      <div className="register-box">

        <div className="register-icon">🌱</div>

        <h2>ग्राहक नोंदणी</h2>
        <p>स्मार्ट कृषी सेतू केंद्र</p>

        <form onSubmit={handleSubmit}>

          <label>पूर्ण नाव</label>
          <input
            type="text"
            name="name"
            placeholder="तुमचे पूर्ण नाव"
            value={form.name}
            onChange={handleChange}
            required
          />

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

          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="तुमचा Email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Password तयार करा"
            value={form.password}
            onChange={handleChange}
            minLength={6}
            required
          />

          <label>Confirm Password</label>
          <input
            type="password"
            name="confirmPassword"
            placeholder="Password पुन्हा टाका"
            value={form.confirmPassword}
            onChange={handleChange}
            required
          />

          <button type="submit" className="register-button">
            Register करा
          </button>

          <button
            type="button"
            className="back-button"
            onClick={onBack}
          >
            ← मुख्यपृष्ठावर परत जा
          </button>

        </form>

        <div className="register-footer">
          🌾 शेतकऱ्यांचा डिजिटल साथीदार
        </div>

      </div>
    </div>
  );
}

export default Register;

