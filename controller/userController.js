const asyncHandler = require("express-async-handler");
const db = require("../config/dataBase");

const getUser = asyncHandler((req, res) => {
  db.query("SELECT * FROM user", (err, results) => {
    if (err) {
      console.error("❌ Error fetching users:", err);
      return res.status(500).json({ message: "Database error" });
    }
    res.status(200).json({ message: "All Users", data: results });
  });
});

const getUserById = asyncHandler((req, res) => {
  const { id } = req.params;

  db.query("SELECT * FROM user WHERE id = ?", [id], (err, results) => {
    if (err) {
      console.error("❌ Error fetching user:", err);
      return res.status(500).json({ message: "Database error" });
    }

    if (results.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ message: `User with ID: ${id}`, data: results[0] });
  });
});

const createUser = asyncHandler((req, res) => {
  const { name, age, email } = req.body;
  if (!name || !age || !email) {
    res.status(400);
    throw new Error("⚠️ All fields are mandatory");
  }

  const sql = "INSERT INTO user(name, age, email) VALUES (?, ?, ?)";
  db.query(sql, [name, age, email], (err, result) => {
    if (err) {
      console.error("❌ Error inserting user:", err);
      return res.status(500).json({ message: "Database error" });
    }

    res.status(201).json({
      message: "✅ User created successfully",
      userId: result.insertId,
      data: { name, age, email },
    });
  });
});

const deleteUser = asyncHandler((req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM user WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("❌ Unable to delete user:", err);
      return res.status(500).json({ message: "Database error" });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "⚠️ User not found" });
    }

    res.status(200).json({ message: "🗑️ User deleted successfully" });
  });
});

const updateUser = asyncHandler((req, res) => {
  const { id } = req.params;
  const { name, age, email } = req.body;

  if (!name || !age || !email) {
    res.status(400);
    throw new Error("⚠️ All fields (id, name, age, email) are required");
  }

  const sql = "UPDATE user SET name = ?, age = ?, email = ? WHERE id = ?";
  db.query(sql, [name, age, email, id], (err, result) => {
    if (err) {
      console.error("❌ Unable to update user:", err);
      return res.status(500).json({ message: "Database error" });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "⚠️ User not found" });
    }

    res.status(200).json({ message: "✏️ User updated successfully" });
  });
});

module.exports = { getUser, createUser, deleteUser, updateUser, getUserById };
