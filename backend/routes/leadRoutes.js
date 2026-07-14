const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const {
  getLeads,
  getLeadById,
  addLead,
  updateLead,
  deleteLead,
  getAnalytics,
} = require("../controllers/leadController");

router.use(authMiddleware);

router.get("/", getLeads);
router.get("/analytics", getAnalytics);
router.get("/:id", getLeadById);
router.post("/", addLead);
router.put("/:id", updateLead);
// Kisi specific lead ke notes ya details update karne ke liye
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { notes, status } = req.body;

  try {
    // Agar aap MySQL/Sequelize use kar rahe hain:
    // await Lead.update({ notes, status }, { where: { id } });
    
    // Agar aap MongoDB use kar rahe hain:
    // await Lead.findByIdAndUpdate(id, { notes, status });

    // Agar aap raw SQL query use kar rahe hain:
    // db.query("UPDATE leads SET notes = ?, status = ? WHERE id = ?", [notes, status, id]);

    res.json({ message: "Lead updated successfully!" });
  } catch (err) {
    res.status(500).json({ message: "Server error during update" });
  }
});
router.delete("/:id", deleteLead);

module.exports = router;
