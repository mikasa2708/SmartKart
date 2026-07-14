import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
// Professional sleek icons import kiye
import { Eye, EyeOff } from "lucide-react"; 

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false); // Eye icon ki state
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      navigate("/");
      window.location.reload(); 
    } catch (err) {
      setError(err.response?.data?.message || "Invalid credentials");
    }
  };

  return (
    <div className="auth-container" style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", backgroundColor: "#f8fafc" }}>
      <form onSubmit={handleSubmit} className="auth-form" style={{ width: "100%", maxWidth: "400px", padding: "30px", border: "1px solid #e2e8f0", borderRadius: "12px", backgroundColor: "#ffffff", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" }}>
        
        <h2 style={{ marginBottom: "20px", color: "#1e293b", fontSize: "24px", fontWeight: "600" }}>Login to your account</h2>
        {error && <p style={{ color: "#ef4444", marginBottom: "15px", fontSize: "14px" }}>{error}</p>}

        <div style={{ marginBottom: "20px" }}>
          <label style={{ display: "block", marginBottom: "6px", color: "#475569", fontSize: "14px", fontWeight: "500" }}>Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ width: "100%", padding: "10px", borderRadius: "6px", border: "1px solid #cbd5e1", boxSizing: "border-box" }} />
        </div>

        <div style={{ marginBottom: "25px" }}>
          <label style={{ display: "block", marginBottom: "6px", color: "#475569", fontSize: "14px", fontWeight: "500" }}>Password</label>
          <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
            <input 
              type={showPassword ? "text" : "password"} 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
              style={{ width: "100%", padding: "10px", paddingRight: "45px", borderRadius: "6px", border: "1px solid #cbd5e1", boxSizing: "border-box" }} 
            />
            
            {/* Professional Eye Icon Button yahan lagaya hai */}
            <button 
              type="button" 
              onClick={() => setShowPassword(!showPassword)} 
              style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "#64748b", display: "flex", alignItems: "center" }}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </div>

        <button type="submit" style={{ width: "100%", padding: "12px", background: "#0f172a", color: "#fff", border: "none", borderRadius: "6px", fontWeight: "500", cursor: "pointer", fontSize: "16px" }}>Log In</button>
        <p style={{ marginTop: "20px", textAlign: "center", color: "#64748b", fontSize: "14px" }}>
          Don't have an account? <Link to="/signup" style={{ color: "#2563eb", textDecoration: "none", fontWeight: "500" }}>Sign up</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;