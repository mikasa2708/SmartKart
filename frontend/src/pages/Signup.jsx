import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
// Step 2 Fix: Import ko bilkul sahi kar diya hai
import { useTranslation } from 'react-i18next'; 
import { Eye, EyeOff } from "lucide-react"; 

function Signup() {
  const { t, i18n } = useTranslation(); 

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/auth/signup", { name, email, password });
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Server error during signup");
    }
  };

  return (
    <div className="auth-container" style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", backgroundColor: "#f8fafc" }}>
      <form onSubmit={handleSubmit} className="auth-form" style={{ width: "100%", maxWidth: "400px", padding: "30px", border: "1px solid #e2e8f0", borderRadius: "12px", backgroundColor: "#ffffff", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" }}>
        
        {/* Language Dropdown */}
        <div style={{ textAlign: 'right', marginBottom: '15px' }}>
          <select 
            onChange={(e) => i18n.changeLanguage(e.target.value)} 
            defaultValue={i18n.language}
            style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', backgroundColor: '#fff', cursor: 'pointer', fontSize: '14px' }}
          >
            <option value="en">English</option>
            <option value="hi">हिंदी (Hindi)</option>
            <option value="mr">मराठी (Marathi)</option>
          </select>
        </div>

        <h2 style={{ marginBottom: "20px", color: "#1e293b", fontSize: "24px", fontWeight: "600" }}>{t('create_account')}</h2>
        {error && <p style={{ color: "#ef4444", marginBottom: "15px", fontSize: "14px" }}>{error}</p>}
        
        <div style={{ marginBottom: "20px" }}>
          <label style={{ display: "block", marginBottom: "6px", color: "#475569", fontSize: "14px", fontWeight: "500" }}>{t('full_name')}</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} required style={{ width: "100%", padding: "10px", borderRadius: "6px", border: "1px solid #cbd5e1", boxSizing: "border-box" }} />
        </div>

        <div style={{ marginBottom: "20px" }}>
          <label style={{ display: "block", marginBottom: "6px", color: "#475569", fontSize: "14px", fontWeight: "500" }}>{t('email')}</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ width: "100%", padding: "10px", borderRadius: "6px", border: "1px solid #cbd5e1", boxSizing: "border-box" }} />
        </div>

        <div style={{ marginBottom: "25px" }}>
          <label style={{ display: "block", marginBottom: "6px", color: "#475569", fontSize: "14px", fontWeight: "500" }}>{t('password')}</label>
          <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
            <input 
              type={showPassword ? "text" : "password"} 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
              style={{ width: "100%", padding: "10px", paddingRight: "45px", borderRadius: "6px", border: "1px solid #cbd5e1", boxSizing: "border-box" }} 
            />
            <button 
              type="button" 
              onClick={() => setShowPassword(!showPassword)} 
              style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "#64748b", display: "flex", alignItems: "center" }}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </div>

        <button type="submit" style={{ width: "100%", padding: "12px", background: "#0f172a", color: "#fff", border: "none", borderRadius: "6px", fontWeight: "500", cursor: "pointer", fontSize: "16px" }}>
          {t('signup_btn')}
        </button>
        
        <p style={{ marginTop: "20px", textAlign: "center", color: "#64748b", fontSize: "14px" }}>
          {t('already_account')} <Link to="/login" style={{ color: "#2563eb", textDecoration: "none", fontWeight: "500" }}>{t('login_link')}</Link>
        </p>
      </form>
    </div>
  );
}

export default Signup;