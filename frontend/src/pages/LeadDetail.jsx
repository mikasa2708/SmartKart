import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { ArrowLeft, Save, ClipboardList } from "lucide-react";

function LeadDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [lead, setLead] = useState(null);
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetchLeadDetails();
  }, [id]);

  const fetchLeadDetails = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(`http://localhost:5000/api/leads/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setLead(res.data);
      setNotes(res.data.notes || "");
      setStatus(res.data.status || "");
    } catch (err) {
      setError("Failed to load lead details.");
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await axios.put(`http://localhost:5000/api/leads/${id}`, 
        { notes, status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage("Lead updates saved successfully!");
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      setError("Failed to save changes.");
    }
  };

  if (error) return <div style={{ padding: "30px", color: "red" }}>{error}</div>;
  if (!lead) return <div style={{ padding: "30px", color: "#64748b" }}>Loading details...</div>;

  return (
    <div style={{ padding: "30px", backgroundColor: "#f8fafc", minHeight: "100vh" }}>
      {/* Back Button */}
      <Link to="/" style={{ display: "inline-flex", alignItems: "center", gap: "5px", color: "#64748b", textDecoration: "none", marginBottom: "20px", fontWeight: "500" }}>
        <ArrowLeft size={16} /> Back to Leads
      </Link>

      <div style={{ backgroundColor: "#fff", padding: "30px", borderRadius: "12px", border: "1px solid #e2e8f0", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.05)", maxWidth: "800px" }}>
        
        {/* Profile Card Summary */}
        <div style={{ borderBottom: "1px solid #e2e8f0", paddingBottom: "20px", marginBottom: "25px" }}>
          <h2 style={{ margin: 0, color: "#1e293b", fontSize: "24px" }}>{lead.name}</h2>
          <p style={{ margin: "5px 0 0 0", color: "#64748b" }}>{lead.email}</p>
        </div>

        {message && <p style={{ color: "#10b981", backgroundColor: "#dcfce7", padding: "10px", borderRadius: "6px", fontSize: "14px" }}>{message}</p>}

        <form onSubmit={handleSave}>
          {/* Status Change Option */}
          <div style={{ marginBottom: "20px" }}>
            <label style={{ display: "block", marginBottom: "8px", color: "#475569", fontWeight: "500" }}>Update Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              style={{ width: "100%", maxWidth: "200px", padding: "10px", borderRadius: "6px", border: "1px solid #cbd5e1", backgroundColor: "#fff" }}
            >
              <option value="New">New</option>
              <option value="Contacted">Contacted</option>
              <option value="In Progress">In Progress</option>
              <option value="Won">Won</option>
              <option value="Lost">Lost</option>
            </select>
          </div>

          {/* --- ACTIVITY TIMELINE / NOTES TEXTAREA --- */}
          <div style={{ marginBottom: "25px" }}>
            <label style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "8px", color: "#475569", fontWeight: "500" }}>
              <ClipboardList size={18} style={{ color: "#2563eb" }} /> Interaction History & Notes
            </label>
            <textarea
              rows="6"
              placeholder="Type customer interaction notes here... (e.g., Called today, asked to follow up next Tuesday.)"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #cbd5e1", boxSizing: "border-box", fontSize: "14px", fontFamily: "inherit" }}
            />
          </div>

          {/* Save Changes Button */}
          <button
            type="submit"
            style={{ display: "flex", alignItems: "center", gap: "8px", background: "#2563eb", color: "#fff", padding: "12px 24px", borderRadius: "8px", border: "none", fontWeight: "500", cursor: "pointer", boxShadow: "0 2px 4px rgba(37,99,235,0.2)" }}
          >
            <Save size={18} /> Save Interaction
          </button>
        </form>
      </div>
    </div>
  );
}

export default LeadDetails;