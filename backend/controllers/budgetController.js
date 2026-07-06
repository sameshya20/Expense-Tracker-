const Budget = require("../models/Budget");

exports.setBudget = async (req, res) => {
  const budget = await Budget.create({
    ...req.body,
    user: req.user
  });
  res.json(budget);
};

exports.getBudget = async (req, res) => {
  const budget = await Budget.findOne({ user: req.user });
  res.json(budget);
};
