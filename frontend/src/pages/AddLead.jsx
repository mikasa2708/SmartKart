import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api.js";

function AddLead() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    requirement: "",
    source: "Instagram",
    status: "New",
    follow_up_date: "",
    notes: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await API.post("/leads", form);
      navigate("/leads");
    } catch (err) {
      setError(err.response?.data?.message || "Could not add lead");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-page">
      <h1>Add New Lead</h1>
      <p className="subtitle">Enter details of a new customer enquiry</p>

      <form className="lead-form" onSubmit={handleSubmit}>
        {error && <div className="error-box">{error}</div>}

        <div className="form-row">
          <div className="form-group">
            <label>Name *</label>
            <input name="name" value={form.name} onChange={handleChange} placeholder="Customer name" required />
          </div>
          <div className="form-group">
            <label>Phone</label>
            <input name="phone" value={form.phone} onChange={handleChange} placeholder="98765xxxxx" />
          </div>
        </div>

        <div className="form-group">
          <label>Requirement</label>
          <input
            name="requirement"
            value={form.requirement}
            onChange={handleChange}
            placeholder="What are they looking for?"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Source</label>
            <select name="source" value={form.source} onChange={handleChange}>
              <option>Instagram</option>
              <option>Facebook</option>
              <option>Referral</option>
              <option>Walk-in</option>
              <option>Website</option>
              <option>Other</option>
            </select>
          </div>
          <div className="form-group">
            <label>Status</label>
            <select name="status" value={form.status} onChange={handleChange}>
              <option>New</option>
              <option>Contacted</option>
              <option>Converted</option>
              <option>Lost</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label>Follow-up Date</label>
          <input type="date" name="follow_up_date" value={form.follow_up_date} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Notes</label>
          <textarea name="notes" value={form.notes} onChange={handleChange} rows={3} placeholder="Any extra details..." />
        </div>

        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? "Saving..." : "Save Lead"}
        </button>
      </form>
    </div>
  );
}

export default AddLead;
