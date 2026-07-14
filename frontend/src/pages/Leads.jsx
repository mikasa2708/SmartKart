import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { Search, Filter, Plus, Download } from "lucide-react"; 

function Leads() {
  const [leads, setLeads] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5000/api/leads", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setLeads(res.data);
    } catch (err) {
      setError("Failed to fetch leads");
    }
  };

  // Safe Filtered Leads Logic
  const filteredLeads = leads.filter((lead) => {
    const name = lead.name ? lead.name.toLowerCase() : "";
    const email = lead.email ? lead.email.toLowerCase() : "";
    const search = searchTerm.toLowerCase();

    const matchesSearch = name.includes(search) || email.includes(search);
    const matchesFilter = statusFilter === "" || lead.status === statusFilter;
    
    return matchesSearch && matchesFilter;
  });

  // Export to CSV Function
  const exportToCSV = () => {
    if (filteredLeads.length === 0) {
      alert("No leads available to export!");
      return;
    }
    const headers = ["ID", "Name", "Email", "Status"];
    const rows = filteredLeads.map(lead => [
      lead.id,
      `"${lead.name}"`,
      `"${lead.email}"`,
      lead.status
    ]);
    const csvContent = [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `CRM_Leads_Export_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div style={{ padding: "30px", backgroundColor: "#f8fafc", minHeight: "100vh" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "25px" }}>
        <div>
          <h2 style={{ color: "#1e293b", margin: 0, fontSize: "26px", fontWeight: "600" }}>Leads Management</h2>
          <p style={{ color: "#64748b", margin: "5px 0 0 0" }}>Manage and track your potential customers</p>
        </div>
        
        {/* Buttons Group */}
        <div style={{ display: "flex", gap: "10px" }}>
          <button 
            onClick={exportToCSV}
            style={{ display: "flex", alignItems: "center", gap: "8px", background: "#10b981", color: "#fff", padding: "10px 18px", borderRadius: "8px", border: "none", fontWeight: "500", cursor: "pointer", boxShadow: "0 2px 4px rgba(0,0,0,0.05)" }}
          >
            <Download size={18} /> Export CSV
          </button>
          
          <Link to="/leads/new" style={{ display: "flex", alignItems: "center", gap: "8px", background: "#2563eb", color: "#fff", padding: "10px 18px", borderRadius: "8px", textDecoration: "none", fontWeight: "500", boxShadow: "0 2px 4px rgba(0,0,0,0.05)" }}>
            <Plus size={18} /> Add New Lead
          </Link>
        </div>
      </div>

      {error && <p style={{ color: "#ef4444" }}>{error}</p>}

      <div style={{ display: "flex", gap: "15px", marginBottom: "20px", backgroundColor: "#fff", padding: "15px", borderRadius: "10px", border: "1px solid #e2e8f0" }}>
        <div style={{ position: "relative", flex: 1, display: "flex", alignItems: "center" }}>
          <Search size={18} style={{ position: "absolute", left: "12px", color: "#94a3b8" }} />
          <input
            type="text"
            placeholder="Search leads by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ width: "100%", padding: "10px 10px 10px 40px", borderRadius: "6px", border: "1px solid #cbd5e1", fontSize: "14px", boxSizing: "border-box" }}
          />
        </div>

        <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
          <Filter size={18} style={{ position: "absolute", left: "12px", color: "#94a3b8" }} />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            style={{ padding: "10px 15px 10px 40px", borderRadius: "6px", border: "1px solid #cbd5e1", backgroundColor: "#fff", color: "#334155", fontSize: "14px", cursor: "pointer" }}
          >
            <option value="">All Statuses</option>
            <option value="New">New</option>
            <option value="Contacted">Contacted</option>
            <option value="In Progress">In Progress</option>
            <option value="Won">Won</option>
            <option value="Lost">Lost</option>
          </select>
        </div>
      </div>

      <div style={{ backgroundColor: "#fff", borderRadius: "10px", border: "1px solid #e2e8f0", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
          <thead>
            <tr style={{ backgroundColor: "#f1f5f9", borderBottom: "1px solid #e2e8f0" }}>
              <th style={{ padding: "15px", color: "#475569", fontWeight: "600" }}>Name</th>
              <th style={{ padding: "15px", color: "#475569", fontWeight: "600" }}>Email</th>
              <th style={{ padding: "15px", color: "#475569", fontWeight: "600" }}>Status</th>
              <th style={{ padding: "15px", color: "#475569", fontWeight: "600" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredLeads.length > 0 ? (
              filteredLeads.map((lead) => (
                <tr key={lead.id} style={{ borderBottom: "1px solid #f1f5f9" }}>
                  <td style={{ padding: "15px", color: "#334155", fontWeight: "500" }}>{lead.name}</td>
                  <td style={{ padding: "15px", color: "#64748b" }}>{lead.email}</td>
                  <td style={{ padding: "15px" }}>
                    <span style={{ 
                      padding: "4px 10px", 
                      borderRadius: "50px", 
                      fontSize: "12px", 
                      fontWeight: "500",
                      backgroundColor: lead.status === "Won" ? "#dcfce7" : lead.status === "Lost" ? "#fee2e2" : lead.status === "Contacted" ? "#dbeafe" : "#f1f5f9",
                      color: lead.status === "Won" ? "#15803d" : lead.status === "Lost" ? "#b91c1c" : lead.status === "Contacted" ? "#1d4ed8" : "#475569"
                    }}>
                      {lead.status}
                    </span>
                  </td>
                  <td style={{ padding: "15px" }}>
                    <Link to={`/leads/${lead.id}`} style={{ color: "#2563eb", textDecoration: "none", fontWeight: "500", fontSize: "14px" }}>View Details</Link>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" style={{ padding: "30px", textAlign: "center", color: "#94a3b8" }}>No leads found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Leads;