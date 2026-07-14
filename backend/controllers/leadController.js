const db = require("../config/db");

// Get all leads for logged-in user (supports search & filter)
exports.getLeads = async (req, res) => {
  try {
    const userId = req.user.id;
    const { status, search } = req.query;

    let query = "SELECT * FROM leads WHERE user_id = ?";
    const params = [userId];

    if (status && status !== "All") {
      query += " AND status = ?";
      params.push(status);
    }

    if (search) {
      query += " AND (name LIKE ? OR phone LIKE ?)";
      params.push(`%${search}%`, `%${search}%`);
    }

    query += " ORDER BY created_at DESC";

    const [leads] = await db.query(query, params);
    res.json(leads);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching leads" });
  }
};

// Get single lead by id
exports.getLeadById = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;

    const [leads] = await db.query(
      "SELECT * FROM leads WHERE id = ? AND user_id = ?",
      [id, userId]
    );

    if (leads.length === 0) {
      return res.status(404).json({ message: "Lead not found" });
    }

    res.json(leads[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching lead" });
  }
};

// Add new lead
exports.addLead = async (req, res) => {
  try {
    const userId = req.user.id;
    const { name, phone, requirement, source, status, follow_up_date, notes } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Lead name is required" });
    }

    const [result] = await db.query(
      `INSERT INTO leads (user_id, name, phone, requirement, source, status, follow_up_date, notes)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        userId,
        name,
        phone || null,
        requirement || null,
        source || "Other",
        status || "New",
        follow_up_date || null,
        notes || null,
      ]
    );

    res.status(201).json({ message: "Lead added successfully", id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error adding lead" });
  }
};

// Update lead
exports.updateLead = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;
    const { name, phone, requirement, source, status, follow_up_date, notes } = req.body;

    const [existing] = await db.query(
      "SELECT id FROM leads WHERE id = ? AND user_id = ?",
      [id, userId]
    );
    if (existing.length === 0) {
      return res.status(404).json({ message: "Lead not found" });
    }

    await db.query(
      `UPDATE leads SET name=?, phone=?, requirement=?, source=?, status=?, follow_up_date=?, notes=?
       WHERE id=? AND user_id=?`,
      [name, phone, requirement, source, status, follow_up_date, notes, id, userId]
    );

    res.json({ message: "Lead updated successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error updating lead" });
  }
};

// Delete lead
exports.deleteLead = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;

    const [result] = await db.query(
      "DELETE FROM leads WHERE id = ? AND user_id = ?",
      [id, userId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Lead not found" });
    }

    res.json({ message: "Lead deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error deleting lead" });
  }
};

// Analytics summary (for dashboard)
exports.getAnalytics = async (req, res) => {
  try {
    const userId = req.user.id;

    const [statusCounts] = await db.query(
      `SELECT status, COUNT(*) as count FROM leads WHERE user_id = ? GROUP BY status`,
      [userId]
    );

    const [sourceCounts] = await db.query(
      `SELECT source, COUNT(*) as count FROM leads WHERE user_id = ? GROUP BY source`,
      [userId]
    );

    const [totalRow] = await db.query(
      `SELECT COUNT(*) as total FROM leads WHERE user_id = ?`,
      [userId]
    );

    const [pendingFollowUps] = await db.query(
      `SELECT COUNT(*) as count FROM leads WHERE user_id = ? AND follow_up_date <= CURDATE() AND status NOT IN ('Converted','Lost')`,
      [userId]
    );

    res.json({
      total: totalRow[0].total,
      byStatus: statusCounts,
      bySource: sourceCounts,
      pendingFollowUps: pendingFollowUps[0].count,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching analytics" });
  }
};
