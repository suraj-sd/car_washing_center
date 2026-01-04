const Role = require("./role.model");

exports.createRoles = async (req, res) => {
  try {
    const role = new Role({
      roleCode: req.body.roleCode.toLowerCase(),
      roleName: req.body.roleName.toLowerCase(),
    });

    const data = await role.save();
    res.status(200).json({ data });
  } catch (err) {
    res.status(500).json({ err: err.message });
  }
};

exports.getRoles = async (req, res) => {
  try {
    const data = await Role.find({});
    res.status(200).json({ data });
  } catch (err) {
    res.status(500).json({ err: err.message });
  }
};
