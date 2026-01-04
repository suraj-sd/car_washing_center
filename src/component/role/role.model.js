const mongoose = require("mongoose");

const roleSchema = new mongoose.Schema({
  roleCode: String,
  roleName: String,
});

module.exports = mongoose.model("Role", roleSchema);
